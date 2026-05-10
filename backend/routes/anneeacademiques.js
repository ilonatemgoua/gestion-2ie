const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    db.query("SELECT * FROM anneeacademiques ORDER BY libelle", (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    db.query("SELECT * FROM anneeacademiques WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { libelle, date_debut, date_fin, est_active } = req.body;
    if (!libelle || !date_debut || !date_fin) return res.status(400).json({ message: "Libelle, date_debut et date_fin obligatoires." });
    db.query("INSERT INTO anneeacademiques (libelle, date_debut, date_fin, est_active) VALUES (?, ?, ?, ?)",
        [libelle, date_debut, date_fin, est_active || 0], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, libelle, date_debut, date_fin, est_active });
        });
});

router.put("/:id", (req, res) => {
    const { libelle, date_debut, date_fin, est_active } = req.body;
    if (!libelle || !date_debut || !date_fin) return res.status(400).json({ message: "Libelle, date_debut et date_fin obligatoires." });
    db.query("UPDATE anneeacademiques SET libelle=?, date_debut=?, date_fin=?, est_active=? WHERE id=?",
        [libelle, date_debut, date_fin, est_active, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM anneeacademiques WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;