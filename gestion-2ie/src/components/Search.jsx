import Inputs from "./Formulaire/Inputs";

function Search ({search,handleChange}) {
    return(
        <div className="card shadow-sm mb-4 border-0">
            <div className="card-header bg-dark text-white fw-semibold fs-6">
                 Recherche & Filtres
            </div>
            <div className="card-body bg-light">

                {/* Champ de recherche */}
                <label className="form-label fw-semibold text-secondary small text-uppercase">
                    Rechercher
                </label>
                <Inputs
                    type="text"
                    placeholder="Rechercher..."
                    value={search}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
}
export default Search;