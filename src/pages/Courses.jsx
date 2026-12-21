import React from "react";
import { useEffect, useState } from "react";
import { getCourses, addCourse, updateCourse, deleteCourse } from "../services/courseApi.js";

const blank = { courseName: "", duration: "", description: "" };

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setError("");
      const response = await getCourses();
      setCourses(Array.isArray(response.data) ? response.data : []);
    } catch {
      setError("Unable to load courses. Check that the API Gateway and Course Service are running.");
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError(""); setMessage("");
    try {
      if (editingId !== null) {
        await updateCourse(editingId, form); setMessage("Course updated.");
      } else {
        await addCourse(form); setMessage("Course added.");
      }
      setForm(blank); setEditingId(null); await load();
    } catch { setError("Could not save course. Check your backend Course fields."); }
  }

  function edit(course) {
    setEditingId(course.id);
    setForm({ courseName: course.courseName ?? "", duration: course.duration ?? "", description: course.description ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id) {
    if (!window.confirm("Delete this course?")) return;
    try {
      await deleteCourse(id); setMessage("Course deleted.");
      if (editingId === id) { setEditingId(null); setForm(blank); }
      await load();
    } catch { setError("Could not delete course."); }
  }

  return (
    <>
      <div className="page-title"><div><p className="eyebrow">COURSE CATALOGUE</p><h1>Courses</h1><p className="sub">Create and manage course information.</p></div><span className="count">{courses.length} records</span></div>
      {error && <p className="alert">{error}</p>}{message && <p className="success">{message}</p>}
      <form className="panel form-grid" onSubmit={submit}>
        <div className="full"><p className="eyebrow">{editingId !== null ? "EDIT RECORD" : "NEW RECORD"}</p><h2>{editingId !== null ? "Update course" : "Add course"}</h2></div>
        <label>Course name<input name="courseName" value={form.courseName} onChange={change} required placeholder="e.g. Java Programming" /></label>
        <label>Duration<input name="duration" value={form.duration} onChange={change} required placeholder="e.g. 6 months" /></label>
        <label className="full">Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Course description" /></label>
        <div className="full actions"><button className="btn primary" type="submit">{editingId !== null ? "Save changes" : "Add course"}</button>{editingId !== null && <button className="btn muted-btn" type="button" onClick={() => { setEditingId(null); setForm(blank); }}>Cancel</button>}</div>
      </form>
      <section className="panel">
        <div className="panel-head"><h2>All courses</h2><button className="btn muted-btn" onClick={load}>Refresh</button></div>
        {loading ? <p className="sub">Loading...</p> : courses.length === 0 ? <p className="sub">No courses found. Add your first course above.</p> : (
          <div className="table-wrap"><table><thead><tr><th>ID</th><th>Course</th><th>Duration</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>{courses.map(c => <tr key={c.id}><td>{c.id}</td><td>{c.courseName}</td><td>{c.duration}</td><td>{c.description || "—"}</td><td><button className="link-btn" onClick={() => edit(c)}>Edit</button><button className="link-btn delete" onClick={() => remove(c.id)}>Delete</button></td></tr>)}</tbody>
          </table></div>
        )}
      </section>
    </>
  );
}