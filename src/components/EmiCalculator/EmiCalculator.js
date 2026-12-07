import { useMemo, useState } from "react";
import { html } from "../../lib/html.js";
import Field from "./Field.js";
import ResultPanel from "./ResultPanel.js";
import { computeEmi } from "../../lib/emi.js";
import { validate } from "../../lib/validate.js";

export default function EmiCalculator({
  defaultAmount = "1000000",
  defaultRate = "9.5",
  defaultTenure = "5",
}) {
  const initial = { amount: defaultAmount, rate: defaultRate, tenure: defaultTenure, unit: "years" };

  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState({});
  const [result, setResult] = useState(null);

  const errors = useMemo(() => validate(form), [form]);
  const err = (key) => (touched[key] ? errors[key] : undefined);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setResult(null);
  };
  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched({ amount: true, rate: true, tenure: true });
    if (Object.keys(errors).length > 0) {
      setResult(null);
      return;
    }
    const principal = Number(form.amount);
    const months = form.unit === "years" ? Number(form.tenure) * 12 : Number(form.tenure);
    setResult({ ...computeEmi(principal, Number(form.rate), months), principal });
  };

  const onReset = () => {
    setForm(initial);
    setTouched({});
    setResult(null);
  };

  const unitSelect = html`
    <select aria-label="Tenure unit" className="form-select flex-grow-0 w-auto"
      value=${form.unit} onChange=${set("unit")}>
      <option value="years">years</option>
      <option value="months">months</option>
    </select>
  `;

  return html`
    <section className="emi container py-4">
      <h2 className="h4 mb-4">Loan EMI calculator</h2>

      <form onSubmit=${onSubmit} onReset=${onReset} noValidate>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-header fw-semibold">Loan details</div>
              <div className="card-body">
            <${Field} id="emi-amount" label="Loan amount" value=${form.amount}
              onChange=${set("amount")} onBlur=${blur("amount")} error=${err("amount")}
              suffix=${html`<span className="input-group-text">₹</span>`} />
            <${Field} id="emi-rate" label="Interest rate (per year)" value=${form.rate}
              onChange=${set("rate")} onBlur=${blur("rate")} error=${err("rate")}
              suffix=${html`<span className="input-group-text">%</span>`} />
            <${Field} id="emi-tenure" label="Tenure" value=${form.tenure}
              onChange=${set("tenure")} onBlur=${blur("tenure")} error=${err("tenure")}
              suffix=${unitSelect} />

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary px-4">Calculate EMI</button>
              <button type="reset" className="btn btn-outline-secondary">Reset</button>
            </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <${ResultPanel} result=${result} />
          </div>
        </div>
      </form>
    </section>
  `;
}