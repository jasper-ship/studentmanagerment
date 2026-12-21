import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStudents } from "../services/studentApi.js";
import { getCourses } from "../services/courseApi.js";

export default function Dashboard() {
  const [students, setStudents] = useState(0);
  const [courses, setCourses] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getStudents(), getCourses()])
      .then(([s, c]) => {
        setStudents(Array.isArray(s.data) ? s.data.length : 0);
        setCourses(Array.isArray(c.data) ? c.data.length : 0);
      })
      .catch(() => setError("Cannot connect to backend. Start Eureka, Student Service, Course Service and API Gateway."));
  }, []);

  return (
    <>
      <section className="hero">
        <p className="eyebrow light">OVERVIEW</p>
        <h1>Student Management Dashboard</h1>
        <p>Manage student records and course information in one place.</p>
      </section>
      {error && <p className="alert">{error}</p>}
      <section className="stats">
        <article className="panel stat"><span>STUDENTS</span><strong>{students}</strong><Link to="/students">Manage students →</Link></article>
        <article className="panel stat"><span>COURSES</span><strong>{courses}</strong><Link to="/courses">Manage courses →</Link></article>
      </section>
      <section className="panel">
        <p className="eyebrow">QUICK ACCESS</p><h2>Manage your records</h2>
        <div className="actions"><Link className="btn primary" to="/students">Open Students</Link><Link className="btn muted-btn" to="/courses">Open Courses</Link></div>
      </section>
    </>
  );
}