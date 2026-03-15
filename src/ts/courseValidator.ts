export type NewCourse = {
  title: string;
  courseNumber: string;
  days: number;
  price: number;
};

export function validateCourse(course: NewCourse): string[] {
  const errors: string[] = [];

  // Titel minst 3 tecken
  if (!course.title || course.title.trim().length < 3) {
    errors.push("Titel måste vara minst 3 tecken");
  }

  // Kursnummer minst 2 tecken
  if (!course.courseNumber || course.courseNumber.trim().length < 2) {
    errors.push("Kursnummer är ogiltigt");
  }

  // Dagar måste vara heltal > 0
  if (!Number.isInteger(course.days) || course.days <= 0) {
    errors.push("Antal dagar måste vara större än 0");
  }

  // Pris måste vara heltal > 0
  if (!Number.isInteger(course.price) || course.price <= 0) {
    errors.push("Pris måste vara större än 0");
  }

  return errors;
}