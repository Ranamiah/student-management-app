import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import StudentList from "./components/StudentList.jsx";

// LocalStorage-এ কোন নামে ডাটা রাখব
const STORAGE_KEY = "students";

// অ্যাপ চালু হওয়ার সময় LocalStorage থেকে আগের ডাটা পড়ে আনা
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return []; // ডাটা নষ্ট থাকলে খালি লিস্ট দিয়ে শুরু
  }
}

function App() {
  // ---------- STATE ----------
  // সব স্টুডেন্টের লিস্ট (শুরুর মান LocalStorage থেকে)
  const [students, setStudents] = useState(loadStudents);
  // সার্চ বক্সে যা লেখা হয়েছে
  const [searchTerm, setSearchTerm] = useState("");
  // কোন স্টুডেন্ট এডিট হচ্ছে (null মানে কেউ না, নতুন অ্যাড মোড)
  const [editingStudent, setEditingStudent] = useState(null);

  // ---------- EFFECT ----------
  // students লিস্ট বদলালেই LocalStorage-এ সেভ করো
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // ---------- FUNCTIONS ----------
  // নতুন স্টুডেন্ট যোগ করা
  function addStudent(student) {
    const newStudent = { ...student, id: Date.now() }; // ইউনিক id
    setStudents([...students, newStudent]);
  }

  // আগের স্টুডেন্টের তথ্য আপডেট করা (Edit)
  function updateStudent(updated) {
    setStudents(students.map((s) => (s.id === updated.id ? updated : s)));
    setEditingStudent(null); // এডিট শেষ, ফর্ম আবার Add মোডে
  }

  // স্টুডেন্ট ডিলিট করা
  function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    setStudents(students.filter((s) => s.id !== id));
    // যাকে এডিট করছিলাম তাকেই ডিলিট করলে এডিট মোড বন্ধ
    if (editingStudent && editingStudent.id === id) setEditingStudent(null);
  }

  // ---------- SEARCH ----------
  // নাম দিয়ে ফিল্টার (ছোট-বড় হাতের অক্ষর আলাদা ধরবে না)
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  // ---------- UI ----------
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 Student Management App</h1>
        <p className="total">
          Total Students: <strong>{students.length}</strong>
        </p>
      </header>

      <main className="layout">
        <section className="card">
          <StudentForm
            onAdd={addStudent}
            onUpdate={updateStudent}
            editingStudent={editingStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </section>

        <section className="card">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <StudentList
            students={filteredStudents}
            onEdit={setEditingStudent}
            onDelete={deleteStudent}
            isSearching={searchTerm.trim() !== ""}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
