import { useEffect, useRef, useState } from 'react'
import barrier from './assets/barrier.png'

const approachDuration = '2s'
const barrierImageSize = { width: 1536, height: 1024 }
const barrierOpaqueBounds = { left: 384, top: 326, right: 1152, bottom: 729 }
const corgiHeight = '18svh'
const barrierSizeScale = 0.5
const barrierVisibleHeight = `calc(${corgiHeight} * ${barrierSizeScale})`
const corgiCenter = '25%'
const runFrameSize = { width: 772, height: 496 }

const barrierOpaqueHeight = barrierOpaqueBounds.bottom - barrierOpaqueBounds.top
const barrierOpaqueWidth = barrierOpaqueBounds.right - barrierOpaqueBounds.left
const barrierHeight = `calc(${barrierVisibleHeight} * ${barrierImageSize.height} / ${barrierOpaqueHeight})`
const barrierWidth = `calc(${barrierHeight} * ${barrierImageSize.width} / ${barrierImageSize.height})`
export const barrierVisibleWidth = `calc(${barrierWidth} * ${barrierOpaqueWidth} / ${barrierImageSize.width})`
const footPadding = barrierImageSize.height - barrierOpaqueBounds.bottom
const barrierFootDrop = '2px'
const barrierBottom = `calc(var(--ground-line) - ${barrierHeight} * ${footPadding} / ${barrierImageSize.height} - ${barrierFootDrop})`

const corgiWidth = `calc(${corgiHeight} * ${runFrameSize.width} / ${runFrameSize.height})`
const corgiRight = `calc(${corgiCenter} + ${corgiWidth} / 2)`
const startLeft = `calc(100% - ${barrierWidth} * ${barrierOpaqueBounds.right} / ${barrierImageSize.width})`
const meetingLeft = `calc(${corgiRight} - ${barrierWidth} * ${barrierOpaqueBounds.left} / ${barrierImageSize.width})`

type BarrierProps = {
  onReach: () => void
}

export function Barrier({ onReach }: BarrierProps) {
  const [hasApproached, setHasApproached] = useState(false)
  const reached = useRef(false)

  useEffect(() => {
    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setHasApproached(true))
    })

    return () => {
      cancelAnimationFrame(outerFrame)
      cancelAnimationFrame(innerFrame)
    }
  }, [])

  return (
    <img
      src={barrier}
      alt=""
      className="absolute z-[35] max-w-none"
      style={{
        height: barrierHeight,
        width: barrierWidth,
        bottom: barrierBottom,
        left: hasApproached ? meetingLeft : startLeft,
        transitionProperty: 'left',
        transitionDuration: approachDuration,
        transitionTimingFunction: 'linear',
      }}
      onTransitionEnd={(event) => {
        if (event.propertyName !== 'left' || reached.current) return
        reached.current = true
        onReach()
      }}
    />
  )
}
