import portrait from '../../assets/portrait.jpg'
import { Section } from '../layout/Section'
import '../../styles/About.css'

export function About() {
  return (
    <Section id="about" title="Обо мне" tinted>
      <div className="about-grid">
        <div className="portrait portrait-about">
          <img src={portrait} width="231" height="500" alt="" loading="lazy" />
        </div>
        <div className="about-content">
          <h3>Как я пришёл во фронтенд</h3>
          <p>В 2021 году начал со стажировки в Splintex. Верстал интерфейсы по макетам и писал логику для фильтров. В EvoTech вырос до Junior-разработчика и стал брать на себя адаптивность, формы и интеграцию с API.</p>
          <p>В РУ-Ю добавил к веб-разработке мобильную. Работал с React Native и Firebase, настраивал релизы приложений, писал тесты и помогал младшим коллегам на ревью.</p>
          <p>Сейчас работаю в «Сервис-Газификации». Проектирую UI-модули на React и MobX, рефакторю существующие компоненты и разбираюсь со сложными ошибками в продакшене.</p>
          <p>Вне работы люблю ездить на велосипеде, готовить и слушать музыку.</p>
        </div>
      </div>
    </Section>
  )
}
