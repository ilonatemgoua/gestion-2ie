function GenericAjout({ fields, formData, handleChange, errors, onSubmit, submitting, success, titre = "Ajouter un élément", options = {} }) {
  return (
    <div className="val-form-card">
      <h3 className="val-form-title">{titre}</h3>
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
          {submitting ? "En cours..." : "Ajouter"}
        </button>
      </div>
    </div>
  );
}

export default GenericAjout;