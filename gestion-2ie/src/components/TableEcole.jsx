
import TrEcole from "./TrEcole";

function TableEcole ({ecoles}) {
    const lignes=[];

    ecoles.forEach((ecole) => {
    lignes.push(<TrEcole key={ecole.id} ecole={ecole}/>);
  });
    return(
        <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white fw-semibold fs-6">
                 Liste des clients
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered align-middle mb-0">
                    <thead className="table-dark text-center">
                    <tr>
                        <th>N°</th>
                        <th>Code</th>
                        <th>Libelle</th>
                        <th>Email</th>
                        <th>Adresse</th>
                        <th>Contact</th>
                    </tr>
                    </thead>
                    <tbody>
                    {lignes}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default TableEcole;