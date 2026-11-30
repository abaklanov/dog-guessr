import { useState } from 'react'
import background from './assets/background.png'
import clouds from './assets/clouds.png'
import forest from './assets/forest.png'
import ground from './assets/ground.png'
import sun from './assets/sun.png'
import Corgi from './Corgi'
import ParallaxLayer from './ParallaxLayer'

const skyStripSize = { width: 2172, height: 724 }
const groundSize = { width: 2168, height: 198 }
const sceneHeight = skyStripSize.height + groundSize.height

const stripHeight = (imageHeight: number) =>
  `calc(50svh * ${imageHeight} / ${sceneHeight})`

const tileWidth = (imageWidth: number) =>
  `calc(50svh * ${imageWidth} / ${sceneHeight})`

const skyTileWidth = tileWidth(skyStripSize.width)
const groundTileWidth = tileWidth(groundSize.width)

function App() {
  const [isRunning] = useState(false)

  return (
    <div className="h-svh w-full">
      <div
        className="relative h-[50svh] w-full overflow-hidden bg-[#63cbfc]"
        style={{
          ['--ground-height' as string]: stripHeight(groundSize.height),
          ['--sky-height' as string]: stripHeight(skyStripSize.height),
          ['--ground-line' as string]: `calc(50svh * 150 / ${sceneHeight})`,
          ['--forest-bottom' as string]: `calc(50svh * 83 / ${sceneHeight})`,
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
        <Corgi isRunning={isRunning} />
      </div>
    </div>
  )
}

export default App
