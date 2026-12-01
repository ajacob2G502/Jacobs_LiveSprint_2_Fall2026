import React from "react";

function ScheduleSummary({ selectedCourses }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );
  return (
    <section>
      <h2>Schedule Summary</h2>

      <p>Courses Selected: {selectedCourses.length}</p>

      <p>Total Credit Hours: {totalCredits}</p>

      {selectedCourses.length === 0 ? (
        <p>No courses have been selected yet.</p>
      ) : (
        <ul>
          {selectedCourses.map((course) => (
            <li key={course.id}>
              <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
              credits)
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ScheduleSummary;
