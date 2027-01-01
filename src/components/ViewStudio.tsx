import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { FaSliders } from 'react-icons/fa6'
import styled from 'styled-components'
import type { CanaryAnimation, CanaryState, HomeStageLook, VisualizationMode } from '@/canary-component'
import { FLIGHT_MOVES, GROUND_MOVES, canPick, canaryPhase } from '@/canary-component/canaryMoves'

export type Backdrop = 'void' | 'aurora' | 'eclipse' | 'dusk'

export const DEFAULT_LOOK: HomeStageLook = {
  surface: 'wireframe',
  animation: 'none',
  lighting: 'storm',
  lightIntensity: 1,
  floor: 'water',
  particles: true,
  palette2d: 'paper',
  lines2d: 'fine',
  davidLighting: 'neon',
  quality: 'max',
  wireStyle: 'mirror',
  pokeNonce: 0,
  glitchNonce: 0
}

const ANIMATION_LABELS: Record<CanaryAnimation, string> = {
  none: 'Still',
  idle: 'Idle',
  walk: 'Walk',
  hop: 'Hop',
  takeoff: 'Takeoff',
  flap: 'Flap',
  glide: 'Glide',
  bound: 'Bound',
  land: 'Land',
  bank_left: 'Bank left',
  bank_right: 'Bank right'
}

const PHASE_HINTS = {
  ground: 'On the ground. Take off to fly.',
  takeoff: 'Taking off…',
  flight: 'In flight. Land to walk.',
  landing: 'Landing…'
}

const MODE_TITLES: Record<VisualizationMode, string> = { '2d': '2D', '3d': '3D', david: 'David' }

type Option<T extends string> = { value: T, label: string, disabled?: boolean }

function Choice<T extends string>({ legend, value, options, onChange }: {
  legend: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
}) {
  const name = useId()
  return (
    <Field>
      <legend>{legend}</legend>
      <Chips>
        {options.map((option) => (
          <Chip key={option.value} $disabled={option.disabled}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </Chip>
        ))}
      </Chips>
    </Field>
  )
}

