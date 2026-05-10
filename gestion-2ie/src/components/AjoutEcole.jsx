import Inputs from "./Formulaire/Inputs";
import { useState } from "react";
import { createEcole } from "../Service/ServiceEcole";

function AjoutEcole() {
  const [formData, setFormData] = useState({
    libelle: "",
    code: "",
    adresse: "",
    telephone:"",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    setErrors({ ...errors, [field]: "" });
  };

  const handleSubmit = async () => { 
    const newErrors = {};

    if (!formData.libelle.trim()) newErrors.libelle = "Le nom est obligatoire.";
    if (!formData.code.trim()) newErrors.code = "Les prénoms sont obligatoires.";
    if (!formData.adresse.trim()) newErrors.adresse = "L'adresse est obligatoire.";
    if (!formData.telephone.trim()) newErrors.telephone = "Le contact est obligatoire.";
    if (!formData.email.trim()) {
      newErrors.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Adresse email invalide.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      await createEcole(formData);
      setSuccessMessage("Ecole ajouté avec succès !");
      setFormData({ libelle: "", code: "", adresse: "", telephone: "", email: "" });
      setErrors({});
    } 
    catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        setSuccessMessage("");
        alert("Une erreur est survenue. Vérifie ta connexion ou le serveur.");
      }
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-2 mb-3">

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      <div className="row mb-3">
        <div className="col-6 col-md-3">
          <label className="form-label">libelle</label>
          <Inputs
            type="text"
            placeholder="Libelle"
            value={formData.libelle}
            onChange={handleChange("libelle")}
          />
          {errors.libelle && <small className="text-danger">{errors.libelle}</small>}
        </div>

        <div className="col-6 col-md-3">
          <label className="form-label">code</label>
          <Inputs
            type="text"
            placeholder="Code"
            value={formData.code}
            onChange={handleChange("code")}
          />
          {errors.code && (
            <small className="text-danger">{errors.code}</small>
          )}
        </div>
        <div className="col-6 col-md-3">
          <label className="form-label">adresse</label>
          <Inputs
            type="text"
            placeholder="Adresse"
            value={formData.adresse}
            onChange={handleChange("adresse")}
          />
          {errors.adresse && (
            <small className="text-danger">{errors.adresse}</small>
          )}
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-6 col-md-5">
          <label className="form-label">Contacts</label>
          <Inputs
            type="text"
            placeholder="+226 XXXXXXXX"
            value={formData.telephone}
            onChange={handleChange("telephone")}
          />
          {errors.telephone && (
            <small className="text-danger">{errors.telephone}</small>
          )}
        </div>

        <div className="col-6 col-md-5">
          <label className="form-label">Email</label>
          <Inputs
            type="email"
            placeholder="nom@example.com"
            value={formData.email}
            onChange={handleChange("email")}
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}
        </div>
      </div>

      <button
        type="button"
        className="btn btn-outline-success"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Envoi en cours..." : "Ajouter une Ecole"}
      </button>

    </div>
  );
}

export default AjoutEcole;