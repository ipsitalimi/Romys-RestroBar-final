const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatINR(value) {
  return `₹${inr.format(Math.round(Number(value) || 0))}`;
}