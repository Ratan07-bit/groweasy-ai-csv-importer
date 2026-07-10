const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function uploadCsv(data: Record<string, string>[]) {
  const response = await fetch(`${API_BASE_URL}/api/upload`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to upload CSV");
  }

  return response.json();
}