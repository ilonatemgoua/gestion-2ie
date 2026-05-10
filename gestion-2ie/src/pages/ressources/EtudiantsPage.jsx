import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { createService } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const ServiceEtudiants = createService("etudiants");

const COLUMNS = [
    { key: "nom",               label: "Nom"       },
    { key: "prenoms",           label: "Prénoms"   },
    { key: "civilite_libelle",  label: "Civilité"  },
    { key: "pays_libelle",      label: "Pays"      },
    { key: "dateNaissance",     label: "Naissance" },
    { key: "email",             label: "Email"     },
    { key: "telephone",         label: "Téléphone" },
];

const FIELDS = [
    { name: "nom", label: "Nom *", type: "text", placeholder: "Nom" },
    { name: "prenoms", label: "Prénoms *", type: "text", placeholder: "Prénoms" },
    { name: "pays_id", label: "ID Pays *", type: "number", placeholder: "ID du pays" },
    { name: "civilites_id", label: "ID Civilité *", type: "number", placeholder: "ID de la civilité" },
    { name: "dateNaissance", label: "Date de Naissance", type: "date" },
    { name: "email", label: "Email", type: "email", placeholder: "Email" },
    { name: "telephone", label: "Téléphone", type: "text", placeholder: "Téléphone" },
];

const DEFAULT_FORM = { nom: "", prenoms: "", pays_id: "", civilites_id: "", dateNaissance: "", email: "", telephone: "" };

function validate(data) {
    const e = {};
    if (!data.nom?.trim())      e.nom      = "Le nom est obligatoire.";
    if (!data.prenoms?.trim())  e.prenoms  = "Les prénoms sont obligatoires.";
    if (!data.pays_id)          e.pays_id  = "Le pays est obligatoire.";
    if (!data.civilites_id)     e.civilites_id = "La civilité est obligatoire.";
    return e;
}

function EtudiantsPage() {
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
        ServiceEtudiants.getAll()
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
            await ServiceEtudiants.create(formData);
            setSuccess("Étudiant ajouté avec succès !");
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
            await ServiceEtudiants.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) return;
        try {
            await ServiceEtudiants.remove(id);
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
                <h1 className="val-page-title">Étudiants</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter un Étudiant"}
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
                    titre="Ajouter un Étudiant"
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Étudiants"
                searchPlaceholder="Rechercher un étudiant..."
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
                titre="Modifier l'Étudiant"
            />
        </div>
    );
}

export default EtudiantsPage;