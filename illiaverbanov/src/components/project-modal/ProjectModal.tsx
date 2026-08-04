import { getVoxelModelForFocus } from '../../game/voxel/voxel-registry'
import { VoxelHero } from '../shared/voxel-hero/VoxelHero'
import { WallLabel } from '../wall-label'
import shell from '../station-modal/station-modal.module.css'
import {
  PROJECT_MODAL_WIDTH,
  CONTRIBUTIONS_TITLE,
  WING_BY_DOMAIN,
  FALLBACK_CAPTION,
} from './project-modal.constants'
import { useProjectModal } from './use-project-modal'
import type { ProjectModalProps } from './project-modal.types'
import styles from './project-modal.module.css'

export function ProjectModal({ projectId, onClose }: ProjectModalProps) {
  const { project } = useProjectModal(projectId)
  const voxelModel = getVoxelModelForFocus({ kind: 'sculpture', projectId })
  const title = project?.name ?? 'Project'
  const caption = project ? WING_BY_DOMAIN[project.domain] : FALLBACK_CAPTION

  return (
    <div className={shell.backdrop} onClick={onClose}>
      <div className={shell.stop} onClick={(e) => e.stopPropagation()}>
        <WallLabel
          title={title}
          caption={caption}
          onClose={onClose}
          width={PROJECT_MODAL_WIDTH}
        >
          <div className={shell.body}>
            {voxelModel && <VoxelHero model={voxelModel} />}
            {!project && <p className={styles.empty}>Project not found.</p>}
            {project && (
              <>
                <p className={styles.tagline}>{project.tagline}</p>

                <p className={styles.meta}>
                  <span className={styles.metaLabel}>Role</span>
                  {project.role}
                </p>

                <p>{project.pitch}</p>

                <h3>{CONTRIBUTIONS_TITLE}</h3>
                <ul>
                  {project.contributions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>

                <div className={styles.stack}>
                  {project.stack.map((t) => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className={styles.link}
                    href={project.link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {project.link.label}
                  </a>
                )}
              </>
            )}
          </div>
        </WallLabel>
      </div>
    </div>
  )
}
