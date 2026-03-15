import { describe, it, expect } from "vitest";
import { validateCourse } from "../src/ts/courseValidator";

describe("validateCourse", () => {

  it("ska returnera tom array om kursen är giltig", () => {
    const course = {
      title: "JavaScript",
      courseNumber: "JS101",
      days: 5,
      price: 1000
    };

    const result = validateCourse(course);
    expect(result.length).toBe(0);
  });

  it("ska ge fel om titel är för kort", () => {
    const course = {
      title: "JS",
      courseNumber: "JS101",
      days: 5,
      price: 1000
    };

    const result = validateCourse(course);
    expect(result).toContain("Titel måste vara minst 3 tecken");
  });

  it("ska ge fel om dagar är 0", () => {
    const course = {
      title: "JavaScript",
      courseNumber: "JS101",
      days: 0,
      price: 1000
    };

    const result = validateCourse(course);
    expect(result).toContain("Antal dagar måste vara större än 0");
  });

  it("ska ge fel om pris är negativt", () => {
    const course = {
      title: "JavaScript",
      courseNumber: "JS101",
      days: 5,
      price: -200
    };

    const result = validateCourse(course);
    expect(result).toContain("Pris måste vara större än 0");
  });

});