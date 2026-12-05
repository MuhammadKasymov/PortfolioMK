import type { projects } from '../../portfolio'
import '../../styles/ProjectPreview.css'

export function ProjectPreview({ variant }: { variant: (typeof projects)[number]['preview'] }) {
  if (variant === 'mobile') {
    return (
      <div className="project-visual visual-mobile" aria-hidden="true">
        <div className="preview-phones">
          {[0, 1].map((index) => (
            <div className="preview-phone" key={index}>
              <div className="phone-speaker" />
              <div className="phone-banner" />
              <div className="preview-line" />
              <div className="phone-list"><i /><i /><i /></div>
              <div className="phone-action" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`project-visual visual-${variant}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-titlebar"><i /><i /><i /></div>
        <div className="preview-body">
          <div className="preview-sidebar"><i /><i /><i /></div>
          <div className="preview-main">
            <div className="preview-line" />
            <div className="preview-widgets"><i /><i /><i /></div>
            <div className="preview-rows"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
