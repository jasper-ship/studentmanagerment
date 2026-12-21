import React from "react";
import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm.jsx";
import { getStudents, addStudent, updateStudent, deleteStudent } from "../services/studentApi.js";

const blank = { name: "", email: "", phone: "", department: "" };

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setError("");
      const response = await getStudents();
      setStudents(Array.isArray(response.data) ? response.data : []);
    } catch {
      setError("Unable to load students. Check that the API Gateway and Student Service are running.");
    } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault(); setError(""); setMessage("");
    try {
      if (editingId !== null) {
        await updateStudent(editingId, form);
        setMessage("Student updated.");
      } else {
        await addStudent(form);
        setMessage("Student added.");
      }
      setForm(blank); setEditingId(null); await load();
    } catch { setError("Could not save student. Check your backend Student fields."); }
  }

  function edit(student) {
    setEditingId(student.id);
    setForm({ name: student.name ?? "", email: student.email ?? "", phone: student.phone ?? "", department: student.department ?? "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      setMessage("Student deleted.");
      if (editingId === id) { setEditingId(null); setForm(blank); }
      await load();
    } catch { setError("Could not delete student."); }
  }

  return (
    <>
      <div className="page-title"><div><p className="eyebrow">STUDENT RECORDS</p><h1>Students</h1><p className="sub">Add, edit and delete student details.</p></div><span className="count">{students.length} records</span></div>
      {error && <p className="alert">{error}</p>}{message && <p className="success">{message}</p>}
      <StudentForm form={form} setForm={setForm} onSubmit={submit} editing={editingId !== null} onCancel={() => { setEditingId(null); setForm(blank); }} />
      <section className="panel">
        <div className="panel-head"><h2>All students</h2><button className="btn muted-btn" onClick={load}>Refresh</button></div>
        {loading ? <p className="sub">Loading...</p> : students.length === 0 ? <p className="sub">No students found. Add your first student above.</p> : (
          <div className="table-wrap"><table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Actions</th></tr></thead>
            <tbody>{students.map(s => <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.phone || "—"}</td><td>{s.department}</td><td><button className="link-btn" onClick={() => edit(s)}>Edit</button><button className="link-btn delete" onClick={() => remove(s.id)}>Delete</button></td></tr>)}</tbody>
          </table></div>
        )}
      </section>
    </>
  );
}