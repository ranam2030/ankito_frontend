// Money is stored in PAISA on the server (1 BDT = 100 paisa).
// All formatting goes through these helpers.

export function paisaToBdt(paisa: number): number {
  return paisa / 100;
}

export function formatBDT(paisa: number): string {
  const bdt = paisa / 100;
  // Use en-IN grouping (1,00,000 style) — the design uses this.
  return "৳ " + bdt.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  });
}

export function formatBDTwithDecimals(paisa: number): string {
  const bdt = paisa / 100;
  return "৳ " + bdt.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
