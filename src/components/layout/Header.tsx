import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../../portfolio'
import '../../styles/Header.css'

const navigation = [
  { id: 'about', label: 'Обо мне' },
  { id: 'experience', label: 'Опыт' },
  { id: 'work', label: 'Работы' },
  { id: 'contact', label: 'Контакты' },
]

function ResumeLink() {
  return <a className="button" href={profile.resume} target="_blank" rel="noreferrer">Резюме на HH</a>
}

export function Header({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  const menu = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const themeName = isDark ? 'Включить светлую тему' : 'Включить тёмную тему'
  const ThemeIcon = isDark ? Moon : Sun

  useEffect(() => {
    const desktop = matchMedia('(min-width: 760px)')
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current?.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function openMenu() {
    menu.current?.showModal()
    closeButton.current?.focus()
    setMenuOpen(true)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#top" aria-label={`${profile.name}, в начало страницы`}>{'<MK />'}</a>
        <div className="desktop-header">
          <nav aria-label="Разделы сайта">
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label={themeName} title={themeName}>
              <ThemeIcon aria-hidden="true" />
            </button>
            <ResumeLink />
          </div>
        </div>
        <button type="button" className="icon-button menu-button" aria-label="Открыть меню" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={menuOpen} onClick={openMenu}>
          <Menu aria-hidden="true" />
        </button>
      </div>
      <dialog ref={menu} className="mobile-menu" id="mobile-menu" aria-label="Меню сайта" onClose={() => setMenuOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) menu.current?.close() }}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <a className="logo" href="#top" aria-label={`${profile.name}, в начало страницы`} onClick={() => menu.current?.close()}>{'<MK />'}</a>
            <button ref={closeButton} type="button" className="icon-button" aria-label="Закрыть меню" onClick={() => menu.current?.close()}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-nav" aria-label="Разделы сайта">
            {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => menu.current?.close()}>{label}</a>)}
          </nav>
          <div className="mobile-menu-actions">
            <button type="button" className="mobile-theme" onClick={toggleTheme}>
              {themeName}<ThemeIcon aria-hidden="true" />
            </button>
            <ResumeLink />
          </div>
        </div>
      </dialog>
    </header>
  )
}
