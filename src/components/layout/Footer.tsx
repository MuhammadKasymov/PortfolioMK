import { profile } from '../../portfolio'
import '../../styles/Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">{profile.name}</div>
    </footer>
  )
}
