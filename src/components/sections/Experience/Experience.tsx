import { experience } from '../../../portfolio'
import { Section } from '../../layout/Section/Section'
import './Experience.less'

export function Experience() {
  return (
    <Section id="experience" title="Опыт" intro="От стажировки до Middle+ Frontend Developer" tinted>
      <div className="experience-list">
        {experience.map(({ company, url, role, period, details }) => (
          <article className="experience-card surface" key={company}>
            {url ? <a className="company-name" href={url} target="_blank" rel="noreferrer">{company}</a> : <p className="company-name">{company}</p>}
            <p className="experience-period">{period}</p>
            <div className="experience-content">
              <h3>{role}</h3>
              <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
