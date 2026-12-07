export const LIMITS = {
  amount: { min: 1000, max: 100000000, label: "Loan amount" },
  rate: { min: 0, max: 40, label: "Interest rate" },
  tenure: { min: 1, label: "Tenure", maxYears: 40, maxMonths: 480 },
};

const fmt = (n) => n.toLocaleString("en-IN");

// Returns an object like { amount: "message" }. Empty object means valid.
export function validate({ amount, rate, tenure, unit }) {
  const errors = {};

  const check = (key, raw, min, max, label, integer = false) => {
    if (String(raw).trim() === "") return (errors[key] = `${label} is required.`);
    const n = Number(raw);
    if (!Number.isFinite(n)) return (errors[key] = `${label} must be a number.`);
    if (n < min) return (errors[key] = `${label} must be at least ${fmt(min)}.`);
    if (n > max) return (errors[key] = `${label} can't exceed ${fmt(max)}.`);
    if (integer && !Number.isInteger(n))
      return (errors[key] = `${label} must be a whole number.`);
  };

  check("amount", amount, LIMITS.amount.min, LIMITS.amount.max, LIMITS.amount.label);
  check("rate", rate, LIMITS.rate.min, LIMITS.rate.max, LIMITS.rate.label);
  check(
    "tenure",
    tenure,
    LIMITS.tenure.min,
    unit === "years" ? LIMITS.tenure.maxYears : LIMITS.tenure.maxMonths,
    LIMITS.tenure.label,
    true
  );

  return errors;
}
