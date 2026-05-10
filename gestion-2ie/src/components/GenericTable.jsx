import { useState } from "react";

function GenericTable({ items, columns, TrComponent, onEdit, onDelete, titre, searchPlaceholder = "Rechercher..." }) {
  const [q, setQ] = useState("");

  const filteredItems = items.filter(item =>
    Object.values(item).some(val =>
      val?.toString().toLowerCase().includes(q.toLowerCase())
    )
  );

  return (
    <div className="val-table-card">
      <div className="val-table-header">
        <span>{titre}</span>
        <span className="val-table-count">{filteredItems.length} élément(s)</span>
      </div>
      <div className="val-search-bar">
        <span className="val-search-icon">🔍</span>
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>
      <div className="val-table-responsive">
        <table className="val-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="val-empty-state">
                  <div>📭</div>
                  Aucun élément trouvé.
                </td>
              </tr>
            ) : (
              filteredItems.map(item => (
                <TrComponent
                  key={item.id}
                  item={item}
                  columns={columns}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GenericTable;