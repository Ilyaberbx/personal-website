import type { ReactNode } from 'react'
import type { StationId } from '../../data/types'
import { getVoxelModelForFocus } from '../../game/voxel/voxel-registry'
import { VoxelHero } from '../shared/voxel-hero/VoxelHero'
import { WallLabel } from '../wall-label'
import styles from './station-modal.module.css'

type Props = {
  title: string
  caption: string
  stationId: StationId
  onClose: () => void
  children: ReactNode
}

const MODAL_WIDTH = 720

export function StationModal({ title, caption, stationId, onClose, children }: Props) {
  const voxelModel = getVoxelModelForFocus({ kind: 'station', id: stationId })

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.stop} onClick={(e) => e.stopPropagation()}>
        <WallLabel title={title} caption={caption} onClose={onClose} width={MODAL_WIDTH}>
          <div className={styles.body}>
            {voxelModel && <VoxelHero model={voxelModel} />}
            {children}
          </div>
        </WallLabel>
      </div>
    </div>
  )
}
