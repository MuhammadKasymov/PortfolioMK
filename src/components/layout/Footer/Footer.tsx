import { profile } from '../../../portfolio'
import './Footer.less'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">{profile.name}</div>
    </footer>
  )
}
