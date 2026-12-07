import { html } from "../../lib/html.js";
import { money } from "../../lib/format.js";

export default function ResultPanel({ result }) {
  if (!result) {
    return html`
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex align-items-center justify-content-center text-body-secondary text-center">
          Enter the loan details and press Calculate EMI.
        </div>
      </div>
    `;
  }

  const pct = Math.round((result.principal / result.total) * 100);

  return html`
    <div className="card h-100 shadow-sm" aria-live="polite">
      <div className="card-header fw-semibold">Result</div>
      <div className="card-body">
        <p className="text-body-secondary mb-0">Monthly EMI</p>
        <p className="emi-big text-success mb-3">${money(result.emi)}</p>

        <div className="emi-bar mb-3" role="img"
          aria-label=${`Principal ${pct}%, interest ${100 - pct}%`}>
          <span style=${{ width: `${pct}%` }}></span>
        </div>

        <dl className="mb-0">
          <div className="d-flex justify-content-between"><dt className="fw-normal text-body-secondary">Principal</dt><dd className="fw-semibold mb-2">${money(result.principal)}</dd></div>
          <div className="d-flex justify-content-between"><dt className="fw-normal text-body-secondary">Total interest</dt><dd className="fw-semibold mb-2">${money(result.interest)}</dd></div>
          <div className="d-flex justify-content-between"><dt className="fw-normal text-body-secondary">Total payable</dt><dd className="fw-semibold mb-0">${money(result.total)}</dd></div>
        </dl>
      </div>
    </div>
  `;
}