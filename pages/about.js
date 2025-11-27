import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1>About</h1>
        <p>
          I'm Talel Chaanbi, a student building a portfolio site as part of the Checkpoint Next.js task. This site demonstrates page-based routing, component structure, styling, and images.
        </p>
      </main>
      <Footer />
    </div>
  )
}
