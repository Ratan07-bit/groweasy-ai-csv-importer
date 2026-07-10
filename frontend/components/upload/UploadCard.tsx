"use client";
import { uploadCsv } from "@/services/api";
import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import FileDropzone from "./FileDropzone";
import Papa from "papaparse";
import CsvPreview from "./CsvPreview";
import CRMPreview from "./CRMPreview";
import ImportSummary from "./ImportSummary";
import SkippedPreview from "./SkippedPreview";
import LoadingSpinner from "./LoadingSpinner";

export default function UploadCard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<Record<string, string>[]>([]);
  const [crmData, setCrmData] = useState<any[]>([]);
  const [skippedData, setSkippedData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
const handleImport = async () => {
  try {
    setLoading(true);
setError("");
setSuccess("");

    console.log("Sending to backend...");

    const response = await uploadCsv(previewData);

    console.log(response);

    setCrmData(response.data);

    setSkippedData(response.skippedData);

    setSummary({
      totalRows: response.totalRows,
      importedRows: response.importedRows,
      skippedRows: response.skippedRows,
    });
    setSuccess("CSV imported successfully!");

    setTimeout(() => {
  resultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 200);

  } catch (error) {
    console.error(error);

setError("Failed to process CSV. Please try again.");
  } finally {
    setLoading(false);
  }
};
const [summary, setSummary] = useState({
  totalRows: 0,
  importedRows: 0,
  skippedRows: 0,
});

  return (
    <Card className="w-full max-w-2xl shadow-xl border-0 rounded-2xl">
      <CardContent className="p-10">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-slate-900">
            GrowEasy AI CSV Importer
          </h1>

          <p className="text-slate-500">
            Upload any CSV and let AI intelligently extract CRM leads.
          </p>

          <div className="mt-8">
            <FileDropzone
  onFileSelect={(file) => {
    setSelectedFile(file);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        console.log(results.data);
        setPreviewData(results.data as Record<string, string>[]);
      },
    });
  }}
/>
          </div>

          {selectedFile && (
            <div className="mt-6 rounded-lg border bg-slate-50 p-4 text-left">
              <h3 className="font-semibold">Selected File</h3>

              <p className="mt-2">
                <strong>Name:</strong> {selectedFile.name}
              </p>

              <p>
                <strong>Size:</strong>{" "}
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>

              <p>
                <strong>Type:</strong> {selectedFile.type}
              </p>
            </div>
          )}
          {error && (
  <div className="mt-6 rounded-lg border border-red-300 bg-red-100 p-4 text-red-700">
    {error}
  </div>
)}
{success && (
  <div className="mt-6 rounded-lg border border-green-300 bg-green-100 p-4 text-green-700 font-medium">
    ✅ {success}
  </div>
)}
          
          {previewData.length > 0 && !loading && (
  <div className="mt-6">
    <CsvPreview data={previewData} />
  </div>
)}
{loading && (
  <div className="mt-8">
    <LoadingSpinner />
  </div>
)}

{crmData.length > 0 && (
  <>
    <ImportSummary
      totalRows={summary.totalRows}
      importedRows={summary.importedRows}
      skippedRows={summary.skippedRows}
    />

   <div ref={resultRef} className="mt-6">
  <CRMPreview data={crmData} />
</div>
    {skippedData.length > 0 && (
  <div className="mt-6">
    <SkippedPreview data={skippedData} />
  </div>
)}
  </>
)}
{previewData.length > 0 && (
  <div className="mt-6 flex justify-end">
    <button
  disabled={loading}
  onClick={handleImport}
  className={`rounded-lg px-6 py-3 font-semibold text-white transition ${
    loading
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700"
  }`}
>
  {loading ? "AI Processing..." : "Confirm Import"}
</button>
  </div>
)}
        </div>
      </CardContent>
    </Card>
  );
}