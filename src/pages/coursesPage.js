import { coursesApi } from "../api/coursesApi.js";
import { bookingsApi } from "../api/bookingsApi.js";

function courseCard(course) {
  const types =
    course.type?.includes("remote") && course.type?.includes("classroom")
      ? "Klassrum & Distans"
      : course.type?.includes("remote")
      ? "Distans"
      : "Klassrum";

  return `
    <article class="card">
      <img class="card__img"
        src="${course.image || "/img/js.jpg"}"
        alt="${course.title}"
        onerror="this.src='/img/js.jpg'"
      >

      <div class="card__body">

        <span class="badge">${course.courseNumber}</span>

        <h3 style="margin:0">${course.title}</h3>

        <div class="row">
          <small>${course.days} dagar</small>
          <small>•</small>
          <small>${types}</small>
        </div>

        <small>Start: ${course.startDate}</small>

        <div class="row">
          <a class="btn secondary" href="#/course/${course.id}">
            Visa detaljer
          </a>

          <a class="btn" href="#/book/${course.id}">
            Boka
          </a>
        </div>

      </div>
    </article>
  `;
}

export async function coursesPage() {
  const courses = await coursesApi.getAll();
  const bookings = await bookingsApi.getAll();

  const courseCount = courses.length;
  const bookingCount = bookings.length;
  const popularCount = courses.filter(c => c.popular).length;

  return `
    <section class="hero">

      <h2>Northshore Academy</h2>

      <p>
        Utforska moderna techkurser inom JavaScript, TypeScript och Web API i Hani-versionen av plattformen.
      </p>

      <div class="hero-buttons">
        <a class="btn" href="#/courses">Se alla kurser</a>
        <a class="btn secondary" href="#/popular">Populära kurser</a>
      </div>

    </section>

    <section class="stats">

      <div class="stat">
        <h3>${courseCount}</h3>
        <p>Kurser</p>
      </div>

      <div class="stat">
        <h3>${bookingCount}</h3>
        <p>Bokningar</p>
      </div>

      <div class="stat">
        <h3>${popularCount}</h3>
        <p>Populära kurser</p>
      </div>

    </section>

    <h2 style="margin-top:30px;">Alla kurser</h2>

    <div class="grid">
      ${courses.map(courseCard).join("")}
    </div>
  `;
}