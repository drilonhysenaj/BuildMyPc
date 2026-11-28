const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5126";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Gabim ${response.status}`;
    try {
      const data = await response.json();
      if (data?.message) message = data.message;
      else if (data?.errors) message = Object.values(data.errors).flat().join(" ");
    } catch {
      // përgjigje pa trup, p.sh. 401
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}
// Token-i: nëse përdoruesi është i kyçur, client.js e shton vetë Authorization: Bearer ... në çdo kërkesë. 
// Kjo zëvendëson butonin Authorize të Swagger-it.