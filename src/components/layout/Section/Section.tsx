import type { ReactNode } from 'react'
import './Section.less'

export function Section({ id, title, intro, tinted = false, children }: {
  id: string
  title: string
  intro?: string
  tinted?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`section${tinted ? ' section-tinted' : ''}`} aria-labelledby={`${id}-heading`}>
      <div className="container">
        <div className="section-heading">
          <h2 className="pill" id={`${id}-heading`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
