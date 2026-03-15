import { requireAuth, getUser } from "../auth.js";
import { coursesApi } from "../api/coursesApi.js";
import { bookingsApi } from "../api/bookingsApi.js";

export async function bookingPage(courseId) {
  const user = requireAuth();
  if (!user) return `<p>Skickar till login...</p>`;

  const course = await coursesApi.getById(courseId);

  return `
    <h2>Boka: ${course.title}</h2>
    <p><strong>${course.courseNumber}</strong> • ${course.days} dagar • Start ${course.startDate}</p>

    <form class="form" id="booking-form">
      <label>Kundnamn</label>
      <input name="customerName" required />

      <label>Faktureringsadress</label>
      <textarea name="billingAddress" rows="3" required></textarea>

      <label>E-postadress</label>
      <input name="email" type="email" value="${user.email}" required />

      <label>Mobilnummer</label>
      <input name="mobile" required />

      <button class="btn" type="submit">Bekräfta bokning</button>
      <p id="msg" style="margin:0;"></p>
    </form>
  `;
}

export function setupBookingPage(courseId) {
  const form = document.querySelector("#booking-form");
  const msg = document.querySelector("#msg");
  const user = getUser();

  if (!form || !msg || !user) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await bookingsApi.create({
        courseId: Number(courseId),
        userId: Number(user.id),
        ...data,
        createdAt: new Date().toISOString()
      });

      alert("Bokning sparad!");
      location.hash = "#/courses";
    } catch (err) {
      msg.textContent = String(err?.message || err);
    }
  });
}