import { coursesApi } from "../api/coursesApi.js";
import { validateCourse, type NewCourse } from "../ts/courseValidator.js";

type Course = NewCourse & {
  id: number | string;
  type?: string[];
  image?: string;
  startDate?: string;
  popular?: boolean;
};

function courseItem(c: Course) {
  return `
    <article class="admin-course card">
      <div class="card__body">
        <div class="admin-course__top">
          <div>
            <span class="badge">${c.courseNumber}</span>
            <h3 class="admin-course__title">${c.title}</h3>
            <small>${c.days} dagar • ${c.price} SEK</small>
          </div>

          <button class="btn danger js-delete-course" data-id="${c.id}" type="button">
            Ta bort
          </button>
        </div>
      </div>
    </article>
  `;
}

export async function adminPage(): Promise<string> {
  const courses: Course[] = await coursesApi.getAll();

  return `
    <section class="admin-layout">

      <div class="admin-panel card">
        <div class="card__body">
          <h2 style="margin:0;">Admin</h2>
          <p class="muted" style="margin:6px 0 14px;">
            Skapa nya kurser och hantera befintliga. Kursnummer måste vara unikt.
          </p>

          <form class="form" id="admin-course-form">
            <label>Kurstitel</label>
            <input name="title" placeholder="t.ex. JavaScript Grund" required />

            <label>Kursnummer</label>
            <input name="courseNumber" placeholder="t.ex. JS101" required />

            <div class="admin-grid-2">
              <div>
                <label>Antal dagar</label>
                <input name="days" type="number" min="1" placeholder="t.ex. 5" required />
              </div>

              <div>
                <label>Kostnad (SEK)</label>
                <input name="price" type="number" min="1" placeholder="t.ex. 14995" required />
              </div>
            </div>

            <button class="btn" type="submit">Lägg till kurs</button>

            <p id="admin-msg" class="admin-msg" style="margin:0;"></p>
          </form>
        </div>
      </div>

      <div class="admin-list">
        <div class="admin-list__header">
          <h2 style="margin:0;">Kurser</h2>
          <p class="muted" style="margin:6px 0 0;">Totalt: ${courses.length}</p>
        </div>

        <div class="admin-courses">
          ${courses.map(courseItem).join("")}
        </div>
      </div>

    </section>
  `;
}

export function setupAdminPage(): void {
  const form = document.querySelector<HTMLFormElement>("#admin-course-form");
  const msg = document.querySelector<HTMLParagraphElement>("#admin-msg");

  if (!form || !msg) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";
    msg.classList.remove("error-text");

    const formData = new FormData(form);

    const course: NewCourse = {
      title: String(formData.get("title") || ""),
      courseNumber: String(formData.get("courseNumber") || ""),
      days: Number(formData.get("days")),
      price: Number(formData.get("price"))
    };

    const errors = validateCourse(course);
    if (errors.length > 0) {
      msg.textContent = errors.join(" • ");
      msg.classList.add("error-text");
      return;
    }

    try {
      // Stoppa dubletter via courseNumber
      const existing: Course[] = await coursesApi.getAll();
      const exists = existing.some(
        (c) => String(c.courseNumber).trim().toLowerCase() === course.courseNumber.trim().toLowerCase()
      );

      if (exists) {
        msg.textContent = "Kursnummer finns redan. Välj ett unikt kursnummer.";
        msg.classList.add("error-text");
        return;
      }

      await coursesApi.create({
        ...course,
        type: ["classroom", "remote"],
        image: "/img/js.jpg",
        startDate: "2026-06-15",
        popular: false
      });

      form.reset();
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } catch (err: any) {
      msg.textContent = String(err?.message || err);
      msg.classList.add("error-text");
    }
  });

  // Delete-knappar för varje kurs
  document.querySelectorAll<HTMLButtonElement>(".js-delete-course").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      if (!id) return;

      const ok = confirm("Vill du ta bort kursen?");
      if (!ok) return;

      try {
        await coursesApi.remove(id);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      } catch (err: any) {
        msg.textContent = String(err?.message || err);
        msg.classList.add("error-text");
      }
    });
  });
}