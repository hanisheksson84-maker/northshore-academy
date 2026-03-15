import { authApi } from "../api/authApi.js";
import { setUser, getUser, logout } from "../auth.js";

export async function loginPage() {
  const current = getUser();

  if (current) {
    return `
      <h2>Du är inloggad</h2>
      <p><strong>${current.email}</strong></p>
      <button class="btn" id="logout-btn">Logga ut</button>
      <a class="btn secondary" href="#/courses">Till kurser</a>
    `;
  }

  return `
    <h2>Logga in / Skapa konto</h2>

    <div class="row" style="align-items:flex-start; gap:24px;">
      <form class="form" id="login-form">
        <h3>Logga in</h3>
        <input name="email" type="email" placeholder="E-post" required />
        <input name="password" type="password" placeholder="Lösenord" required />
        <button class="btn" type="submit">Logga in</button>
        <p id="login-msg"></p>
      </form>

      <form class="form" id="register-form">
        <h3>Skapa konto</h3>
        <input name="email" type="email" placeholder="E-post" required />
        <input name="password" type="password" placeholder="Lösenord" required />
        <button class="btn secondary" type="submit">Registrera</button>
        <p id="register-msg"></p>
      </form>
    </div>
  `;
}

export function setupLoginPage() {
  const loginForm = document.querySelector("#login-form");
  const regForm = document.querySelector("#register-form");
  const logoutBtn = document.querySelector("#logout-btn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      logout();
      location.hash = "#/courses";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = document.querySelector("#login-msg");
      msg.textContent = "";

      const data = Object.fromEntries(new FormData(loginForm).entries());

      try {
        const user = await authApi.login(data);
        setUser(user);
        location.hash = "#/courses";
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  }

  if (regForm) {
    regForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = document.querySelector("#register-msg");
      msg.textContent = "";

      const data = Object.fromEntries(new FormData(regForm).entries());

      try {
        const user = await authApi.register(data);
        setUser(user);
        location.hash = "#/courses";
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  }
}