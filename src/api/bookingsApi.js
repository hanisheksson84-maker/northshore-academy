import { request } from "./client.js";

export const bookingsApi = {
  getAll() {
    return request("/bookings");
  },

  getByCourseId(courseId) {
    return request(`/bookings?courseId=${courseId}`);
  },

  create(data) {
    return request("/bookings", {
      method: "POST",
      body: JSON.stringify(data)
    });
  }
};