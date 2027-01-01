import axios from "axios";

const API = axios.create({
  baseURL: "https://agile-upliftment-production-f67482cf.up.railway.app/course-service"
});

// GET all courses
export const getCourses = () => API.get("/courses");

// GET course by ID
export const getCourseById = (id) => API.get(`/courses/${id}`);

// POST - Add course
export const addCourse = (course) => API.post("/courses", course);

// PUT - Update course
export const updateCourse = (id, course) =>
  API.put(`/courses/${id}`, course);

// DELETE - Delete course
export const deleteCourse = (id) =>
  API.delete(`/courses/${id}`);