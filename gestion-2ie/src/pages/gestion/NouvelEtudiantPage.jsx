import { useState, useEffect } from "react";
import { ServiceEtudiants, createService } from "../../Service/ServiceGeneric";

const ServicePays      = createService("pays");     // on réutilise même si pas de route pays, on crée plus bas
const ServiceCivilites = createService("civilites");

const DEFAULT_FORM = {
    nom: "", prenoms: "", pays_id: "", civilites_id: "",
    dateNaissance: "", email: "", telephone: "",
};

const styles = `
.val-page { font-family:'DM Sans','Segoe UI',sans-serif; }
.val-page-title { font-size:1.4rem; font-weight:700; color:#f8e6ee; margin:0 0 20px; display:flex; align-items:center; gap:10px; }
.val-page-title::before { content:'♥'; color:#e91e63; font-size:1rem; }
.val-form-card { background:rgba(255,255,255,0.04); border:1px solid rgba(233,30,99,0.2); border-radius:16px; padding:24px; margin-bottom:24px; }
.val-form-section { font-size:0.85rem; font-weight:600; color:#f48fb1; margin:0 0 14px; padding-bottom:10px; border-bottom:1px solid rgba(233,30,99,0.12); }
.val-form-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin-bottom:20px; }
.val-field { display:flex; flex-direction:column; gap:6px; }
.val-label { font-size:0.78rem; font-weight:500; color:rgba(255,192,203,0.6); letter-spacing:0.05em; text-transform:uppercase; }
..val-input,.val-select { background:#fff; border:1px solid rgba(233,30,99,0.2); border-radius:10px; padding:9px 14px; color:#000; font-size:0.9rem; outline:none; transition:border-color 0.2s,box-shadow 0.2s; width:100%; box-sizing:border-box; font-family:inherit; }
.val-input::placeholder { color:rgba(0,0,0,0.3); }
.val-input:focus,.val-select:focus { border-color:rgba(233,30,99,0.6); box-shadow:0 0 0 3px rgba(233,30,99,0.14); }
.val-select option { background:#fff; color:#000; }
.val-error-msg { font-size:0.78rem; color:#f48fb1; }
.val-btn-submit { padding:9px 22px; background:linear-gradient(135deg,#e91e63,#ad1457); border:none; border-radius:10px; color:#fff; font-size:13.5px; font-weight:600; cursor:pointer; transition:transform 0.18s,opacity 0.18s; box-shadow:0 4px 14px rgba(233,30,99,0.35); font-family:inherit; }
.val-btn-submit:hover:not(:disabled) { transform:translateY(-1px); }
.val-btn-submit:disabled { opacity:0.6; cursor:not-allowed; }
.val-alert-success { background:rgba(76,175,80,0.12); border:1px solid rgba(76,175,80,0.3); border-radius:10px; padding:10px 16px; color:#a5d6a7; margin-bottom:16px; font-size:0.875rem; }
.val-alert-error { background:rgba(233,30,99,0.12); border:1px solid rgba(233,30,99,0.3); border-radius:10px; padding:10px 16px; color:#f48fb1; margin-bottom:16px; font-size:0.875rem; }
`;

function NouvelEtudiantPage() {
    const [formData,    setFormData]    = useState(DEFAULT_FORM);
    const [errors,      setErrors]      = useState({});
    const [submitting,  setSubmitting]  = useState(false);
    const [success,     setSuccess]     = useState("");
    const [erreur,      setErreur]      = useState("");
    const [pays,        setPays]        = useState([]);
    const [civilites,   setCivilites]   = useState([]);

    useEffect(() => {
        ServicePays.getAll().then(r => setPays(r.data)).catch(() => {});
        ServiceCivilites.getAll().then(r => setCivilites(r.data)).catch(() => {});
    }, []);

    const handleChange = field => e =>
        setFormData(prev => ({ ...prev, [field]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!formData.nom?.trim())        e.nom         = "Le nom est obligatoire.";
        if (!formData.prenoms?.trim())     e.prenoms     = "Les prénoms sont obligatoires.";
        if (!formData.pays_id)            e.pays_id     = "Le pays est obligatoire.";
        if (!formData.civilites_id)       e.civilites_id= "La civilité est obligatoire.";
        return e;
    };

    const handleSubmit = async () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        try {
            setSubmitting(true);
            await ServiceEtudiants.create(formData);
            setSuccess("Étudiant ajouté avec succès !");
            setFormData(DEFAULT_FORM);
            setErrors({});
            setTimeout(() => setSuccess(""), 4000);
        } catch (err) {
            setErreur("Erreur lors de l'ajout. Vérifiez votre connexion.");
        } finally { setSubmitting(false); }
    };

    return (
        <div className="val-page">
            <style>{styles}</style>
            <h1 className="val-page-title">Ajouter un Étudiant</h1>

            {success && <div className="val-alert-success">✔ {success}</div>}
            {erreur  && <div className="val-alert-error">⚠ {erreur}</div>}

            <div className="val-form-card">
                <p className="val-form-section">Informations personnelles</p>
                <div className="val-form-grid">
                    <div className="val-field">
                        <label className="val-label">Civilité *</label>
                        <select className="val-select" value={formData.civilites_id} onChange={handleChange("civilites_id")}>
                            <option value="">-- Choisir --</option>
                            {civilites.map(c => <option key={c.id} value={c.id}>{c.libelle}</option>)}
                        </select>
                        {errors.civilites_id && <small className="val-error-msg">{errors.civilites_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Nom *</label>
                        <input className="val-input" type="text" placeholder="Nom de famille"
                            value={formData.nom} onChange={handleChange("nom")} />
                        {errors.nom && <small className="val-error-msg">{errors.nom}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Prénoms *</label>
                        <input className="val-input" type="text" placeholder="Prénom(s)"
                            value={formData.prenoms} onChange={handleChange("prenoms")} />
                        {errors.prenoms && <small className="val-error-msg">{errors.prenoms}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Date de naissance</label>
                        <input className="val-input" type="date"
                            value={formData.dateNaissance} onChange={handleChange("dateNaissance")} />
                    </div>
                    <div className="val-field">
                        <label className="val-label">Pays *</label>
                        <select className="val-select" value={formData.pays_id} onChange={handleChange("pays_id")}>
                            <option value="">-- Choisir --</option>
                            {pays.map(p => <option key={p.id} value={p.id}>{p.libelle}</option>)}
                        </select>
                        {errors.pays_id && <small className="val-error-msg">{errors.pays_id}</small>}
                    </div>
                </div>

                <p className="val-form-section">Contact</p>
                <div className="val-form-grid">
                    <div className="val-field">
                        <label className="val-label">Email</label>
                        <input className="val-input" type="email" placeholder="etudiant@exemple.com"
                            value={formData.email} onChange={handleChange("email")} />
                        {errors.email && <small className="val-error-msg">{errors.email}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Téléphone</label>
                        <input className="val-input" type="text" placeholder="+226 XXXXXXXX"
                            value={formData.telephone} onChange={handleChange("telephone")} />
                    </div>
                </div>

                <button className="val-btn-submit" onClick={handleSubmit} disabled={submitting}>
                    {submitting ? "Enregistrement..." : "➕ Ajouter l'étudiant"}
                </button>
            </div>
        </div>
    );
}
export default NouvelEtudiantPage;
