export function summarizeRsvps(rows: { asiste: boolean; personas: number }[]) {
  return {
    guests: rows.reduce((sum, row) => sum + (row.asiste ? row.personas : 0), 0),
    responses: rows.length,
    declined: rows.filter((row) => !row.asiste).length,
  };
}