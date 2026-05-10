import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { createService } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const ServiceEcoles = createService("ecoles");

const COLUMNS = [
    { key: "code",      label: "Code"     },
    { key: "libelle",   label: "Libellé"  },
    { key: "email",     label: "Email"    },
    { key: "adresse",   label: "Adresse"  },
    { key: "telephone", label: "Contact"  },
];

const FIELDS = [
    { name: "libelle", label: "Libellé *", type: "text", placeholder: "Nom de l'école" },
    { name: "code", label: "Code *", type: "text", placeholder: "ex: 2IE" },
    { name: "adresse", label: "Adresse *", type: "text", placeholder: "Adresse" },
    { name: "telephone", label: "Contact *", type: "text", placeholder: "+226 XXXXXXXX" },
    { name: "email", label: "Email *", type: "email", placeholder: "nom@example.com" },
];

const DEFAULT_FORM = { libelle: "", code: "", adresse: "", telephone: "", email: "" };

function validate(data) {
    const e = {};
    if (!data.libelle?.trim())   e.libelle   = "Le nom est obligatoire.";
    if (!data.code?.trim())      e.code      = "Le code est obligatoire.";
    if (!data.adresse?.trim())   e.adresse   = "L'adresse est obligatoire.";
    if (!data.telephone?.trim()) e.telephone = "Le contact est obligatoire.";
    if (!data.email?.trim()) {
        e.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        e.email = "Email invalide.";
    }
    return e;
}

function EcolePage() {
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
        ServiceEcoles.getAll()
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
            await ServiceEcoles.create(formData);
            setSuccess("École ajoutée avec succès !");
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
            await ServiceEcoles.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette école ?")) return;
        try {
            await ServiceEcoles.remove(id);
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
                <h1 className="val-page-title">Écoles</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter une École"}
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
                    titre="Ajouter une École"
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Écoles"
                searchPlaceholder="Rechercher une école..."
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
                titre="Modifier l'École"
            />
        </div>
    );
}

export default EcolePage;
