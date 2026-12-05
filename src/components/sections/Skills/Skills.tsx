import {
  siAntdesign, siAxios, siFigma, siFirebase, siGit, siHtml5, siJavascript,
  siJest, siMobx, siReact, siRedux, siSass, siStyledcomponents, siTypescript,
  siWebpack,
} from 'simple-icons'
import { Section } from '../../layout/Section/Section'
import './Skills.less'

const skills = [
  { name: 'JavaScript', icon: siJavascript }, { name: 'TypeScript', icon: siTypescript },
  { name: 'React', icon: siReact }, { name: 'React Native', icon: siReact },
  { name: 'MobX', icon: siMobx }, { name: 'Redux Toolkit', icon: siRedux },
  { name: 'HTML', icon: siHtml5 }, { name: 'Sass', icon: siSass },
  { name: 'Styled Components', icon: siStyledcomponents }, { name: 'Ant Design', icon: siAntdesign },
  { name: 'Firebase', icon: siFirebase }, { name: 'Axios', icon: siAxios },
  { name: 'Jest', icon: siJest }, { name: 'Webpack', icon: siWebpack },
  { name: 'Figma', icon: siFigma }, { name: 'Git', icon: siGit },
]

export function Skills() {
  return (
    <Section id="skills" title="Навыки" intro="Технологии, с которыми я работаю">
      <ul className="skills-grid">
        {skills.map(({ name, icon }) => (
          <li key={name}>
            <svg viewBox="0 0 24 24" fill={`#${icon.hex}`} className={`skill-icon skill-${icon.slug}`} aria-hidden="true">
              <path d={icon.path} />
            </svg>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
