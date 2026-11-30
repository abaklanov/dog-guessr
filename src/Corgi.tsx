import { useEffect, useState } from 'react'
import idleSprite from './assets/corgi-idle.png'
import jumpSprite from './assets/corgi-jumping.png'
import runSprite from './assets/corgi-running.png'
import sadSprite from './assets/corgi-sad.png'

const FRAME_MS = 500
const FRAME_COUNT = 2
const corgiHeight = '18svh'
const runFrameSize = { width: 772, height: 496 }
const runFootPadding = 40
const runBottom = `calc(var(--ground-line) - ${corgiHeight} * ${runFootPadding} / ${runFrameSize.height})`
const runOpaqueHeight = 465
const jumpFrameSize = { width: 543, height: 362 }
const jumpOpaqueHeight = 256
const jumpGroundFrameBottom = 337
const jumpFootPadding = jumpFrameSize.height - jumpGroundFrameBottom
const jumpHeight = `calc(${corgiHeight} * ${runOpaqueHeight} / ${runFrameSize.height} * ${jumpFrameSize.height} / ${jumpOpaqueHeight})`
const jumpBottom = `calc(var(--ground-line) - ${jumpHeight} * ${jumpFootPadding} / ${jumpFrameSize.height})`
const jumpColumns = 4
const jumpFrameCount = 8
export const jumpDurationMs = 800
const jumpFrameMs = jumpDurationMs / jumpFrameCount
const corgiCenter = '25%'

const idleFrameSize = { width: 980, height: 910 }
const idleHeadTop = 126
const idleFootDrop = 40
const idleContentCenter = (36 + 680) / 2
const idleHeadAboveGrass = `calc(${corgiHeight} * ${idleFrameSize.height - idleHeadTop - idleFootDrop} / ${idleFrameSize.height})`
const idleWidth = `calc(${corgiHeight} * ${idleFrameSize.width} / ${idleFrameSize.height})`
const sadImageSize = { width: 1801, height: 873 }
const sadFrameSize = { width: 900, height: sadImageSize.height }
const sadFrameContentLeft = [167, 993]
const sadContentCenter = (sadFrameContentLeft[0] + 746) / 2
const sadFrameOrigins = [0, sadFrameContentLeft[1] - sadFrameContentLeft[0]]
const sadOpaqueBounds = { top: 164, bottom: 839 }
const sadOpaqueHeight = sadOpaqueBounds.bottom - sadOpaqueBounds.top
const sadFootPadding = sadFrameSize.height - sadOpaqueBounds.bottom
const sadFootDrop = '5px'
const sadHeight = `calc((${idleHeadAboveGrass} + ${sadFootDrop}) * ${sadFrameSize.height} / ${sadOpaqueHeight})`
const sadWidth = `calc(${sadHeight} * ${sadFrameSize.width} / ${sadFrameSize.height})`
const sadBottom = `calc(var(--ground-line) - ${sadHeight} * ${sadFootPadding} / ${sadFrameSize.height} - ${sadFootDrop})`
const sadLeft = `calc(${corgiCenter} + ${idleWidth} * (${idleContentCenter} - ${idleFrameSize.width} / 2) / ${idleFrameSize.width} - ${sadWidth} * (${sadContentCenter} - ${sadFrameSize.width} / 2) / ${sadFrameSize.width})`
const sadSheetWidth = `${(sadImageSize.width / sadFrameSize.width) * 100}%`

export const sadDurationMs = 2000

export type CorgiPose = 'idle' | 'running' | 'jumping' | 'sad'

type CorgiProps = {
  pose: CorgiPose
}

export function Corgi({ pose }: CorgiProps) {
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    setFrame(0)

    if (pose === 'jumping') {
      let current = 0
      const id = window.setInterval(() => {
        current += 1
        if (current >= jumpFrameCount) {
          window.clearInterval(id)
          return
        }
        setFrame(current)
      }, jumpFrameMs)
      return () => window.clearInterval(id)
    }

    const id = window.setInterval(() => {
      setFrame((current) => (current + 1) % FRAME_COUNT)
    }, FRAME_MS)
    return () => window.clearInterval(id)
  }, [pose])

  if (pose === 'jumping') {
    const column = frame % jumpColumns
    const row = Math.floor(frame / jumpColumns)

    return (
      <div
        className="absolute left-1/4 z-50 -translate-x-1/2 overflow-hidden"
        style={{
          height: jumpHeight,
          aspectRatio: `${jumpFrameSize.width} / ${jumpFrameSize.height}`,
          bottom: jumpBottom,
        }}
      >
        <img
          src={jumpSprite}
          alt=""
          className="h-[200%] w-[400%] max-w-none"
          style={{ transform: `translate(${-column * 25}%, ${-row * 50}%)` }}
        />
      </div>
    )
  }

  if (pose === 'sad') {
    return (
      <div
        className="absolute z-30 -translate-x-1/2 overflow-hidden"
        style={{
          height: sadHeight,
          aspectRatio: `${sadFrameSize.width} / ${sadFrameSize.height}`,
          bottom: sadBottom,
          left: sadLeft,
        }}
      >
        <img
          src={sadSprite}
          alt=""
          className="h-full max-w-none"
          style={{
            width: sadSheetWidth,
            transform: `translateX(-${(sadFrameOrigins[frame] / sadImageSize.width) * 100}%)`,
          }}
        />
      </div>
    )
  }

  const shiftPercent = pose === 'running' ? 100 : 130
  const sprite = pose === 'running' ? runSprite : idleSprite

  return (
    <div
      className={`absolute left-1/4 z-30 -translate-x-1/2 overflow-hidden ${pose === 'running'
        ? ''
        : 'bottom-[calc(var(--ground-line)-18svh*40/910)] aspect-[980/910]'
        }`}
      style={pose === 'running' ? {
        height: corgiHeight,
        aspectRatio: `${runFrameSize.width} / ${runFrameSize.height}`,
        bottom: runBottom,
      } : { height: corgiHeight }}
    >
      <img
        src={sprite}
        alt=""
        className="h-full w-[200%] max-w-none"
        style={{
          transform: `translateX(-${(frame * shiftPercent) / FRAME_COUNT}%)`,
        }}
      />
    </div>
  )
}