export function ViewStudio({
  mode,
  look,
  onLookChange,
  animations,
  canaryState,
  backdrop,
  onBackdropChange,
  davidSpin,
  onDavidSpinChange,
  reducedMotion,
  laggedAt
}: {
  mode: VisualizationMode
  look: HomeStageLook
  onLookChange: (patch: Partial<HomeStageLook>) => void
  animations: CanaryAnimation[]
  canaryState: CanaryState | null
  backdrop: Backdrop
  onBackdropChange: (backdrop: Backdrop) => void
  davidSpin: boolean
  onDavidSpinChange: (spin: boolean) => void
  reducedMotion: boolean
  /** The quality the stage last ran slowly at, if any. */
  laggedAt: HomeStageLook['quality'] | null
}) {
  const [open, setOpen] = useState(false)
  const [lagDismissed, setLagDismissed] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const rigReady = animations.length > 0
  const title = `${MODE_TITLES[mode]} view settings`

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      // The surrounding view switcher counts as inside, so picking a view keeps the panel open.
      const switcher = rootRef.current?.parentElement
      if (!switcher?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Moves follow the bird's state diagram: ground moves while it stands, flight moves while it
  // flies, nothing while it takes off or lands. Still needs no rig.
  const moveOptions = (moves: readonly CanaryAnimation[]) => moves
    .filter((move) => move === 'none' || animations.includes(move))
    .map((value) => ({
      value,
      label: ANIMATION_LABELS[value],
      disabled: canaryState ? !canPick(value, canaryState) : value !== 'none'
    }))
  const flightMoves = moveOptions(FLIGHT_MOVES)
  const glitchAction = (
    <Action
      type="button"
      disabled={reducedMotion}
      onClick={() => onLookChange({ glitchNonce: look.glitchNonce + 1 })}
    >
      Glitch
    </Action>
  )
  const particlesToggle = (
    <Toggle>
      <input
        type="checkbox"
        checked={look.particles}
        onChange={(event) => onLookChange({ particles: event.target.checked })}
      />
      <span>Particles</span>
    </Toggle>
  )

  // Low has nothing lighter to offer. The open panel takes the hint's place.
  const lighter = look.quality === 'max' ? 'medium' : 'low'
  const showLagHint = laggedAt === look.quality && look.quality !== 'low' && !lagDismissed && !open

  let controls: ReactNode
  if (mode === '3d') {
    controls = (
      <>
        <Choice
          legend="Surface"
          value={look.surface}
          options={[
            { value: 'wireframe', label: 'Wireframe' },
            { value: 'solid', label: 'Solid', disabled: !rigReady },
            { value: 'realistic', label: 'Realistic', disabled: !rigReady }
          ]}
          onChange={(surface) => onLookChange({ surface })}
        />
        {look.surface === 'wireframe' && (
          <Choice
            legend="Wireframe style"
            value={look.wireStyle}
            options={[
              { value: 'xray', label: 'X-ray' },
              { value: 'hidden-line', label: 'Hidden-line' },
              { value: 'mirror', label: 'Mirror' }
            ]}
            onChange={(wireStyle) => onLookChange({ wireStyle })}
          />
        )}
        <Choice
          legend="On the ground"
          value={look.animation}
          options={moveOptions(GROUND_MOVES)}
          onChange={(animation) => onLookChange({ animation })}
        />
        {flightMoves.length > 0 && (
          <Choice
            legend="In flight"
            value={look.animation}
            options={flightMoves}
            onChange={(animation) => onLookChange({ animation })}
          />
        )}
        <Hint role="status" data-testid="canary-phase">
          {rigReady && canaryState ? PHASE_HINTS[canaryPhase(canaryState)] : 'Loading the animated canary…'}
        </Hint>
        <Choice
          legend="Lighting"
          value={look.lighting}
          options={[
            { value: 'storm', label: 'Storm' },
            { value: 'studio', label: 'Studio' },
            { value: 'noir', label: 'Noir' },
            { value: 'neon', label: 'Neon' },
            { value: 'sunset', label: 'Sunset' },
            { value: 'aurora', label: 'Aurora' },
            { value: 'spotlight', label: 'Spotlight' }
          ]}
          onChange={(lighting) => onLookChange({ lighting })}
        />
        <Range>
          <span>Intensity</span>
          <input
            type="range"
            min={0.25}
            max={2}
            step={0.05}
            value={look.lightIntensity}
            onChange={(event) => onLookChange({ lightIntensity: Number(event.target.value) })}
          />
        </Range>
        <Choice
          legend="Floor"
          value={look.floor}
          options={[
            { value: 'water', label: 'Water' },
            { value: 'rings', label: 'Circular grid' },
            { value: 'square', label: 'Square grid' },
            { value: 'dots', label: 'Dots' },
            { value: 'off', label: 'Off' }
          ]}
          onChange={(floor) => onLookChange({ floor })}
        />
        {particlesToggle}
        {glitchAction}
      </>
    )
  } else if (mode === '2d') {
    controls = (
      <>
        <Choice
          legend="Palette"
          value={look.palette2d}
          options={[
            { value: 'paper', label: 'Paper' },
            { value: 'blueprint', label: 'Blueprint' },
            { value: 'neon', label: 'Neon' }
          ]}
          onChange={(palette2d) => onLookChange({ palette2d })}
        />
        <Choice
          legend="Lines"
          value={look.lines2d}
          options={[
            { value: 'fine', label: 'Fine' },
            { value: 'bold', label: 'Bold' },
            { value: 'none', label: 'None' }
          ]}
          onChange={(lines2d) => onLookChange({ lines2d })}
        />
      </>
    )
  } else {
    controls = (
      <>
        <Choice
          legend="Lighting"
          value={look.davidLighting}
          options={[
            { value: 'gallery', label: 'Gallery' },
            { value: 'neon', label: 'Neon' },
            { value: 'noir', label: 'Noir' }
          ]}
          onChange={(davidLighting) => onLookChange({ davidLighting })}
        />
        <Toggle>
          <input
            type="checkbox"
            checked={davidSpin}
            onChange={(event) => onDavidSpinChange(event.target.checked)}
          />
          <span>Auto-rotate</span>
        </Toggle>
        {particlesToggle}
        <Action
          type="button"
          disabled={reducedMotion}
          onClick={() => onLookChange({ pokeNonce: look.pokeNonce + 1 })}
        >
          Poke canary
        </Action>
        {glitchAction}
      </>
    )
  }

  return (
    <Root
      ref={rootRef}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation()
        setOpen(false)
        toggleRef.current?.focus()
      }}
    >
      <ToggleButton
        ref={toggleRef}
        type="button"
        data-testid="view-studio-toggle"
        aria-label="View settings"
        aria-expanded={open}
        aria-controls={panelId}
        $open={open}
        onClick={() => setOpen((value) => !value)}
      >
        <FaSliders aria-hidden="true" />
      </ToggleButton>
      <Panel
        id={panelId}
        role="group"
        aria-label={title}
        data-testid="view-studio-panel"
        hidden={!open}
      >
        <PanelHeader>
          <PanelTitle>{title}</PanelTitle>
          <CloseButton
            type="button"
            aria-label="Close view settings"
            onClick={() => {
              setOpen(false)
              toggleRef.current?.focus()
            }}
          >
            ×
          </CloseButton>
        </PanelHeader>
        {controls}
        <Choice
          legend="Quality"
          value={look.quality}
          options={[
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'max', label: 'Max' }
          ]}
          onChange={(quality) => onLookChange({ quality })}
        />
        <Choice
          legend="Backdrop"
          value={backdrop}
          options={[
            { value: 'void', label: 'Void' },
            { value: 'aurora', label: 'Aurora' },
            { value: 'eclipse', label: 'Eclipse' },
            { value: 'dusk', label: 'Dusk' }
          ]}
          onChange={onBackdropChange}
        />
      </Panel>
      {showLagHint && (
        <LagHint role="status" data-testid="lag-hint">
          <span>Running slow?</span>
          <Action type="button" onClick={() => onLookChange({ quality: lighter })}>
            Use {lighter === 'medium' ? 'Medium' : 'Low'} quality
          </Action>
          <DismissButton type="button" aria-label="Dismiss hint" onClick={() => setLagDismissed(true)}>
            ×
          </DismissButton>
        </LagHint>
      )}
    </Root>
  )
}

