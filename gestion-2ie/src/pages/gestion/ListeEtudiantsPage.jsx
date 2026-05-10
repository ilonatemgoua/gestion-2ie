import { useState, useEffect } from "react";
import { ServiceEtudiants, createService } from "../../Service/ServiceGeneric";

const ServicePays      = createService("pays");
const ServiceCivilites = createService("civilites");

const styles = `
.val-page { font-family:'DM Sans','Segoe UI',sans-serif; }
.val-page-title { font-size:1.4rem; font-weight:700; color:#e91e63; margin:0 0 20px; display:flex; align-items:center; gap:10px; }
.val-page-title::before { content:'♥'; color:#e91e63; font-size:1rem; }
.val-search-bar { display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.04); border:1px solid rgba(233,30,99,0.15); border-radius:12px; padding:10px 16px; margin-bottom:16px; }
.val-search-bar input { background:none; border:none; outline:none; color:#f8e6ee; font-size:0.9rem; width:100%; font-family:inherit; }
.val-search-bar input::placeholder { color:rgba(255,192,203,0.25); }
.val-table-card { background:rgba(255,255,255,0.03); border:1px solid rgba(233,30,99,0.15); border-radius:16px; overflow:hidden; }
.val-table-header { padding:14px 20px; background:rgba(233,30,99,0.1); border-bottom:1px solid rgba(233,30,99,0.15); font-size:0.9rem; font-weight:600; color:#f48fb1; display:flex; align-items:center; justify-content:space-between; }
.val-table-count { font-size:0.8rem; color:rgba(255,192,203,0.45); }
.val-table-responsive { overflow-x:auto; }
.val-table { width:100%; border-collapse:collapse; font-size:0.875rem; color:#f8e6ee; }
.val-table thead th { background:rgba(233,30,99,0.08); padding:11px 14px; text-align:left; font-size:0.78rem; font-weight:600; text-transform:uppercase; letter-spacing:0.05em; color:rgba(255,192,203,0.6); border-bottom:1px solid rgba(233,30,99,0.12); }
.val-table tbody tr { border-bottom:1px solid rgba(233,30,99,0.07); transition:background 0.15s; }
.val-table tbody tr:last-child { border-bottom:none; }
.val-table tbody tr:hover { background:rgba(233,30,99,0.06); }
.val-table td { padding:10px 14px; vertical-align:middle; }
.val-action-btns { display:flex; gap:6px; align-items:center; }
.val-btn-edit { display:inline-flex; align-items:center; gap:4px; padding:5px 12px; font-size:12px; font-weight:500; background:rgba(33,150,243,0.12); border:1px solid rgba(33,150,243,0.25); border-radius:7px; color:#90caf9; cursor:pointer; transition:background 0.2s; font-family:inherit; }
.val-btn-edit:hover { background:rgba(33,150,243,0.22); }
.val-btn-delete { display:inline-flex; align-items:center; gap:4px; padding:5px 12px; font-size:12px; font-weight:500; background:rgba(233,30,99,0.1); border:1px solid rgba(233,30,99,0.25); border-radius:7px; color:#f48fb1; cursor:pointer; transition:background 0.2s; font-family:inherit; }
.val-btn-delete:hover { background:rgba(233,30,99,0.22); }
.val-empty-state { text-align:center; padding:40px 20px; color:rgba(255,192,203,0.3); font-size:0.9rem; }
.val-empty-state div { font-size:2rem; margin-bottom:8px; }
.val-loading { text-align:center; padding:30px; color:rgba(255,192,203,0.4); }
.val-alert-error { background:rgba(233,30,99,0.12); border:1px solid rgba(233,30,99,0.3); border-radius:10px; padding:10px 16px; color:#f48fb1; margin-bottom:16px; }

/* Modal */
.val-modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.7); z-index:500; display:flex; align-items:center; justify-content:center; padding:1rem; backdrop-filter:blur(3px); }
.val-modal { background:#1e0018; border:1px solid rgba(233,30,99,0.3); border-radius:20px; padding:28px; width:100%; max-width:560px; max-height:90vh; overflow-y:auto; box-shadow:0 20px 60px rgba(0,0,0,0.7); animation:fadeIn 0.2s ease; }
@keyframes fadeIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
.val-modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; padding-bottom:14px; border-bottom:1px solid rgba(233,30,99,0.15); }
.val-modal-title { font-size:1.1rem; font-weight:700; color:#f48fb1; margin:0; }
.val-modal-close { background:none; border:none; color:rgba(255,192,203,0.4); font-size:1.3rem; cursor:pointer; transition:color 0.2s; }
.val-modal-close:hover { color:#f48fb1; }
.val-form-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; }
.val-field { display:flex; flex-direction:column; gap:6px; }
.val-label { font-size:0.78rem; font-weight:500; color:rgba(255,192,203,0.6); letter-spacing:0.05em; text-transform:uppercase; }
..val-input,.val-select { background:#fff; border:1px solid rgba(233,30,99,0.2); border-radius:10px; padding:9px 14px; color:#000; font-size:0.9rem; outline:none; transition:border-color 0.2s,box-shadow 0.2s; width:100%; box-sizing:border-box; font-family:inherit; }
.val-input::placeholder { color:rgba(0,0,0,0.3); }
.val-input:focus,.val-select:focus { border-color:rgba(233,30,99,0.6); box-shadow:0 0 0 3px rgba(233,30,99,0.14); }
.val-select option { background:#fff; color:#000; }
.val-error-msg { font-size:0.78rem; color:#f48fb1; }
.val-form-actions { display:flex; gap:12px; margin-top:20px; }
.val-btn-submit { padding:9px 22px; background:linear-gradient(135deg,#e91e63,#ad1457); border:none; border-radius:10px; color:#fff; font-size:13.5px; font-weight:600; cursor:pointer; transition:transform 0.18s,opacity 0.18s; box-shadow:0 4px 14px rgba(233,30,99,0.35); font-family:inherit; }
.val-btn-submit:hover:not(:disabled) { transform:translateY(-1px); }
.val-btn-submit:disabled { opacity:0.6; cursor:not-allowed; }
.val-alert-success { background:rgba(76,175,80,0.12); border:1px solid rgba(76,175,80,0.3); border-radius:10px; padding:10px 16px; color:#a5d6a7; margin-bottom:16px; font-size:0.875rem; }
`;

