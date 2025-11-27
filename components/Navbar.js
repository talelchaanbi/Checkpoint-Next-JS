import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="nav">
      <div className="nav-inner container">
        <div className="brand"><Link href="/">Talel</Link></div>
        <nav>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
