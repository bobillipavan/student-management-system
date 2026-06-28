import React, { useState } from "react";

function StudentForm({ onAddStudent }) {
  // Local state for form values
  const [rollNumber, setRollNumber] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic validation: ensure no field is empty
    if (!rollNumber.trim() || !name.trim() || !marks.trim()) {
      setError("All fields are required.");
      return;
    }

    const newStudent = {
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      marks: marks.trim(),
    };

    onAddStudent(newStudent);

    // Clear form values after successful submission
    setRollNumber("");
    setName("");
    setMarks("");
    setError("");
  };

  return (
    <section className="form-card">
      <h2>Add Student Record</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="label-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="Enter roll number"
            />
          </div>

          <div className="label-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter student name"
            />
          </div>

          <div className="label-group">
            <label htmlFor="marks">Marks</label>
            <input
              id="marks"
              type="number"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              placeholder="Enter marks"
              min="0"
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="button" type="submit">
            Add Student
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </form>
    </section>
  );
}

export default StudentForm;
