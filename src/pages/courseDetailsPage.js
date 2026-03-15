import { coursesApi } from "../api/coursesApi.js";

export async function courseDetailsPage(id) {
  const course = await coursesApi.getById(id);

  const types = course.type?.includes("remote") && course.type?.includes("classroom")
    ? "Klassrum & Distans"
    : course.type?.includes("remote") ? "Distans" : "Klassrum";

  return `
    <h2>${course.title}</h2>
    <div class="card" style="max-width: 760px;">
      <img class="card__img" src="${course.image}" alt="${course.title}">
      <div class="card__body">
        <div class="row">
          <span class="badge">${course.courseNumber}</span>
          <span class="badge">${course.days} dagar</span>
          <span class="badge">${types}</span>
        </div>
        <p style="margin:0"><strong>Datum:</strong> ${course.startDate}</p>
        <p style="margin:0"><strong>Pris:</strong> ${course.price} SEK</p>
        <div class="row" style="margin-top:10px;">
          <a class="btn secondary" href="#/courses">Tillbaka</a>
          <a class="btn" href="#/book/${course.id}">Boka kurs</a>
        </div>
      </div>
    </div>
  `;
}
