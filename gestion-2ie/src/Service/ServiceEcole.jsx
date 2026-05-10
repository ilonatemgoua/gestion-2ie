import axios from "axios";

// URL de base de ton backend
const API_URL = "http://localhost:8000/api/ecoles";

// Récupérer tous les étudiants
export const getEcole = () => {
    return axios.get(API_URL);
};

// Ajouter un étudiant
export const createEcole = (etudiant) => {
    return axios.post(API_URL, etudiant);
};

// Modifier un étudiant
export const updateEcole = (id, etudiant) => {
    return axios.put(`${API_URL}/${id}`, etudiant);
};

// Supprimer un étudiant
export const deleteEcole = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};