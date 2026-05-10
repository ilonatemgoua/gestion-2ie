import { useState, useEffect } from "react";
import { createService } from "../../Service/ServiceGeneric";

const ServiceInscriptions = createService("inscriptions");
const ServiceEtudiants    = createService("etudiants");
const ServiceParcours     = createService("parcours");
const ServiceAnneeAcademiques = createService("anneeacademiques");
const ServiceDecisions    = createService("decisions");

const DEFAULT_FORM = {
    etudiants_id: "", parcours_id: "", annee_academique_id: "", decisions_id: "", dateInscription: "",
};

const styles = `
.val-page { font-family:'DM Sans','Segoe UI',sans-serif; }
.val-page-title { font-size:1.4rem; font-weight:700; color:#e91e63; margin:0 0 20px; display:flex; align-items:center; gap:10px; }
.val-page-title::before { content:'♥'; color:#e91e63; font-size:1rem; }
.val-form-card { background:rgba(233,30,99,0.05); border:1px solid rgba(233,30,99,0.2); border-radius:16px; padding:24px; margin-bottom:24px; }
.val-form-section { font-size:0.85rem; font-weight:600; color:#e91e63; margin:0 0 14px; padding-bottom:10px; border-bottom:1px solid rgba(233,30,99,0.12); }
.val-form-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin-bottom:20px; }
.val-field { display:flex; flex-direction:column; gap:6px; }
.val-label { font-size:0.78rem; font-weight:500; color:rgba(0,0,0,0.6); letter-spacing:0.05em; text-transform:uppercase; }
.val-input,.val-select { background:#fff; border:1px solid rgba(233,30,99,0.3); border-radius:10px; padding:9px 14px; color:#333; font-size:0.9rem; outline:none; transition:border-color 0.2s,box-shadow 0.2s; width:100%; box-sizing:border-box; font-family:inherit; }
.val-input::placeholder { color:rgba(0,0,0,0.3); }
.val-input:focus,.val-select:focus { border-color:rgba(233,30,99,0.6); box-shadow:0 0 0 3px rgba(233,30,99,0.14); }
.val-select option { background:#fff; color:#333; }
.val-error-msg { font-size:0.78rem; color:#e91e63; }
.val-btn-submit { padding:9px 22px; background:linear-gradient(135deg,#e91e63,#ad1457); border:none; border-radius:10px; color:#fff; font-size:13.5px; font-weight:600; cursor:pointer; transition:transform 0.18s,opacity 0.18s; box-shadow:0 4px 14px rgba(233,30,99,0.35); font-family:inherit; }
.val-btn-submit:hover:not(:disabled) { transform:translateY(-1px); }
.val-btn-submit:disabled { opacity:0.6; cursor:not-allowed; }
.val-alert-success { background:rgba(76,175,80,0.12); border:1px solid rgba(76,175,80,0.3); border-radius:10px; padding:10px 16px; color:#2e7d32; margin-bottom:16px; font-size:0.875rem; }
.val-alert-error { background:rgba(233,30,99,0.12); border:1px solid rgba(233,30,99,0.3); border-radius:10px; padding:10px 16px; color:#c2185b; margin-bottom:16px; font-size:0.875rem; }
`;

function InscrireEtudiantPage() {
    const [formData,    setFormData]    = useState(DEFAULT_FORM);
    const [errors,      setErrors]      = useState({});
    const [submitting,  setSubmitting]  = useState(false);
    const [success,     setSuccess]     = useState("");
    const [erreur,      setErreur]      = useState("");
    const [etudiants,   setEtudiants]   = useState([]);
    const [parcours,    setParcours]    = useState([]);
    const [annees,      setAnnees]      = useState([]);
    const [decisions,   setDecisions]   = useState([]);

    useEffect(() => {
        ServiceEtudiants.getAll().then(r => setEtudiants(r.data)).catch(() => {});
        ServiceParcours.getAll().then(r => setParcours(r.data)).catch(() => {});
        ServiceAnneeAcademiques.getAll().then(r => setAnnees(r.data)).catch(() => {});
        ServiceDecisions.getAll().then(r => setDecisions(r.data)).catch(() => {});
    }, []);

    const handleChange = field => e =>
        setFormData(prev => ({ ...prev, [field]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!formData.etudiants_id)         e.etudiants_id         = "Étudiant obligatoire.";
        if (!formData.parcours_id)          e.parcours_id          = "Parcours obligatoire.";
        if (!formData.annee_academique_id)  e.annee_academique_id  = "Année académique obligatoire.";
        if (!formData.decisions_id)         e.decisions_id         = "Décision obligatoire.";
        if (!formData.dateInscription)      e.dateInscription      = "Date d'inscription obligatoire.";
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
        try {
            setSubmitting(true);
            await ServiceInscriptions.create(formData);
            setSuccess("Inscription ajoutée avec succès !");
            setFormData(DEFAULT_FORM);
            setErrors({});
            setTimeout(() => setSuccess(""), 3000);
        } catch (err) {
            if (err.response?.data?.errors) setErrors(err.response.data.errors);
            else setErreur("Erreur lors de l'ajout.");
        } finally { setSubmitting(false); }
    };

    return (
        <div className="val-page">
            <style>{styles}</style>

            <h1 className="val-page-title">Inscrire un Étudiant</h1>

            {success && <div className="val-alert-success">✔ {success}</div>}
            {erreur && <div className="val-alert-error">{erreur}</div>}

            <form className="val-form-card" onSubmit={handleSubmit}>
                <p className="val-form-section">Informations d'Inscription</p>
                <div className="val-form-grid">
                    <div className="val-field">
                        <label className="val-label">Étudiant *</label>
                        <select className="val-select" value={formData.etudiants_id} onChange={handleChange("etudiants_id")}>
                            <option value="">Sélectionner un étudiant</option>
                            {etudiants.map(e => <option key={e.id} value={e.id}>{e.nom} {e.prenoms}</option>)}
                        </select>
                        {errors.etudiants_id && <small className="val-error-msg">{errors.etudiants_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Parcours *</label>
                        <select className="val-select" value={formData.parcours_id} onChange={handleChange("parcours_id")}>
                            <option value="">Sélectionner un parcours</option>
                            {parcours.map(p => <option key={p.id} value={p.id}>{p.libelle}</option>)}
                        </select>
                        {errors.parcours_id && <small className="val-error-msg">{errors.parcours_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Année Académique *</label>
                        <select className="val-select" value={formData.annee_academique_id} onChange={handleChange("annee_academique_id")}>
                            <option value="">Sélectionner une année</option>
                            {annees.map(a => <option key={a.id} value={a.id}>{a.libelle}</option>)}
                        </select>
                        {errors.annee_academique_id && <small className="val-error-msg">{errors.annee_academique_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Décision *</label>
                        <select className="val-select" value={formData.decisions_id} onChange={handleChange("decisions_id")}>
                            <option value="">Sélectionner une décision</option>
                            {decisions.map(d => <option key={d.id} value={d.id}>{d.libelle}</option>)}
                        </select>
                        {errors.decisions_id && <small className="val-error-msg">{errors.decisions_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Date d'Inscription *</label>
                        <input className="val-input" type="date" value={formData.dateInscription} onChange={handleChange("dateInscription")} />
                        {errors.dateInscription && <small className="val-error-msg">{errors.dateInscription}</small>}
                    </div>
                </div>
                <button className="val-btn-submit" type="submit" disabled={submitting}>
                    {submitting ? "Inscription en cours..." : "Inscrire"}
                </button>
            </form>
        </div>
    );
}

export default InscrireEtudiantPage;