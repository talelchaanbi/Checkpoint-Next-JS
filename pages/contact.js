import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <h1>Contact</h1>
        <p>If you'd like to reach out, use the following contact info or connect via GitHub.</p>
        <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
          <label>
            Name
            <input placeholder="Your name" />
          </label>
          <label>
            Email
            <input placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea placeholder="Message" />
          </label>
          <button className="btn">Send (demo)</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}
