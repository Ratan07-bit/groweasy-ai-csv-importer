"use client";

interface CRMPreviewProps {
  data: any[];
}

export default function CRMPreview({ data }: CRMPreviewProps) {
  if (!data.length) return null;

  const headers = Object.keys(data[0]);

  return (
    <div className="mt-10">
      <h2 className="mb-4 text-2xl font-bold">
        AI Parsed CRM Records
      </h2>

      <div className="overflow-auto rounded-lg border">
        <table className="min-w-full border-collapse">
          <thead className="bg-green-100">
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
            {data.map((row, index) => (
              <tr key={index}>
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