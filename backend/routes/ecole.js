const express = require("express");
const router  = express.Router();
const db      = require("../db");

// GET /api/etudiants — Récupérer tous les clients
router.get("/", (req, res) => {
    const sql = "SELECT * FROM ecoles ORDER BY libelle";

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

// GET /api/etudiants/:id — Récupérer un seul client
router.get("/:id", (req, res) => {
    const sql = "SELECT * FROM ecoles WHERE id = ?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Client non trouvé" });
        res.json(results[0]);
    });
});

// POST /api/etudiants — Ajouter un client
router.post("/", (req, res) => {
    const { libelle, code, adresse, telephone, email  } = req.body;

    if (!libelle || !code || !adresse || !telephone ||  !email) {
        return res.status(400).json({ message: "Champs obligatoires manquants." });
    }

    const sql = "INSERT INTO ecoles (libelle, code, adresse, telephone, email) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [libelle, code, adresse, telephone, email], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.status(201).json({ id: result.insertId, libelle, code, adresse, telephone, email });
    });
});

// PUT /api/etudiants/:id — Modifier un client
router.put("/:id", (req, res) => {
    const { libelle, code, adresse, telephone, email } = req.body;

    if (!libelle || !code || !adresse || !telephone ||  !email) {
        return res.status(400).json({ message: "Champs obligatoires manquants." });
    }

    const sql = "UPDATE ecoles SET libelle=?, code=?, adresse=?, telephone=?, email=? WHERE id=?";

    db.query(sql, [libelle, code, adresse, telephone, email, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Client non trouvé" });
        res.json({ message: "Client mis à jour avec succès" });
    });
});

// DELETE /api/etudiants/:id — Supprimer un client
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM ecoles WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Client non trouvé" });
        res.json({ message: "Client supprimé avec succès" });
    });
});

module.exports = router;