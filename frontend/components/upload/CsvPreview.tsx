"use client";

interface CsvPreviewProps {
  data: Record<string, string>[];
}

export default function CsvPreview({ data }: CsvPreviewProps) {
  const headers = Object.keys(data[0]);

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-between">
  <h2 className="text-xl font-bold">
    CSV Preview
  </h2>

  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
    {data.length} Records
  </span>
</div>

      <div className="max-h-96 overflow-auto rounded-xl border shadow-sm">
        <table className="min-w-full border-collapse">
          <thead className="sticky top-0 bg-slate-100 z-10">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="border px-4 py-2 text-left"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.slice(0, 5).map((row, index) => (
              <tr
  key={index}
  className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
>
                {headers.map((header) => (
                  <td
                    key={header}
                    className="border px-4 py-2"
                  >
                    {row[header]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}