const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const sql = `SELECT e.*, p.libelle as pays_libelle, c.libelle as civilite_libelle
                 FROM etudiants e
                 LEFT JOIN pays p ON e.pays_id = p.id
                 LEFT JOIN civilites c ON e.civilites_id = c.id
                 ORDER BY e.nom, e.prenoms`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    db.query("SELECT * FROM etudiants WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { nom, prenoms, pays_id, civilites_id, dateNaissance, email, telephone } = req.body;
    if (!nom || !prenoms || !pays_id || !civilites_id)
        return res.status(400).json({ message: "Nom, prénoms, pays et civilité obligatoires." });
    db.query(
        "INSERT INTO etudiants (nom, prenoms, pays_id, civilites_id, dateNaissance, email, telephone) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [nom, prenoms, pays_id, civilites_id, dateNaissance || null, email, telephone],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, nom, prenoms, pays_id, civilites_id, dateNaissance, email, telephone });
        }
    );
});

router.put("/:id", (req, res) => {
    const { nom, prenoms, pays_id, civilites_id, dateNaissance, email, telephone } = req.body;
    if (!nom || !prenoms || !pays_id || !civilites_id)
        return res.status(400).json({ message: "Nom, prénoms, pays et civilité obligatoires." });
    db.query(
        "UPDATE etudiants SET nom=?, prenoms=?, pays_id=?, civilites_id=?, dateNaissance=?, email=?, telephone=? WHERE id=?",
        [nom, prenoms, pays_id, civilites_id, dateNaissance || null, email, telephone, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        }
    );
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM etudiants WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;
