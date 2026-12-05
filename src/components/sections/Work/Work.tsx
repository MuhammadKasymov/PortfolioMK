import { ExternalLink } from 'lucide-react'
import { projects } from '../../../portfolio'
import { ProjectPreview } from '../ProjectPreview/ProjectPreview'
import { Section } from '../../layout/Section/Section'
import './Work.less'

export function Work() {
  return (
    <Section id="work" title="Работы" intro="Задачи из моего опыта. Интерфейсы показаны схематично.">
      <div className="project-list">
        {projects.map(({ title, company, description, stack, preview, url }) => (
          <article className="project-card surface" key={title}>
            <ProjectPreview variant={preview} />
            <div className="project-content">
              <h3>{title}</h3>
              <p className="project-company">{company}</p>
              <p>{description}</p>
              <ul className="tags">{stack.map((item) => <li className="pill" key={item}>{item}</li>)}</ul>
              {url && <a className="project-link" href={url} target="_blank" rel="noreferrer"><ExternalLink size={20} aria-hidden="true" />Сайт компании<span className="sr-only"> «{company}»</span></a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
