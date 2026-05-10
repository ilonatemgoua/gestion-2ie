const express = require("express");
const router  = express.Router();
const db      = require("../db");

router.get("/", (req, res) => {
    const query = `
        SELECT i.*, e.nom, e.prenoms, p.libelle as parcours, a.libelle as annee_academique, d.libelle as decision
        FROM inscriptions i
        JOIN etudiants e ON i.etudiants_id = e.id
        JOIN parcours p ON i.parcours_id = p.id
        JOIN anneeacademiques a ON i.annee_academique_id = a.id
        JOIN decisions d ON i.decisions_id = d.id
        ORDER BY i.dateInscription DESC
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        res.json(results);
    });
});

router.get("/:id", (req, res) => {
    const query = `
        SELECT i.*, e.nom, e.prenoms, p.libelle as parcours, a.libelle as annee_academique, d.libelle as decision
        FROM inscriptions i
        JOIN etudiants e ON i.etudiants_id = e.id
        JOIN parcours p ON i.parcours_id = p.id
        JOIN anneeacademiques a ON i.annee_academique_id = a.id
        JOIN decisions d ON i.decisions_id = d.id
        WHERE i.id = ?
    `;
    db.query(query, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json(results[0]);
    });
});

router.post("/", (req, res) => {
    const { etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription } = req.body;
    if (!etudiants_id || !parcours_id || !annee_academique_id || !decisions_id || !dateInscription) {
        return res.status(400).json({ message: "Tous les champs obligatoires." });
    }
    db.query("INSERT INTO inscriptions (etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription) VALUES (?, ?, ?, ?, ?)",
        [etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            res.status(201).json({ id: result.insertId, etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription });
        });
});

router.put("/:id", (req, res) => {
    const { etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription } = req.body;
    if (!etudiants_id || !parcours_id || !annee_academique_id || !decisions_id || !dateInscription) {
        return res.status(400).json({ message: "Tous les champs obligatoires." });
    }
    db.query("UPDATE inscriptions SET etudiants_id=?, parcours_id=?, annee_academique_id=?, decisions_id=?, dateInscription=? WHERE id=?",
        [etudiants_id, parcours_id, annee_academique_id, decisions_id, dateInscription, req.params.id], (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
            res.json({ message: "Mis à jour" });
        });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM inscriptions WHERE id = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur", erreur: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Non trouvé" });
        res.json({ message: "Supprimé" });
    });
});

module.exports = router;