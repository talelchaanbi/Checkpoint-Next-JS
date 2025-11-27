import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'

const sampleProjects = [
  { id: 1, title: 'Portfolio Website', desc: 'A Next.js portfolio showcasing projects.', img: '/profile.svg' },
  { id: 2, title: 'Todo App', desc: 'React/Next.js todo application.', img: '/profile.svg' },
  { id: 3, title: 'Blog', desc: 'Server-side rendered blog with Next.js.', img: '/profile.svg' }
]

export default function Projects() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1>Projects</h1>
        <div className="grid">
          {sampleProjects.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
