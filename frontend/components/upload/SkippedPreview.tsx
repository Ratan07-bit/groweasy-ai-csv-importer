interface Props {
  data: any[];
}

export default function SkippedPreview({ data }: Props) {
  if (data.length === 0) return null;

  const headers = Object.keys(data[0]);

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold mb-4 text-red-600">
        Skipped Records
      </h2>

      <div className="overflow-auto border rounded-lg">
        <table className="min-w-full">
          <thead className="bg-red-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="border p-3 text-left"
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
                    className="border p-3"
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