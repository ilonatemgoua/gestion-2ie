import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { ServiceParcours, ServiceSpecialites, ServiceNiveaux, ServiceCycles } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const COLUMNS = [
    { key: "libelle",           label: "Libellé"     },
    { key: "specialite_libelle",label: "Spécialité"  },
    { key: "niveau_libelle",    label: "Niveau"      },
    { key: "cycle_libelle",     label: "Cycle"       },
];

const FIELDS = [
    { name: "libelle", label: "Libellé *", type: "text", placeholder: "ex: Parcours RS L1" },
    { name: "specialites_id", label: "Spécialité *", type: "select" },
    { name: "niveaux_id", label: "Niveau *", type: "select" },
    { name: "cycles_id", label: "Cycle", type: "select" },
];

const DEFAULT_FORM = { libelle: "", specialites_id: "", niveaux_id: "", cycles_id: "" };

function validate(data) {
    const e = {};
    if (!data.libelle?.trim())    e.libelle       = "Le libellé est obligatoire.";
    if (!data.specialites_id)     e.specialites_id= "La spécialité est obligatoire.";
    if (!data.niveaux_id)         e.niveaux_id    = "Le niveau est obligatoire.";
    return e;
}

function ParcoursPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState(DEFAULT_FORM);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState("");

    const [editItem, setEditItem] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [editErrors, setEditErrors] = useState({});
    const [editSub, setEditSub] = useState(false);
    const [editSuccess, setEditSuccess] = useState("");

    const [options, setOptions] = useState({});

    const load = () => {
        setLoading(true);
        ServiceParcours.getAll()
            .then(r => { setItems(r.data); setLoading(false); })
            .catch(() => { setErreur("Erreur lors du chargement."); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const [specialitesRes, niveauxRes, cyclesRes] = await Promise.all([
                    ServiceSpecialites.getAll(),
                    ServiceNiveaux.getAll(),
                    ServiceCycles.getAll()
                ]);
                setOptions({
                    specialites_id: [{ value: "", label: "-- Choisir --" }, ...specialitesRes.data.map(s => ({ value: s.id, label: s.libelle }))],
                    niveaux_id: [{ value: "", label: "-- Choisir --" }, ...niveauxRes.data.map(n => ({ value: n.id, label: n.libelle }))],
                    cycles_id: [{ value: "", label: "-- Optionnel --" }, ...cyclesRes.data.map(c => ({ value: c.id, label: c.libelle }))]
                });
            } catch (err) {
                console.error("Erreur lors du chargement des options", err);
            }
        };
        fetchOptions();
    }, []);

    const handleChange = field => e =>
        setFormData(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async () => {
        const newErrors = validate(formData);
        if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
        try {
            setSubmitting(true);
            await ServiceParcours.create(formData);
            setSuccess("Parcours ajouté avec succès !");
            setFormData(DEFAULT_FORM);
            setErrors({});
            setShowForm(false);
            load();
            setTimeout(() => setSuccess(""), 3000);
        } catch (err) {
            if (err.response?.data?.errors) setErrors(err.response.data.errors);
            else setErreur("Erreur lors de l'ajout.");
        } finally { setSubmitting(false); }
    };

    const openEdit = item => {
        setEditItem(item);
        setEditForm({ ...item });
        setEditErrors({});
        setEditSuccess("");
    };

    const handleEditChange = field => e =>
        setEditForm(prev => ({ ...prev, [field]: e.target.value }));

    const handleUpdate = async () => {
        const newErrors = validate(editForm);
        if (Object.keys(newErrors).length) { setEditErrors(newErrors); return; }
        try {
            setEditSub(true);
            await ServiceParcours.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce parcours ?")) return;
        try {
            await ServiceParcours.remove(id);
            load();
        } catch (err) {
            alert("Erreur lors de la suppression.");
        }
    };

    if (loading) return <div className="val-loading">Chargement...</div>;
    if (erreur) return <div className="val-alert-error">{erreur}</div>;

    return (
        <div className="val-page">
            <div className="val-page-header">
                <h1 className="val-page-title">Parcours</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter un Parcours"}
                </button>
            </div>

            {showForm && (
                <GenericAjout
                    fields={FIELDS}
                    formData={formData}
                    handleChange={handleChange}
                    errors={errors}
                    onSubmit={handleSubmit}
                    submitting={submitting}
                    success={success}
                    titre="Ajouter un Parcours"
                    options={options}
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Parcours"
                searchPlaceholder="Rechercher un parcours..."
            />

            <GenericEditModal
                isOpen={!!editItem}
                onClose={() => setEditItem(null)}
                fields={FIELDS}
                formData={editForm}
                handleChange={handleEditChange}
                errors={editErrors}
                onSubmit={handleUpdate}
                submitting={editSub}
                success={editSuccess}
                titre="Modifier le Parcours"
                options={options}
            />
        </div>
    );
}

export default ParcoursPage;
