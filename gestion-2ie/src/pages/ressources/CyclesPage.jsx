import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { ServiceCycles } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const COLUMNS = [
    { key: "libelle",      label: "Libellé"       },
    { key: "duree_annees", label: "Durée (années)" },
];

const FIELDS = [
    { name: "libelle", label: "Libellé *", type: "text", placeholder: "ex: Licence" },
    { name: "duree_annees", label: "Durée (années) *", type: "number", placeholder: "3" },
];

const DEFAULT_FORM = { libelle: "", duree_annees: "3" };

function validate(data) {
    const e = {};
    if (!data.libelle?.trim()) e.libelle = "Le libellé est obligatoire.";
    if (!data.duree_annees)    e.duree_annees = "La durée est obligatoire.";
    return e;
}

function CyclesPage() {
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

    const load = () => {
        setLoading(true);
        ServiceCycles.getAll()
            .then(r => { setItems(r.data); setLoading(false); })
            .catch(() => { setErreur("Erreur lors du chargement."); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    const handleChange = field => e =>
        setFormData(prev => ({ ...prev, [field]: e.target.value }));

    const handleSubmit = async () => {
        const newErrors = validate(formData);
        if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
        try {
            setSubmitting(true);
            await ServiceCycles.create(formData);
            setSuccess("Cycle ajouté avec succès !");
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
            await ServiceCycles.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce cycle ?")) return;
        try {
            await ServiceCycles.remove(id);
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
                <h1 className="val-page-title">Cycles</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter un Cycle"}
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
                    titre="Ajouter un Cycle"
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Cycles"
                searchPlaceholder="Rechercher un cycle..."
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
                titre="Modifier le Cycle"
            />
        </div>
    );
}

export default CyclesPage;
