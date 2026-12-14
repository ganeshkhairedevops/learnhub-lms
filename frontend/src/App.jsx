import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_BASE_URL || ''

export default function App() {
  const [courses, setCourses] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  async function loadCourses() {
    try {
      const response = await fetch(`${API}/api/v1/courses`)
      if (!response.ok) throw new Error('Could not load courses')
      setCourses(await response.json())
      setError('')
    } catch {
      setError('Unable to connect to LearnHub API.')
    }
  }

  useEffect(() => { loadCourses() }, [])

  async function addCourse(event) {
    event.preventDefault()
    try {
      const response = await fetch(`${API}/api/v1/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, instructor: 'LearnHub Instructor' })
      })
      if (!response.ok) throw new Error('Course creation failed')
      setTitle('')
      setDescription('')
      await loadCourses()
    } catch (err) {
      setError(err.message)
    }
  }

  return <main className="container">
    <header><div className="brand">LearnHub</div><span>Learning Management System</span></header>
    <section className="hero">
      <p className="eyebrow">LEARN • BUILD • GROW</p>
      <h1>Build skills for what’s next.</h1>
      <p>A learning space for courses, instructors and curious minds.</p>
    </section>
    <section className="panel">
      <h2>Course catalogue</h2>
      <form onSubmit={addCourse}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Course title (at least 3 characters)" minLength="3" required />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Course description" />
        <button type="submit">Add course</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="courses">
        {courses.map(course => <article className="course" key={course.id}>
          <span className="tag">COURSE</span><h3>{course.title}</h3>
          <p>{course.description || 'Course description coming soon.'}</p>
          <small>Instructor: {course.instructor}</small>
        </article>)}
        {courses.length === 0 && <p>No courses yet. Add your first course above.</p>}
      </div>
    </section>
    <footer>LearnHub LMS · DevOps learning project</footer>
  </main>
}
