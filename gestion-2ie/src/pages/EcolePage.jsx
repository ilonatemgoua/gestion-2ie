import AjoutEcole from "../components/AjoutEcole";
import { getEcole } from "../Service/ServiceEcole";
import TableEcole from "../components/TableEcole";
import { useState,useEffect } from "react";
import Search from "../components/Search";

function EcolePage() {
    const [search, setSearch] = useState("");
    const handleChange = (e) => {setSearch(e.target.value)};
    const [ecoles,       setEcoles]       = useState([]);
 // useEffect DANS le composant
    useEffect(() => {
        getEcole()
            .then(response => {
                setEcoles(response.data);
                setLoading(false);
            })
            .catch(err => {
                setErreur("Erreur lors du chargement des étudiants.");
                setLoading(false);
            });
    }, []);
    const [loading,         setLoading]         = useState(true);
    const [erreur,          setErreur]          = useState(null);
  if (loading) return <p>Chargement...</p>;
    if (erreur)  return <p className="text-danger">{erreur}</p>;
    let chaine = search.toUpperCase();
    let listeecole=ecoles.filter(ecole => 
    ecole.libelle.includes(chaine) || ecole.code.includes(chaine)|| ecole.telephone.includes(chaine) || ecole.email.includes(chaine) 
);
    return(
        <div>
            <AjoutEcole/>
            <Search 
                search = {search}
                handleChange = {handleChange}/>
            <TableEcole
            ecoles={listeecole}/>
        </div>
    )
}
export default EcolePage;