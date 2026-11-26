import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="container site-footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#top">Back to top</a>
    </footer>
  )
}
