import { request } from "./client.js";

export const coursesApi = {
  getAll() {
    return request("/courses");
  },
  getById(id) {
    return request(`/courses/${id}`);
  },
  create(data) {
    return request("/courses", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },
  remove(id) {
    return request(`/courses/${id}`, {
      method: "DELETE"
    });
  }
};