require('dotenv').config();
const express = require("express");
const cors    = require("cors");
const app     = express();

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Non autorisé par CORS'));
        }
    },
    credentials: true,
}));
app.use(express.json());

// Auth
app.use("/api/auth",       require("./routes/auth"));

// Ressources de base
app.use("/api/ecoles",      require("./routes/ecole"));
app.use("/api/filieres",    require("./routes/filiere"));
app.use("/api/specialites", require("./routes/specialite"));
app.use("/api/niveaux",     require("./routes/niveau"));
app.use("/api/cycles",      require("./routes/cycle"));
app.use("/api/parcours",    require("./routes/parcours"));
app.use("/api/pays",        require("./routes/pays"));
app.use("/api/civilites",   require("./routes/civilite"));
app.use("/api/anneeacademiques", require("./routes/anneeacademiques"));
app.use("/api/inscriptions", require("./routes/inscriptions"));

// Gestion étudiants
app.use("/api/etudiants",   require("./routes/etudiant"));

const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
