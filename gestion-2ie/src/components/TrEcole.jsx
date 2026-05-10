function TrEcole({ecole}) {
  return(
        <tr key={ecole.id}>
            <td>{ecole.id}</td>
            <td>{ecole.code}</td>
            <td>{ecole.libelle}</td>
            <td>{ecole.email}</td>
            <td>{ecole.adresse}</td>
            <td>{ecole.telephone}</td>
        </tr>
  )
}

export default TrEcole;