import { GraduationCap, Languages } from 'lucide-react'
import { Section } from '../../layout/Section/Section'
import './Education.less'

export function Education() {
  return (
    <Section id="education" title="Образование и языки" tinted>
      <div className="education-grid">
        <article className="education-card surface">
          <GraduationCap size={24} aria-hidden="true" />
          <h3>Уральский государственный экономический университет</h3>
          <p>ИмМИТ, информационно-вычислительная технология</p>
          <p>Высшее образование, 2023</p>
        </article>
        <article className="education-card surface">
          <Languages size={24} aria-hidden="true" />
          <h3>Языки</h3>
          <ul className="language-list">
            <li><strong>Таджикский</strong><span>Родной</span></li>
            <li><strong>Русский</strong><span>C2 · В совершенстве</span></li>
            <li><strong>Английский</strong><span>B1 · Средний</span></li>
          </ul>
        </article>
      </div>
    </Section>
  )
}
