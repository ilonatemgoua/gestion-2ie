const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    db.query("SELECT * FROM pays ORDER BY libelle", (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    db.query("SELECT * FROM pays WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { libelle, nationalite, code, iso } = req.body;
    if (!libelle) return res.status(400).json({ message: "Libelle obligatoire." });
    db.query("INSERT INTO pays (libelle, nationalite, code, iso) VALUES (?, ?, ?, ?)",
        [libelle, nationalite, code, iso], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, libelle, nationalite, code, iso });
        });
});

router.put("/:id", (req, res) => {
    const { libelle, nationalite, code, iso } = req.body;
    if (!libelle) return res.status(400).json({ message: "Libelle obligatoire." });
    db.query("UPDATE pays SET libelle=?, nationalite=?, code=?, iso=? WHERE id=?",
        [libelle, nationalite, code, iso, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM pays WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;
