import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import barrier from './assets/barrier.png'

const approachDurationMs = 2000
const approachDuration = `${approachDurationMs}ms`
const barrierImageSize = { width: 1536, height: 1024 }
const barrierOpaqueBounds = { left: 384, top: 326, right: 1152, bottom: 729 }
const corgiHeight = '18svh'
const barrierSizeScale = 0.5
const barrierVisibleHeight = `calc(${corgiHeight} * ${barrierSizeScale})`
const corgiCenter = '25%'
const runFrameSize = { width: 772, height: 496 }

const barrierOpaqueHeight = barrierOpaqueBounds.bottom - barrierOpaqueBounds.top
const barrierHeight = `calc(${barrierVisibleHeight} * ${barrierImageSize.height} / ${barrierOpaqueHeight})`
const barrierWidth = `calc(${barrierHeight} * ${barrierImageSize.width} / ${barrierImageSize.height})`
const footPadding = barrierImageSize.height - barrierOpaqueBounds.bottom
const barrierFootDrop = '2px'
const barrierBottom = `calc(var(--ground-line) - ${barrierHeight} * ${footPadding} / ${barrierImageSize.height} - ${barrierFootDrop})`

const corgiWidth = `calc(${corgiHeight} * ${runFrameSize.width} / ${runFrameSize.height})`
const corgiRight = `calc(${corgiCenter} + ${corgiWidth} / 2)`
const startLeft = `calc(100% - ${barrierWidth} * ${barrierOpaqueBounds.right} / ${barrierImageSize.width})`
const outsideRight = `calc(100% - ${barrierWidth} * ${barrierOpaqueBounds.left} / ${barrierImageSize.width})`
const meetingLeft = `calc(${corgiRight} - ${barrierWidth} * ${barrierOpaqueBounds.left} / ${barrierImageSize.width})`
const exitLeft = `calc(0px - ${barrierWidth})`

export type BarrierMode = 'approach' | 'enter' | 'exit'

type BarrierProps = {
  mode: BarrierMode
  onReach?: () => void
  onExited?: () => void
}

function gateLeft(mode: BarrierMode, moving: boolean) {
  if (mode === 'exit') return moving ? exitLeft : meetingLeft
  if (mode === 'enter') return moving ? meetingLeft : outsideRight
  return moving ? meetingLeft : startLeft
}

function durationAtApproachSpeed(stage: HTMLElement, from: string, to: string) {
  const probe = document.createElement('div')
  probe.style.position = 'absolute'
  probe.style.left = '0px'
  stage.appendChild(probe)
  const readLeft = (left: string) => {
    probe.style.left = left
    return probe.offsetLeft
  }
  const approachDistance = Math.abs(readLeft(meetingLeft) - readLeft(startLeft))
  const travelDistance = Math.abs(readLeft(to) - readLeft(from))
  probe.remove()
  if (approachDistance === 0) return approachDurationMs
  return Math.round((approachDurationMs * travelDistance) / approachDistance)
}

export function Barrier({ mode, onReach, onExited }: BarrierProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const [seenMode, setSeenMode] = useState(mode)
  const [travel, setTravel] = useState(false)
  const [matchedDurationMs, setMatchedDurationMs] = useState(approachDurationMs)
  const notified = useRef(false)

  if (seenMode !== mode) {
    setSeenMode(mode)
    setTravel(false)
  }
  const moving = seenMode === mode && travel

  useLayoutEffect(() => {
    if (mode === 'approach') return
    const stage = imageRef.current?.parentElement
    if (!stage) return
    const from = mode === 'exit' ? meetingLeft : outsideRight
    const to = mode === 'exit' ? exitLeft : meetingLeft
    setMatchedDurationMs(durationAtApproachSpeed(stage, from, to))
  }, [mode])

  useEffect(() => {
    notified.current = false
    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setTravel(true))
    })

    return () => {
      cancelAnimationFrame(outerFrame)
      cancelAnimationFrame(innerFrame)
    }
  }, [mode])

  return (
    <img
      ref={imageRef}
      src={barrier}
      alt=""
      className="absolute z-[35] max-w-none"
      style={{
        height: barrierHeight,
        width: barrierWidth,
        bottom: barrierBottom,
        left: gateLeft(mode, moving),
        transitionProperty: 'left',
        transitionDuration: mode === 'approach' ? approachDuration : `${matchedDurationMs}ms`,
        transitionTimingFunction: 'linear',
      }}
      onTransitionEnd={(event) => {
        if (event.propertyName !== 'left' || !moving || notified.current) return
        notified.current = true
        if (mode === 'approach' || mode === 'enter') onReach?.()
        if (mode === 'exit') onExited?.()
      }}
    />
  )
}
