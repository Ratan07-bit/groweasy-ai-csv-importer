import { Request, Response } from "express";
import { validateCsvData } from "../services/validation.service";
import { extractCRMData } from "../services/ai.service";
import { chunkArray } from "../utils/chunk";

export const uploadCsv = async (req: Request, res: Response) => {
  console.log("Received CSV:");
  console.log(req.body);

  const { validRows, skippedRows, skippedCount } =
    validateCsvData(req.body);

  console.log("Valid Rows:");
  console.log(validRows);

  console.log("Skipped Rows:");
  console.log(skippedRows);

  // Split into batches
  const batches = chunkArray(validRows, 20);

  let aiRecords: any[] = [];

  for (const batch of batches) {
    console.log(`Processing batch of ${batch.length} rows`);

    const aiResponse = await extractCRMData(batch);

    const parsed = JSON.parse(aiResponse!);

    aiRecords.push(...parsed);
  }

  console.log("Merged AI Records:");
  console.log(aiRecords);

  res.json({
  success: true,
  message: "CSV validated successfully",

  totalRows: req.body.length,

  importedRows: aiRecords.length,

  skippedRows: skippedCount,

  skippedData: skippedRows,

  data: aiRecords,
});
};