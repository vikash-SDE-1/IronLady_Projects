import { useEffect, useState } from "react";
import "./CoursePage.css";

export default function CoursePage({ onLogout }) {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [level, setLevel] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 🔹 Fetch all courses
  const fetchCourses = async () => {
    const res = await fetch("http://localhost:3000/courses");
    const data = await res.json();
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // 🔹 Create or Update course
  const handleSubmit = async (e) => {
    e.preventDefault();

    const courseData = { title, description, duration, level };

    if (editingId) {
      // UPDATE
      await fetch(`http://localhost:3000/courses/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(courseData)
      });
    } else {
      // CREATE
      await fetch("http://localhost:3000/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(courseData)
      });
    }

    // reset form
    setTitle("");
    setDescription("");
    setDuration("");
    setLevel("");
    setEditingId(null);

    fetchCourses();
  };

  // 🔹 Edit course
  const handleEdit = (course) => {
    setEditingId(course._id);
    setTitle(course.title);
    setDescription(course.description);
    setDuration(course.duration);
    setLevel(course.level);
  };

  // 🔹 Delete course
  const handleDelete = async (id) => {
    await fetch(`http://localhost:3000/courses/${id}`, {
      method: "DELETE"
    });
    fetchCourses();
  };

  return (
    <div className="course-page">
      <header className="course-page__header">
        <h2 className="course-page__title">Course Management</h2>
        {onLogout && (
          <button type="button" className="course-page__logout" onClick={onLogout}>
            Logout
          </button>
        )}
      </header>

      <div className="course-page__form-wrap">
        <form className="course-page__form" onSubmit={handleSubmit}>
          <h3 className="course-page__form-title">
            {editingId ? "Edit Course" : "Add Course"}
          </h3>

          <div>
            <label htmlFor="course-title">Title</label>
            <input
              id="course-title"
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="course-desc">Description</label>
            <textarea
              id="course-desc"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="course-duration">Duration</label>
            <input
              id="course-duration"
              type="text"
              placeholder="Duration (e.g. 6 weeks)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="course-level">Level</label>
            <input
              id="course-level"
              type="text"
              placeholder="Level (Beginner / Intermediate / All levels)"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            />
          </div>

          <button type="submit" className="course-page__submit">
            {editingId ? "Update Course" : "Add Course"}
          </button>
        </form>
      </div>

      <h3 className="course-page__section-title">All Courses</h3>
      {courses.length === 0 && (
        <p className="course-page__empty">No courses found.</p>
      )}

      <div className="course-page__cards">
        {courses.map((course) => (
          <div key={course._id} className="course-card">
            <h4 className="course-card__title">{course.title}</h4>
            <p className="course-card__description">{course.description}</p>
            <div className="course-card__meta">
              <span>Duration: {course.duration}</span>
              <span>Level: {course.level}</span>
            </div>
            <div className="course-card__actions">
              <button
                type="button"
                className="course-card__btn course-card__btn--edit"
                onClick={() => handleEdit(course)}
              >
                Edit
              </button>
              <button
                type="button"
                className="course-card__btn course-card__btn--delete"
                onClick={() => handleDelete(course._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
