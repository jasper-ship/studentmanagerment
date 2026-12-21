import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:8080/course-service" });
export const getCourses = () => API.get("/courses");
export const addCourse = (course) => API.post("/courses", course);
export const updateCourse = (id, course) => API.put(`/courses/${id}`, course);
export const deleteCourse = (id) => API.delete(`/courses/${id}`);