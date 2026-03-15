import { request } from "./client.js";

export const authApi = {
  async register({ email, password }) {
    const existing = await request(`/users?email=${encodeURIComponent(email)}`);
    if (existing.length > 0) throw new Error("E-post finns redan");

    return request("/users", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
  },

  async login({ email, password }) {
    const users = await request(
      `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );
    if (users.length === 0) throw new Error("Fel e-post eller lösenord");
    return users[0];
  }
};
export function logout() {
  localStorage.removeItem("user");
  location.hash = "#/login";
}
