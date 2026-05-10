function GenericTr({ item, columns, onEdit, onDelete }) {
  return (
    <tr>
      {columns.map(col => (
        <td key={col.key}>{item[col.key]}</td>
      ))}
      <td>
        <div className="val-action-btns">
          <button className="val-btn-edit" onClick={() => onEdit(item)}>
            ✏️ Modifier
          </button>
          <button className="val-btn-delete" onClick={() => onDelete(item.id)}>
            🗑️ Supprimer
          </button>
        </div>
      </td>
    </tr>
  );
}

export default GenericTr;