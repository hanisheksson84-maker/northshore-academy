import { getRoute, onRouteChange } from "./router.js";
import { getUser, logout } from "./auth.js";

import { coursesPage } from "./pages/coursesPage.js";
import { courseDetailsPage } from "./pages/courseDetailsPage.js";
import { loginPage, setupLoginPage } from "./pages/loginPage.js";
import { bookingPage, setupBookingPage } from "./pages/bookingPage.js";
import { adminPage, setupAdminPage } from "./pages/adminPage.ts";

import { coursesApi } from "./api/coursesApi.js";

const app = document.querySelector("#app");
const headerNav = document.querySelector(".nav");

function showLoader(text = "Laddar...") {
  if (!app) return;

  app.innerHTML = `
    <div class="loader-wrap">
      <div class="spinner" aria-hidden="true"></div>
      <p>${text}</p>
    </div>
  `;
}

function updateAuthUI() {
  if (!headerNav) return;

  const user = getUser();

  if (user) {
    headerNav.innerHTML = `
      <a href="#/courses">Kurser</a>
      <a href="#/popular">Populärt</a>
      <a href="#/admin">Admin</a>
      <button id="logout-btn" class="btn danger" type="button">Logga ut</button>
    `;

    const logoutBtn = document.querySelector("#logout-btn");

    logoutBtn?.addEventListener("click", () => {
      logout();
      updateAuthUI();
    });

  } else {
    headerNav.innerHTML = `
      <a href="#/courses">Kurser</a>
      <a href="#/popular">Populärt</a>
      <a href="#/login">Logga in</a>
    `;
  }
}

async function popularPage() {
  const courses = await coursesApi.getAll();
  const popular = courses.filter((c) => c.popular);

  return `
    <h2>Populära kurser</h2>

    <div class="grid">
      ${popular.map((c) => `
        <article class="card">

          <img class="card__img"
            src="${c.image || "/img/js.jpg"}"
            alt="${c.title}"
            onerror="this.src='/img/js.jpg'"
          >

          <div class="card__body">

            <span class="badge">${c.courseNumber}</span>

            <h3 style="margin:0">${c.title}</h3>

            <small>
              ${c.days} dagar • Start: ${c.startDate}
            </small>

            <div class="row">
              <a class="btn secondary" href="#/course/${c.id}">
                Visa detaljer
              </a>

              <a class="btn" href="#/book/${c.id}">
                Boka
              </a>
            </div>

          </div>
        </article>
      `).join("")}
    </div>
  `;
}

/* Förbättrad error-hantering */
function showError(err) {
  console.error(err);
  if (!app) return;

  const isApiError =
    err?.message?.includes("fetch") ||
    err?.message?.includes("Network") ||
    err?.message?.includes("Failed");

  if (isApiError) {
    app.innerHTML = `
      <div class="error-card">
        <h2>⚠️ API inte startat</h2>
        <p>Starta backend-servern för att ladda kurser.</p>

        <div class="error-steps">
          <code>npm run dev:api</code>
        </div>

        <p class="muted">
          API körs normalt på http://localhost:3000
        </p>
      </div>
    `;
  } else {
    app.innerHTML = `
      <div class="error-card">
        <h2>Något gick fel</h2>
        <p>Se konsolen för mer information.</p>
      </div>
    `;
  }
}

async function render() {
  try {
    if (!app) return;

    updateAuthUI();

    const { name, param } = getRoute();

    /* Loader per route */
    if (name === "admin") showLoader("Laddar admin...");
    else showLoader();

    if (name === "courses") {
      app.innerHTML = await coursesPage();
      return;
    }

    if (name === "popular") {
      app.innerHTML = await popularPage();
      return;
    }

    if (name === "course") {
      app.innerHTML = await courseDetailsPage(param);
      return;
    }

    if (name === "login") {
      app.innerHTML = await loginPage();
      setupLoginPage();
      return;
    }

    if (name === "book") {
      app.innerHTML = await bookingPage(param);
      setupBookingPage(param);
      return;
    }

    if (name === "admin") {
      const user = getUser();

      if (!user) {
        location.hash = "#/login";
        return;
      }

      app.innerHTML = await adminPage();
      setupAdminPage();
      return;
    }

    /* default route */
    location.hash = "#/courses";

  } catch (err) {
    showError(err);
  }
}

onRouteChange(render);
render();