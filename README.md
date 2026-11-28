# 🎓 Student Management App (React)

একটা সহজ React অ্যাপ। এখানে স্টুডেন্ট যোগ করা, দেখা, নাম দিয়ে খোঁজা, এডিট আর ডিলিট করা যায়।
সব ডাটা ব্রাউজারের LocalStorage-এ সেভ থাকে।

## Features
- ✅ Student Form: Name, Email, Phone, Department + Submit
- ✅ Student List (টেবিল)
- ✅ Delete Student
- ✅ Search by Name
- ✅ Responsive Design (Plain CSS)
- ⭐ Bonus: Edit Student, Total Students count, LocalStorage

## কিভাবে চালাবে
```bash
npm install     # প্রথমবার, প্যাকেজ ইনস্টল
npm run dev     # ডেভেলপমেন্ট সার্ভার → http://localhost:5173
npm run build   # প্রোডাকশন বিল্ড (dist ফোল্ডারে)
```

## Folder Structure
```
student-management-app/
├── index.html              # একমাত্র HTML পেজ, <div id="root"> এ React বসে
├── package.json            # প্রজেক্টের নাম, স্ক্রিপ্ট, ডিপেন্ডেন্সি
├── vite.config.js          # Vite (বিল্ড টুল) এর সেটিং
├── .gitignore              # node_modules, dist GitHub-এ যাবে না
└── src/
    ├── main.jsx            # এন্ট্রি পয়েন্ট: App কে root-এ render করে
    ├── App.jsx             # মূল কম্পোনেন্ট: সব state ও লজিক এখানে
    ├── App.css             # সব স্টাইল + responsive media query
    └── components/
        ├── StudentForm.jsx # Add / Edit ফর্ম
        ├── SearchBar.jsx   # সার্চ ইনপুট
        └── StudentList.jsx # স্টুডেন্ট টেবিল + Edit/Delete বাটন
```

## ডাটা কিভাবে চলে (Data Flow)
```
App (state: students, searchTerm, editingStudent)
 ├── StudentForm  ← props: onAdd, onUpdate, editingStudent
 ├── SearchBar    ← props: value, onChange
 └── StudentList  ← props: students (filtered), onEdit, onDelete
```
সব state থাকে `App`-এ। চাইল্ড কম্পোনেন্টগুলো props দিয়ে ডাটা পায়, আর কিছু বদলাতে চাইলে
App-এর পাঠানো ফাংশন কল করে। একে বলে **"lifting state up"**।
# student-management-app
