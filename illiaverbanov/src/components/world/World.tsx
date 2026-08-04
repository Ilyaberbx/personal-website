import type { CSSProperties } from 'react'
import { NPCS, STATIONS, UI_COPY, projects } from '../../data'
import type { StationId } from '../../data/types'
import { VIEW_H, VIEW_W } from '../../game/engine'
import { DialogBox } from '../dialog-box'
import { HUD } from '../hud'
import { NpcModal } from '../npc-modal'
import { ProjectModal } from '../project-modal'
import { StationModal } from '../station-modal'
import { TouchPad } from '../touch-pad'
import { useWorld } from './use-world'
import styles from './world.module.css'

const SCULPTURE_LABEL_PREFIX = 'Inspect: '
const SCULPTURE_HINT_TEXT = 'Open project'

const VIEW_CSS_VARS = {
  ['--view-w']: VIEW_W,
  ['--view-h']: VIEW_H,
} as CSSProperties

type Props = {
  onSwitchView: () => void
}

export function World({ onSwitchView }: Props) {
  const { engine, canvasRef, modal, focus, pointerHandlers, closeModal } = useWorld()

  const stationFocus = focus?.kind === 'station' ? STATIONS[focus.id] : null
  const doorFocus = focus?.kind === 'door' ? focus : null
  const npcFocus = focus?.kind === 'npc' ? NPCS[focus.id] : null
  const sculptureFocus = focus?.kind === 'sculpture' ? focus : null
  const focusedProject = sculptureFocus
    ? (projects.find((p) => p.id === sculptureFocus.projectId) ?? null)
    : null
  const isStationModal = modal?.kind === 'station'
  const isNpcModal = modal?.kind === 'npc'
  const isProjectModal = modal?.kind === 'project'

  return (
    <div className={styles.world}>
      <HUD onSwitchView={onSwitchView} />

      <div className={styles.viewport}>
        <div className={styles.mount} style={VIEW_CSS_VARS}>
          <div className={styles.frame}>
            <canvas
              ref={canvasRef}
              width={VIEW_W}
              height={VIEW_H}
              className={styles.canvas}
              aria-label={UI_COPY.world.canvasAria}
              tabIndex={0}
              {...pointerHandlers}
            />

            {/* Scanlines belong to the screen, not to the room. */}
            <span className={styles.screenFx} aria-hidden="true" />

            {!modal && stationFocus && (
              <DialogBox
                label={stationFocus.label}
                hint={stationFocus.hint}
                variant="station"
              />
            )}
            {!modal && doorFocus && (
              <DialogBox label={doorFocus.label} hint={doorFocus.hint} variant="station" />
            )}
            {!modal && npcFocus && (
              <DialogBox label={npcFocus.name} hint={npcFocus.hint} variant="npc" />
            )}
            {!modal && focusedProject && (
              <DialogBox
                label={`${SCULPTURE_LABEL_PREFIX}${focusedProject.name}`}
                hint={SCULPTURE_HINT_TEXT}
                variant="station"
              />
            )}
          </div>

          <div className={styles.plate} aria-hidden={!!modal}>
            <p className={styles.plateCaption}>{UI_COPY.world.plate.caption}</p>
            <p className={styles.plateHint}>{UI_COPY.world.hintDesktop}</p>
            <p className={styles.plateHintTouch}>{UI_COPY.world.hintTouch}</p>
          </div>
        </div>
      </div>

      <TouchPad engine={engine} />

      {isStationModal && <StationModalForId id={modal.id} onClose={closeModal} />}

      {isNpcModal && <NpcModal npcId={modal.id} onClose={closeModal} />}

      {isProjectModal && <ProjectModal projectId={modal.projectId} onClose={closeModal} />}
    </div>
  )
}

type StationModalForIdProps = {
  id: StationId
  onClose: () => void
}

function StationModalForId({ id, onClose }: StationModalForIdProps) {
  const station = STATIONS[id]
  const Panel = station.Panel
  return (
    <StationModal
      title={station.modalTitle}
      caption={station.label}
      stationId={id}
      onClose={onClose}
    >
      <Panel />
    </StationModal>
  )
}
