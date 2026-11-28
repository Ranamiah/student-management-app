// স্টুডেন্টদের টেবিল আকারে দেখায়
function StudentList({ students, onEdit, onDelete, isSearching }) {
  // কোনো স্টুডেন্ট না থাকলে মেসেজ দেখাও
  if (students.length === 0) {
    return (
      <p className="empty">
        {isSearching ? "No student found with this name." : "No students yet. Add one using the form."}
      </p>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* map দিয়ে প্রতিটা স্টুডেন্টের জন্য একটা করে row বানাচ্ছি */}
          {students.map((student, index) => (
            <tr key={student.id}>
              {/* data-label মোবাইল ভিউতে কলামের নাম দেখাতে কাজে লাগে (CSS দেখো) */}
              <td data-label="#">{index + 1}</td>
              <td data-label="Name">{student.name}</td>
              <td data-label="Email">{student.email}</td>
              <td data-label="Phone">{student.phone}</td>
              <td data-label="Department">{student.department}</td>
              <td data-label="Actions" className="actions">
                <button className="btn btn-edit" onClick={() => onEdit(student)}>
                  Edit
                </button>
                <button className="btn btn-delete" onClick={() => onDelete(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
