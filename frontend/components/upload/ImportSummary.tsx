interface Props {
  totalRows: number;
  importedRows: number;
  skippedRows: number;
}

export default function ImportSummary({
  totalRows,
  importedRows,
  skippedRows,
}: Props) {
  return (
    <div className="grid grid-cols-3 gap-4 mt-6">
      <div className="rounded-xl border bg-white p-5 shadow-sm text-center">
        <h3 className="text-2xl font-bold text-blue-600">
          {totalRows}
        </h3>
        <p className="text-gray-500">Total Rows</p>
      </div>

      <div className="rounded-xl border bg-green-50 p-5 shadow-sm text-center">
        <h3 className="text-2xl font-bold text-green-600">
          {importedRows}
        </h3>
        <p className="text-gray-500">Imported</p>
      </div>

      <div className="rounded-xl border bg-red-50 p-5 shadow-sm text-center">
        <h3 className="text-2xl font-bold text-red-600">
          {skippedRows}
        </h3>
        <p className="text-gray-500">Skipped</p>
      </div>
    </div>
  );
}