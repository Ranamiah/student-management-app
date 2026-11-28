import { useState, useEffect } from "react";

// ফর্ম খালি অবস্থায় কেমন থাকবে
const emptyForm = { name: "", email: "", phone: "", department: "" };

function StudentForm({ onAdd, onUpdate, editingStudent, onCancelEdit }) {
  // ফর্মের সব ইনপুটের মান একটা object-এ রাখছি
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // Edit বাটনে চাপলে editingStudent বদলায় → ফর্মে সেই তথ্য বসিয়ে দাও
  useEffect(() => {
    setForm(editingStudent ? editingStudent : emptyForm);
    setError("");
  }, [editingStudent]);

  // যেকোনো ইনপুটে টাইপ করলে এটা চলে
  // e.target.name দিয়ে বুঝি কোন ফিল্ড, e.target.value দিয়ে নতুন মান
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault(); // পেজ রিলোড বন্ধ

    // সহজ validation
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.department) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!/^[0-9+\-\s]{6,15}$/.test(form.phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    const cleaned = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    if (editingStudent) {
      onUpdate(cleaned); // এডিট মোড
    } else {
      onAdd(cleaned); // নতুন অ্যাড
    }

    setForm(emptyForm); // ফর্ম খালি করা
    setError("");
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{editingStudent ? "✏️ Edit Student" : "➕ Add Student"}</h2>

      <label>
        Student Name
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahim Uddin" />
      </label>

      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="e.g. rahim@gmail.com" />
      </label>

      <label>
        Phone Number
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. 01712345678" />
      </label>

      <label>
        Department
        <select name="department" value={form.department} onChange={handleChange}>
          <option value="">-- Select Department --</option>
          <option value="CSE">CSE</option>
          <option value="EEE">EEE</option>
          <option value="BBA">BBA</option>
          <option value="English">English</option>
          <option value="Civil">Civil</option>
        </select>
      </label>

      {error && <p className="error">{error}</p>}

      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {editingStudent ? "Update" : "Submit"}
        </button>
        {editingStudent && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
