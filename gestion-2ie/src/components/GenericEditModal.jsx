function GenericEditModal({ isOpen, onClose, fields, formData, handleChange, errors, onSubmit, submitting, success, titre = "Modifier", options = {} }) {
  if (!isOpen) return null;

  return (
    <div className="val-modal-overlay" onClick={onClose}>
      <div className="val-modal" onClick={e => e.stopPropagation()}>
        <div className="val-modal-header">
          <h4 className="val-modal-title">{titre}</h4>
          <button className="val-modal-close" onClick={onClose}>×</button>
        </div>
        {success && <div className="val-alert-success">{success}</div>}
        <div className="val-form-grid">
          {fields.map(field => (
            <div key={field.name} className="val-field">
              <label className="val-label">{field.label}</label>
              {field.type === "select" ? (
                <select
                  className="val-select"
                  value={formData[field.name]}
                  onChange={handleChange(field.name)}
                >
                  {(options[field.name] || field.options || []).map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  className="val-textarea"
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange(field.name)}
                />
              ) : (
                <input
                  className="val-input"
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange(field.name)}
                />
              )}
              {errors[field.name] && <small className="val-error-msg">{errors[field.name]}</small>}
            </div>
          ))}
        </div>
        <div className="val-form-actions">
          <button className="val-btn-submit" onClick={onSubmit} disabled={submitting}>
            {submitting ? "En cours..." : "Enregistrer"}
          </button>
          <button className="val-btn-add cancel" onClick={onClose}>Annuler</button>
        </div>
      </div>
    </div>
  );
}

export default GenericEditModal;