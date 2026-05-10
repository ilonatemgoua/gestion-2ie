import axios from "axios";

const API_BASE = "http://localhost:8000/api";

export function createService(ressource) {
    const url = `${API_BASE}/${ressource}`;
    return {
        getAll:  ()        => axios.get(url),
        getById: (id)      => axios.get(`${url}/${id}`),
        create:  (data)    => axios.post(url, data),
        update:  (id,data) => axios.put(`${url}/${id}`, data),
        remove:  (id)      => axios.delete(`${url}/${id}`),
    };
}

export const ServiceFilieres    = createService("filieres");
export const ServiceSpecialites = createService("specialites");
export const ServiceNiveaux     = createService("niveaux");
export const ServiceCycles      = createService("cycles");
export const ServiceParcours    = createService("parcours");
export const ServiceEtudiants   = createService("etudiants");
