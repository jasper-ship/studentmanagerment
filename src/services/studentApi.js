


import axios from "axios";

const API = axios.create({
 baseURL: "https://agile-upliftment-production-f67482cf.up.railway.app/student-service"
});

// GET all students
export const getStudents = () => API.get("/students");

// GET student by ID
export const getStudentById = (id) => API.get(`/students/${id}`);

// POST - Add student
export const addStudent = (student) => API.post("/students", student);

// PUT - Update student
export const updateStudent = (id, student) =>
  API.put(`/students/${id}`, student);

// DELETE - Delete student
export const deleteStudent = (id) =>
  API.delete(`/students/${id}`);
