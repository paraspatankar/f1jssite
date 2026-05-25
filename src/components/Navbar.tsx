import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="nav-root" aria-label="Main navigation">
      <Link href="#" className="nav-logo" aria-label="f1js home">
        @paraspatankar/<strong>f1js</strong>
        <span className="nav-badge">v1.0.1</span>
      </Link>

      <ul className="nav-links" role="list">
        <li>
          <Link href="#api">API</Link>
        </li>
        <li>
          <Link href="#features">Features</Link>
        </li>
        <li>
          <Link href="#limits">Limits</Link>
        </li>
        <li>
          <a
            href="https://github.com/paraspatankar"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </li>
        <li>
          <a
            href="https://www.npmjs.com/package/@paraspatankar/f1js"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-npm"
          >
            npm ↗
          </a>
        </li>
      </ul>
    </nav>
  )
}
