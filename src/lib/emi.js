// EMI = P·r·(1+r)^n / ((1+r)^n − 1), where r is the monthly rate and n the months.
// At a 0% rate the formula divides by zero, so fall back to P / n.
export function computeEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const total = emi * months;
  return { emi, total, interest: total - principal };
}