function EditModal({ item, pays, civilites, onClose, onSaved }) {
    const [form, setForm]     = useState({ ...item });
    const [errors, setErrors] = useState({});
    const [sub, setSub]       = useState(false);
    const [ok, setOk]         = useState("");

    const hc = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

    const save = async () => {
        const e = {};
        if (!form.nom?.trim())    e.nom = "Obligatoire";
        if (!form.prenoms?.trim()) e.prenoms = "Obligatoire";
        if (!form.pays_id)        e.pays_id = "Obligatoire";
        if (!form.civilites_id)   e.civilites_id = "Obligatoire";
        if (Object.keys(e).length) { setErrors(e); return; }
        try {
            setSub(true);
            await ServiceEtudiants.update(item.id, form);
            setOk("Mis à jour !");
            onSaved();
            setTimeout(() => { setOk(""); onClose(); }, 1200);
        } catch { setErrors({ _: "Erreur mise à jour." }); }
        finally { setSub(false); }
    };

    return (
        <div className="val-modal-overlay" onClick={onClose}>
            <div className="val-modal" onClick={e => e.stopPropagation()}>
                <div className="val-modal-header">
                    <p className="val-modal-title">Modifier l'étudiant</p>
                    <button className="val-modal-close" onClick={onClose}>✕</button>
                </div>
                {ok && <div className="val-alert-success">✔ {ok}</div>}
                {errors._ && <div className="val-alert-error">{errors._}</div>}
                <div className="val-form-grid">
                    <div className="val-field">
                        <label className="val-label">Civilité *</label>
                        <select className="val-select" value={form.civilites_id} onChange={hc("civilites_id")}>
                            <option value="">--</option>
                            {civilites.map(c => <option key={c.id} value={c.id}>{c.libelle}</option>)}
                        </select>
                        {errors.civilites_id && <small className="val-error-msg">{errors.civilites_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Nom *</label>
                        <input className="val-input" value={form.nom} onChange={hc("nom")} />
                        {errors.nom && <small className="val-error-msg">{errors.nom}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Prénoms *</label>
                        <input className="val-input" value={form.prenoms} onChange={hc("prenoms")} />
                        {errors.prenoms && <small className="val-error-msg">{errors.prenoms}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Date naissance</label>
                        <input className="val-input" type="date" value={form.dateNaissance?.slice(0,10)||""} onChange={hc("dateNaissance")} />
                    </div>
                    <div className="val-field">
                        <label className="val-label">Pays *</label>
                        <select className="val-select" value={form.pays_id} onChange={hc("pays_id")}>
                            <option value="">--</option>
                            {pays.map(p => <option key={p.id} value={p.id}>{p.libelle}</option>)}
                        </select>
                        {errors.pays_id && <small className="val-error-msg">{errors.pays_id}</small>}
                    </div>
                    <div className="val-field">
                        <label className="val-label">Email</label>
                        <input className="val-input" type="email" value={form.email||""} onChange={hc("email")} />
                    </div>
                    <div className="val-field">
                        <label className="val-label">Téléphone</label>
                        <input className="val-input" value={form.telephone||""} onChange={hc("telephone")} />
                    </div>
                </div>
                <div className="val-form-actions">
                    <button className="val-btn-submit" onClick={save} disabled={sub}>
                        {sub ? "Enregistrement..." : "Enregistrer"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function ListeEtudiantsPage() {
    const [etudiants,  setEtudiants]  = useState([]);
    const [loading,    setLoading]    = useState(true);
    const [erreur,     setErreur]     = useState(null);
    const [q,          setQ]          = useState("");
    const [editItem,   setEditItem]   = useState(null);
    const [pays,       setPays]       = useState([]);
    const [civilites,  setCivilites]  = useState([]);

    const load = () => {
        setLoading(true);
        ServiceEtudiants.getAll()
            .then(r => { setEtudiants(r.data); setLoading(false); })
            .catch(() => { setErreur("Erreur chargement."); setLoading(false); });
    };

    useEffect(() => {
        load();
        ServicePays.getAll().then(r => setPays(r.data)).catch(() => {});
        ServiceCivilites.getAll().then(r => setCivilites(r.data)).catch(() => {});
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Confirmer la suppression ?")) return;
        try { await ServiceEtudiants.remove(id); load(); }
        catch { alert("Erreur suppression."); }
    };

    const filtered = etudiants.filter(e => !q ||
        e.nom?.toUpperCase().includes(q.toUpperCase()) ||
        e.prenoms?.toUpperCase().includes(q.toUpperCase()) ||
        e.email?.toUpperCase().includes(q.toUpperCase())
    );

    if (loading) return <div className="val-loading">Chargement...</div>;
    if (erreur)  return <div className="val-alert-error">{erreur}</div>;

    return (
        <div className="val-page">
            <style>{styles}</style>
            <h1 className="val-page-title">Liste des Étudiants</h1>

            <div className="val-search-bar">
                <span>🔍</span>
                <input placeholder="Rechercher par nom, prénom, email..."
                    value={q} onChange={e => setQ(e.target.value)} />
            </div>

            <div className="val-table-card">
                <div className="val-table-header">
                    <span>Étudiants enregistrés</span>
                    <span className="val-table-count">{filtered.length} étudiant(s)</span>
                </div>
                <div className="val-table-responsive">
                    {filtered.length === 0 ? (
                        <div className="val-empty-state"><div>🌸</div>Aucun étudiant trouvé</div>
                    ) : (
                        <table className="val-table">
                            <thead>
                                <tr>
                                    <th>N°</th>
                                    <th>Civilité</th>
                                    <th>Nom</th>
                                    <th>Prénoms</th>
                                    <th>Pays</th>
                                    <th>Email</th>
                                    <th>Téléphone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((e, idx) => (
                                    <tr key={e.id}>
                                        <td>{idx + 1}</td>
                                        <td>{e.civilite_libelle || '—'}</td>
                                        <td>{e.nom}</td>
                                        <td>{e.prenoms}</td>
                                        <td>{e.pays_libelle || '—'}</td>
                                        <td>{e.email || '—'}</td>
                                        <td>{e.telephone || '—'}</td>
                                        <td>
                                            <div className="val-action-btns">
                                                <button className="val-btn-edit" onClick={() => setEditItem(e)}>✏ Modifier</button>
                                                <button className="val-btn-delete" onClick={() => handleDelete(e.id)}>🗑 Supprimer</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {editItem && (
                <EditModal
                    item={editItem}
                    pays={pays}
                    civilites={civilites}
                    onClose={() => setEditItem(null)}
                    onSaved={load}
                />
            )}
        </div>
    );
}
export default ListeEtudiantsPage;
