import portrait from '../../../assets/portrait-2.jpg'
import { Section } from '../../layout/Section/Section'
import './About.less'

export function About() {
  return (
    <Section id="about" title="Обо мне" tinted>
      <div className="about-grid">
        <div className="portrait portrait-about">
          <img src={portrait} width="960" height="1280" alt="Мухаммад Касымов на берегу моря" loading="lazy" />
        </div>
        <div className="about-content">
          <h3>Как я пришёл во фронтенд</h3>
          <p>В 2021 году начал со стажировки в Splintex. Верстал интерфейсы по макетам и писал логику для фильтров. В EvoTech вырос до Junior-разработчика и стал брать на себя адаптивность, формы и интеграцию с API.</p>
          <p>В РУ-Ю добавил к веб-разработке мобильную. Работал с React Native и Firebase, настраивал релизы приложений, писал тесты и помогал младшим коллегам на ревью.</p>
          <p>Сейчас работаю в «Сервис-Газификации». Проектирую UI-модули на React и MobX, рефакторю существующие компоненты и разбираюсь со сложными ошибками в продакшене.</p>
          <p>Вне работы люблю играть в настольный теннис, слушать музыку и путешествовать.</p>
        </div>
      </div>
    </Section>
  )
}
