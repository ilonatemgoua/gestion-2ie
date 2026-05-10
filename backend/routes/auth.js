// const express = require("express");
// const router  = express.Router();
// const db      = require("../db");

// // routes/auth.js  — ajoutez ce bloc après la route /login

// const verifyToken = require('../middleware/verifyToken');

// // GET /api/auth/me
// router.get('/me', verifyToken, (req, res) => {
//   db.query(
//     'SELECT id, nom, email FROM utilisateurs WHERE id = ?',
//     [req.utilisateur.id],
//     (err, results) => {
//       if (err || results.length === 0)
//         return res.status(404).json({ message: 'Utilisateur introuvable.' });
//       res.json(results[0]);
//     }
//   );
// });


// module.exports = router;
// backend/routes/auth.js
const express     = require('express');
const router      = express.Router();
const db          = require('../db');
const bcrypt      = require('bcrypt');
const jwt         = require('jsonwebtoken');
const verifyToken = require('../middleware/verifyToken');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: 'Email et mot de passe requis.' });

  db.query(
    'SELECT * FROM utilisateurs WHERE email = ? AND deleted_at IS NULL',
    [email],
    async (err, results) => {
      if (err)
        return res.status(500).json({ message: 'Erreur serveur.' });

      if (results.length === 0)
        return res.status(401).json({ message: 'Identifiants incorrects.' });

      const utilisateur = results[0];
      const validPassword = await bcrypt.compare(password, utilisateur.password);

      if (!validPassword)
        return res.status(401).json({ message: 'Identifiants incorrects.' });

      const token = jwt.sign(
        { id: utilisateur.id, email: utilisateur.email },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        token,
        utilisateur: {
          id:    utilisateur.id,
          nom:   utilisateur.nom,
          email: utilisateur.email,
        },
      });
    }
  );
});

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { nom, email, password } = req.body;
  if (!nom || !email || !password)
    return res.status(400).json({ message: 'Nom, email et mot de passe requis.' });

  db.query(
    'SELECT id FROM utilisateurs WHERE email = ? AND deleted_at IS NULL',
    [email],
    async (err, results) => {
      if (err)
        return res.status(500).json({ message: 'Erreur serveur.' });
      if (results.length > 0)
        return res.status(409).json({ message: 'Email déjà utilisé.' });

      const hashedPassword = await bcrypt.hash(password, 10);
      db.query(
        'INSERT INTO utilisateurs (nom, email, password) VALUES (?, ?, ?)',
        [nom, email, hashedPassword],
        (insertErr, result) => {
          if (insertErr)
            return res.status(500).json({ message: 'Erreur serveur.' });

          const token = jwt.sign(
            { id: result.insertId, email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
          );

          res.status(201).json({
            token,
            utilisateur: { id: result.insertId, nom, email },
          });
        }
      );
    }
  );
});

// GET /api/auth/me
router.get('/me', verifyToken, (req, res) => {
  db.query(
    'SELECT id, nom, email FROM utilisateurs WHERE id = ? AND deleted_at IS NULL',
    [req.user.id],  // ← req.user (défini par verifyToken)
    (err, results) => {
      if (err)
        return res.status(500).json({ message: 'Erreur serveur.' });
      if (results.length === 0)
        return res.status(404).json({ message: 'Utilisateur introuvable.' });
      res.json(results[0]);
    }
  );
});

module.exports = router;