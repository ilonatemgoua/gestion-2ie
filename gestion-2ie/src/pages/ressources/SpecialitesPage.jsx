import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { ServiceSpecialites, ServiceFilieres } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const COLUMNS = [
    { key: "libelle",          label: "Libellé"    },
    { key: "filiere_libelle",  label: "Filière"    },
    { key: "description",      label: "Description"},
];

const FIELDS = [
    { name: "libelle", label: "Libellé *", type: "text", placeholder: "ex: Réseaux et Sécurité" },
    { name: "filieres_id", label: "Filière *", type: "select" },
    { name: "description", label: "Description", type: "textarea", placeholder: "Description..." },
];

const DEFAULT_FORM = { libelle: "", filieres_id: "", description: "" };

function validate(data) {
    const e = {};
    if (!data.libelle?.trim())  e.libelle     = "Le libellé est obligatoire.";
    if (!data.filieres_id)      e.filieres_id = "La filière est obligatoire.";
    return e;
}

function SpecialitesPage() {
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
        ServiceSpecialites.getAll()
            .then(r => { setItems(r.data); setLoading(false); })
            .catch(() => { setErreur("Erreur lors du chargement."); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const filieresRes = await ServiceFilieres.getAll();
                setOptions({
                    filieres_id: [{ value: "", label: "-- Choisir une filière --" }, ...filieresRes.data.map(f => ({ value: f.id, label: f.libelle }))]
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
            await ServiceSpecialites.create(formData);
            setSuccess("Spécialité ajoutée avec succès !");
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
            await ServiceSpecialites.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette spécialité ?")) return;
        try {
            await ServiceSpecialites.remove(id);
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
                <h1 className="val-page-title">Spécialités</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter une Spécialité"}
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
                    titre="Ajouter une Spécialité"
                    options={options}
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Spécialités"
                searchPlaceholder="Rechercher une spécialité..."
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
                titre="Modifier la Spécialité"
                options={options}
            />
        </div>
    );
}

export default SpecialitesPage;
