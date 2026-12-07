import { html } from "../../lib/html.js";

export default function Field({ id, label, value, onChange, onBlur, error, suffix }) {
  const errId = `${id}-err`;
  return html`
    <div className="mb-3">
      <label htmlFor=${id} className="form-label">${label}</label>
      <div className="input-group has-validation">
        <input
          id=${id}
          inputMode="decimal"
          className=${"form-control" + error ? " is-invalid" : ""}
          value=${value}
          onChange=${onChange}
          onBlur=${onBlur}
          aria-invalid=${!!error}
          aria-describedby=${error ? errId : undefined}
        />
        ${suffix}
        ${error && html`<div className="invalid-feedback" id=${errId}>${error}</div>`}
        </div>
    </div>
  `;
}
