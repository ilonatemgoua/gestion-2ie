const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const sql = `SELECT s.*, f.libelle as filiere_libelle 
                 FROM specialites s 
                 LEFT JOIN filieres f ON s.filieres_id = f.id 
                 ORDER BY s.libelle`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    db.query("SELECT * FROM specialites WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { libelle, filieres_id, description } = req.body;
    if (!libelle || !filieres_id) return res.status(400).json({ message: "Libelle et filière obligatoires." });
    db.query("INSERT INTO specialites (libelle, filieres_id, description) VALUES (?, ?, ?)",
        [libelle, filieres_id, description], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, libelle, filieres_id, description });
        });
});

router.put("/:id", (req, res) => {
    const { libelle, filieres_id, description } = req.body;
    if (!libelle || !filieres_id) return res.status(400).json({ message: "Libelle et filière obligatoires." });
    db.query("UPDATE specialites SET libelle=?, filieres_id=?, description=? WHERE id=?",
        [libelle, filieres_id, description, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM specialites WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;
