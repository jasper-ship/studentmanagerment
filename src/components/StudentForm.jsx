import React from "react";
export default function StudentForm({ form, setForm, onSubmit, editing, onCancel }) {
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form className="panel form-grid" onSubmit={onSubmit}>
      <div className="full"><p className="eyebrow">{editing ? "EDIT RECORD" : "NEW RECORD"}</p><h2>{editing ? "Update student" : "Add student"}</h2></div>
      <label>Name<input name="name" value={form.name} onChange={change} required placeholder="Full name" /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={change} required placeholder="name@example.com" /></label>
      <label>Phone<input name="phone" value={form.phone} onChange={change} placeholder="Phone number" /></label>
      <label>Department<input name="department" value={form.department} onChange={change} required placeholder="Department" /></label>
      <div className="full actions">
        <button className="btn primary" type="submit">{editing ? "Save changes" : "Add student"}</button>
        {editing && <button className="btn muted-btn" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}