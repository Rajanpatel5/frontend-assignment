const API_URL = "http://localhost:3000";

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

export async function getReports() {
  const res = await fetch(`${API_URL}/report`, {
    credentials: "include",
  });

  return res.json();
}

export async function getConfigs() {
  const res = await fetch(`${API_URL}/config/smtp`, {
    credentials: "include",
  });

  return res.json();
}