import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <section className="card">
          <h1>Talel Chaanbi</h1>
          <p className="muted">Student</p>
          <p className="badge">Join the GOMYCODE Community</p>

          <div className="users">
            <span>User woman1</span>
            <span>User man1</span>
            <span>User woman2</span>
            <span>User man2</span>
            <span className="pill">+999</span>
          </div>

          <div className="actions">
            <Link href="#projects" className="btn">Back To My Project List</Link>
            <Link href="/projects" className="btn ghost">View Projects</Link>
          </div>
        </section>

        <section className="project-overview" id="projects">
          <h2>Checkpoint Next JS</h2>
          <p className="status">Unlocked</p>

          <h3>What You're Aiming For</h3>
          <p>
            Checkpoint Task: Building a Next.js Portfolio Website
          </p>

          <h4>Task Description</h4>
          <p>
            Build a portfolio website using Next.js that showcases your skills, projects, and contact information. Include styling, images, page-based routing, server-side rendering, and make it deployable.
          </p>

          <ul>
            <li>Pages: Home, About, Projects, Contact</li>
            <li>Styling with CSS</li>
            <li>Images in `public/`</li>
            <li>Deployable to hosting platforms</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
