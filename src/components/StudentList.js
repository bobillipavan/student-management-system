import React from "react";

function StudentList({ students, onDeleteStudent }) {
  return (
    <section className="list-card">
      <h2>Student Records</h2>
      {students.length === 0 ? (
        <div className="empty-state">No student records found. Add a student to get started.</div>
      ) : (
        <div className="student-card-grid">
          {students.map((student) => (
            <article className="student-card" key={student.rollNumber}>
              <div className="card-row">
                <span className="card-label">Roll Number</span>
                <span className="card-value">{student.rollNumber}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Name</span>
                <span className="card-value">{student.name}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Marks</span>
                <span className="card-value">{student.marks}</span>
              </div>
              <button
                className="delete-button"
                onClick={() => onDeleteStudent(student.rollNumber)}
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;
