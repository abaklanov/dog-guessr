import { useCallback, useEffect, useState } from 'react'
import background from './assets/background.png'
import clouds from './assets/clouds.png'
import forest from './assets/forest.png'
import ground from './assets/ground.png'
import sun from './assets/sun.png'
import { Barrier } from './Barrier'
import { Corgi, jumpDurationMs, sadDurationMs, type CorgiPose } from './Corgi'
import ParallaxLayer from './ParallaxLayer'
import { QuizArea } from './QuizArea'

const skyStripSize = { width: 2172, height: 724 }
const groundSize = { width: 2168, height: 198 }
const sceneHeight = skyStripSize.height + groundSize.height
const stageHeight = '50svh'
const groundGapOverlap = 0.1
const skyColor = '#63cbfc'
const underlayColor = '#f4f0e6'

const grassLineFromBottom = 150
const forestBottomOffset = 83

const sceneSpan = (span: number) =>
  `${stageHeight} * ${span} / ${sceneHeight}`

const groundStripHeight = `calc(${sceneSpan(groundSize.height)})`
const skyStripHeight = `calc(${sceneSpan(skyStripSize.height)})`
const skyTileWidth = `calc(${sceneSpan(skyStripSize.width)})`
const groundTileWidth = `calc(${sceneSpan(groundSize.width)})`
const underlayTop = `calc(${stageHeight} - ${sceneSpan(groundSize.height)} * ${groundGapOverlap})`
const grassLine = `calc(${sceneSpan(grassLineFromBottom)})`
const forestBottom = `calc(${sceneSpan(forestBottomOffset)})`

function App() {
  const [pose, setPose] = useState<CorgiPose>('idle')
  const [showBarrier, setShowBarrier] = useState(false)
  const [approachId, setApproachId] = useState(0)
  const [asking, setAsking] = useState(false)
  const isRunning = pose === 'running'

  const beginApproach = useCallback(() => {
    setAsking(false)
    setPose('running')
    setShowBarrier(true)
    setApproachId((current) => current + 1)
  }, [])

  useEffect(() => {
    if (pose !== 'jumping' && pose !== 'sad') return
    const delay = pose === 'sad' ? sadDurationMs : jumpDurationMs
    const id = window.setTimeout(beginApproach, delay)
    return () => window.clearTimeout(id)
  }, [pose, beginApproach])

  return (
    <div
      className="relative flex h-svh w-full flex-col"
      style={{ backgroundColor: skyColor }}
    >
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ top: underlayTop, backgroundColor: underlayColor }}
      />
      <div
        className="relative z-10 w-full overflow-hidden"
        style={{
          height: stageHeight,
          ['--ground-height' as string]: groundStripHeight,
          ['--sky-height' as string]: skyStripHeight,
          ['--ground-line' as string]: grassLine,
          ['--forest-bottom' as string]: forestBottom,
        }}
      >
        <ParallaxLayer
          src={background}
          className="bottom-[var(--ground-line)] z-0 h-[var(--sky-height)]"
          duration="80s"
          isRunning={isRunning}
          tileWidth={skyTileWidth}
        />
        <ParallaxLayer
          src={clouds}
          className="bottom-[var(--ground-height)] z-10 h-[var(--sky-height)]"
          duration="50s"
          isRunning={isRunning}
          tileWidth={skyTileWidth}
        />
        <img
          src={sun}
          alt=""
          className="absolute top-[2svh] right-[2svh] z-20 h-[14svh] w-auto max-w-none"
        />
        <ParallaxLayer
          src={forest}
          className="bottom-[var(--forest-bottom)] z-30 h-[var(--sky-height)]"
          duration="30s"
          isRunning={isRunning}
          tileWidth={skyTileWidth}
        />
        <ParallaxLayer
          src={ground}
          className="bottom-0 z-40 h-[var(--ground-height)]"
          duration="16s"
          isRunning={isRunning}
          tileWidth={groundTileWidth}
        />
        <Corgi pose={pose} />
        {showBarrier ? (
          <Barrier key={approachId} onReach={() => {
            setPose('idle')
            setAsking(true)
          }} />
        ) : null}
      </div>
      <QuizArea
        asking={asking}
        onStart={beginApproach}
        onAnswer={(correct) => {
          setAsking(false)
          setPose(correct ? 'jumping' : 'sad')
        }}
      />
    </div>
  )
}

export default App
