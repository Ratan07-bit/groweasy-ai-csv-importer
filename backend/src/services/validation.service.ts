export interface ValidationResult {
  validRows: Record<string, string>[];
  skippedRows: Record<string, string>[];
  skippedCount: number;
}

export function validateCsvData(
  rows: Record<string, string>[]
): ValidationResult {
  const validRows: Record<string, string>[] = [];
  const skippedRows: Record<string, string>[] = [];

  rows.forEach((row) => {
    const cleanedRow: Record<string, string> = {};

    Object.keys(row).forEach((key) => {
      cleanedRow[key] = row[key]?.toString().trim() || "";
    });

    const isEmpty = Object.values(cleanedRow).every(
      (value) => value === ""
    );

    if (isEmpty) {
      skippedRows.push(cleanedRow);
      return;
    }

    // Intelligent email detection
    const email = Object.entries(cleanedRow).find(([key]) => {
      const k = key.toLowerCase();

      return (
        k.includes("email") ||
        k.includes("mail")
      );
    })?.[1];

    // Intelligent phone detection
    const phone = Object.entries(cleanedRow).find(([key]) => {
      const k = key.toLowerCase();

      return (
        k.includes("phone") ||
        k.includes("mobile") ||
        k.includes("cell") ||
        k.includes("telephone") ||
        k.includes("contact")
      );
    })?.[1];

    if (!email && !phone) {
      skippedRows.push(cleanedRow);
      return;
    }

    validRows.push(cleanedRow);
  });

  return {
    validRows,
    skippedRows,
    skippedCount: skippedRows.length,
  };
}