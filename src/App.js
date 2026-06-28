import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  // Store the list of students in state
  const [students, setStudents] = useState([]);

  // Add a new student record to the state array
  const addStudent = (student) => {
    setStudents((prevStudents) => [...prevStudents, student]);
  };

  // Delete a student record by roll number
  const deleteStudent = (rollNumber) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.rollNumber !== rollNumber)
    );
  };

  return (
    <div className="app-container">
      <header>
        <h1>Student Management System</h1>
        <p>Use the form below to add student records and manage the list.</p>
      </header>

      <main>
        <StudentForm onAddStudent={addStudent} />
        <StudentList students={students} onDeleteStudent={deleteStudent} />
      </main>
    </div>
  );
}

export default App;
