STUDENT MANAGEMENT SYSTEM - FRONTEND

1. Extract this ZIP.
2. Open the extracted folder in VS Code or IntelliJ.
3. Open terminal in this folder (the folder containing package.json).
4. Run:
   npm install
   npm run dev
5. Open http://localhost:5173

BACKEND:
Start Eureka Server on 8761, Student Service on 8081, Course Service on 8082,
and API Gateway on 8080.

Frontend gateway routes:
- http://localhost:8080/student-service/students
- http://localhost:8080/course-service/courses

Expected Student fields: id, name, email, phone, department
Expected Course fields: id, courseName, duration, description

If your API Gateway route names differ, edit:
src/services/studentApi.js
src/services/courseApi.js