const Root = styled.div`
  display: inline-flex;
  margin-left: 2px;
  padding-left: 6px;
  border-left: 1px solid rgba(255, 255, 255, 0.18);
`

const ToggleButton = styled.button<{ $open: boolean }>`
  display: inline-flex;
  color: ${({ $open, theme }) => ($open ? theme.colors.secondary : 'rgba(255, 255, 255, 0.62)')};
  font-size: 13px;
  transition: color 160ms ease;

  &:hover {
    color: ${(props) => props.theme.colors.secondary};
  }
`

const Panel = styled.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  display: flex;
  width: min(300px, calc(100vw - 24px));
  max-height: min(70vh, 560px);
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 14px;
  border: 1px solid rgba(1, 255, 255, 0.32);
  border-radius: 4px;
  background:
    linear-gradient(135deg, rgba(1, 255, 255, 0.07), transparent 40%, rgba(230, 0, 122, 0.08)),
    rgba(5, 5, 5, 0.92);
  backdrop-filter: blur(10px);
  box-shadow: 0 0 28px rgba(1, 255, 255, 0.14), 0 0 48px rgba(230, 0, 122, 0.1);
  text-transform: none;
  letter-spacing: normal;
  text-align: left;

  &[hidden] {
    display: none;
  }

  @media (max-width: 768px) {
    position: fixed;
    right: 12px;
    bottom: max(8px, env(safe-area-inset-bottom));
    width: calc(100vw - 24px);
    max-height: clamp(180px, 33svh, 330px);
    overscroll-behavior: contain;

    > * {
      flex-shrink: 0;
    }

    label span {
      padding-block: 8px;
    }
  }
`

const LagHint = styled.div`
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  display: flex;
  align-items: center;
  gap: 8px;
  width: max-content;
  max-width: calc(100vw - 24px);
  padding: 6px 6px 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 4px;
  background: rgba(5, 5, 5, 0.92);
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;

  > button {
    align-self: center;
  }

  /* The switcher sits at the top of the stage on phones. */
  @media (max-width: 768px) {
    top: calc(100% + 8px);
    bottom: auto;
  }
`

const DismissButton = styled.button`
  color: rgba(255, 255, 255, 0.6);

  && {
    font-size: 16px;
    line-height: 1;
  }

  &:hover {
    color: ${(props) => props.theme.colors.white};
  }
`

const PanelHeader = styled.div`
  position: sticky;
  top: -14px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -14px -14px 0;
  padding: 10px 14px 6px;
  background: rgba(5, 5, 5, 0.96);
`

const CloseButton = styled.button`
  display: none;
  min-width: 32px;
  min-height: 32px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 20px;
  line-height: 1;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`

const PanelTitle = styled.span`
  color: ${(props) => props.theme.colors.secondary};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`

const Field = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;

  legend {
    margin-bottom: 6px;
    padding: 0;
    color: rgba(255, 255, 255, 0.55);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
`

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`

const Chip = styled.label<{ $disabled?: boolean }>`
  position: relative;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.38 : 1)};

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  span {
    display: inline-block;
    padding: 4px 9px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    color: rgba(255, 255, 255, 0.72);
    font-size: 12px;
    font-weight: 500;
    transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
  }

  &:hover span {
    border-color: rgba(1, 255, 255, 0.6);
  }

  input:checked + span {
    border-color: ${(props) => props.theme.colors.primary};
    background: rgba(230, 0, 122, 0.18);
    color: ${(props) => props.theme.colors.white};
    box-shadow: 0 0 10px rgba(230, 0, 122, 0.35);
  }

  input:focus-visible + span {
    outline: 1px solid ${(props) => props.theme.colors.secondary};
    outline-offset: 2px;
  }
`

const Hint = styled.span`
  margin-top: -6px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 11px;
`

const Range = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  input {
    flex: 1;
    accent-color: ${(props) => props.theme.colors.secondary};
  }
`

const Toggle = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.78);
  font-size: 12px;
  cursor: pointer;

  input {
    accent-color: ${(props) => props.theme.colors.primary};
  }
`

const Action = styled.button`
  align-self: flex-start;
  padding: 5px 12px !important;
  border: 1px solid ${(props) => props.theme.colors.secondary} !important;
  border-radius: 999px;
  color: ${(props) => props.theme.colors.secondary};
  font-size: 12px;

  &:hover:not(:disabled) {
    background: rgba(1, 255, 255, 0.12) !important;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`
