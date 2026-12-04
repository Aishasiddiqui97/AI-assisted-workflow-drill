import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section aria-label="Page not found">
      <h1>404 - Page Not Found</h1>
      <p role="alert">The page you are looking for does not exist.</p>
      <Link to="/">Go to Home</Link>
    </section>
  )
}
