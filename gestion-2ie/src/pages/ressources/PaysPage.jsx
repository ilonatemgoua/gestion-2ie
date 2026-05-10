import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { createService } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const ServicePays = createService("pays");

const COLUMNS = [
    { key: "libelle",     label: "Libellé"    },
    { key: "nationalite", label: "Nationalité"},
    { key: "code",        label: "Code"       },
    { key: "iso",         label: "ISO"        },
];

const FIELDS = [
    { name: "libelle", label: "Libellé *", type: "text", placeholder: "Nom du pays" },
    { name: "nationalite", label: "Nationalité", type: "text", placeholder: "Nationalité" },
    { name: "code", label: "Code", type: "text", placeholder: "Code pays" },
    { name: "iso", label: "ISO", type: "text", placeholder: "Code ISO" },
];

const DEFAULT_FORM = { libelle: "", nationalite: "", code: "", iso: "" };

function validate(data) {
    const e = {};
    if (!data.libelle?.trim()) e.libelle = "Le libellé est obligatoire.";
    return e;
}

function PaysPage() {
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
        ServicePays.getAll()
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
            await ServicePays.create(formData);
            setSuccess("Pays ajouté avec succès !");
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
            await ServicePays.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce pays ?")) return;
        try {
            await ServicePays.remove(id);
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
                <h1 className="val-page-title">Pays</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter un Pays"}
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
                    titre="Ajouter un Pays"
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Pays"
                searchPlaceholder="Rechercher un pays..."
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
                titre="Modifier le Pays"
            />
        </div>
    );
}

export default PaysPage;