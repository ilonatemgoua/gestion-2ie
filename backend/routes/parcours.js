const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const sql = `SELECT p.*, s.libelle as specialite_libelle, n.libelle as niveau_libelle, c.libelle as cycle_libelle
                 FROM parcours p
                 LEFT JOIN specialites s ON p.specialites_id = s.id
                 LEFT JOIN niveaux n ON p.niveaux_id = n.id
                 LEFT JOIN cycles c ON p.cycles_id = c.id
                 ORDER BY p.libelle`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    db.query("SELECT * FROM parcours WHERE id = ?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { libelle, specialites_id, niveaux_id, cycles_id } = req.body;
    if (!libelle || !specialites_id || !niveaux_id) return res.status(400).json({ message: "Champs obligatoires manquants." });
    db.query("INSERT INTO parcours (libelle, specialites_id, niveaux_id, cycles_id) VALUES (?, ?, ?, ?)",
        [libelle, specialites_id, niveaux_id, cycles_id || null], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, libelle, specialites_id, niveaux_id, cycles_id });
        });
});

router.put("/:id", (req, res) => {
    const { libelle, specialites_id, niveaux_id, cycles_id } = req.body;
    if (!libelle || !specialites_id || !niveaux_id) return res.status(400).json({ message: "Champs obligatoires manquants." });
    db.query("UPDATE parcours SET libelle=?, specialites_id=?, niveaux_id=?, cycles_id=? WHERE id=?",
        [libelle, specialites_id, niveaux_id, cycles_id || null, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM parcours WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;
