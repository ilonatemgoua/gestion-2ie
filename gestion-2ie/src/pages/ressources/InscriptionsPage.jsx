import { useState, useEffect } from "react";
import GenericTable from "../../components/GenericTable";
import GenericTr from "../../components/GenericTr";
import GenericAjout from "../../components/GenericAjout";
import GenericEditModal from "../../components/GenericEditModal";
import { createService } from "../../Service/ServiceGeneric";
import "../../styles/val-styles.css";

const ServiceInscriptions = createService("inscriptions");

const COLUMNS = [
    { key: "nom",              label: "Nom"             },
    { key: "prenoms",          label: "Prénoms"         },
    { key: "parcours",         label: "Parcours"        },
    { key: "annee_academique", label: "Année Académique"},
    { key: "decision",         label: "Décision"        },
    { key: "dateInscription",  label: "Date Inscription"},
];

const FIELDS = [
    { name: "etudiants_id", label: "ID Étudiant *", type: "number", placeholder: "ID de l'étudiant" },
    { name: "parcours_id", label: "ID Parcours *", type: "number", placeholder: "ID du parcours" },
    { name: "annee_academique_id", label: "ID Année Académique *", type: "number", placeholder: "ID de l'année académique" },
    { name: "decisions_id", label: "ID Décision *", type: "number", placeholder: "ID de la décision" },
    { name: "dateInscription", label: "Date Inscription *", type: "date" },
];

const DEFAULT_FORM = { etudiants_id: "", parcours_id: "", annee_academique_id: "", decisions_id: "", dateInscription: "" };

function validate(data) {
    const e = {};
    if (!data.etudiants_id)         e.etudiants_id         = "Étudiant obligatoire.";
    if (!data.parcours_id)          e.parcours_id          = "Parcours obligatoire.";
    if (!data.annee_academique_id)  e.annee_academique_id  = "Année académique obligatoire.";
    if (!data.decisions_id)         e.decisions_id         = "Décision obligatoire.";
    if (!data.dateInscription)      e.dateInscription      = "Date d'inscription obligatoire.";
    return e;
}

function InscriptionsPage() {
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
        ServiceInscriptions.getAll()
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
            await ServiceInscriptions.create(formData);
            setSuccess("Inscription ajoutée avec succès !");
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
            await ServiceInscriptions.update(editItem.id, editForm);
            setEditSuccess("Mis à jour avec succès !");
            load();
            setTimeout(() => { setEditItem(null); setEditSuccess(""); }, 1200);
        } catch (err) {
            if (err.response?.data?.errors) setEditErrors(err.response.data.errors);
            else setEditErrors({ _: "Erreur lors de la mise à jour." });
        } finally { setEditSub(false); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette inscription ?")) return;
        try {
            await ServiceInscriptions.remove(id);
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
                <h1 className="val-page-title">Inscriptions</h1>
                <button className="val-btn-add" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Annuler" : "+ Ajouter une Inscription"}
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
                    titre="Ajouter une Inscription"
                />
            )}

            <GenericTable
                items={items}
                columns={COLUMNS}
                TrComponent={GenericTr}
                onEdit={openEdit}
                onDelete={handleDelete}
                titre="Liste des Inscriptions"
                searchPlaceholder="Rechercher une inscription..."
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
                titre="Modifier l'Inscription"
            />
        </div>
    );
}

export default InscriptionsPage;