import { useState } from 'react'
import background from './assets/background.png'
import clouds from './assets/clouds.png'
import forest from './assets/forest.png'
import ground from './assets/ground.png'
import sun from './assets/sun.png'
import Corgi from './Corgi'
import ParallaxLayer from './ParallaxLayer'

function App() {
  const [isRunning] = useState(false)

  return (
    <div className="h-svh w-full">
      <div
        className="relative h-[50svh] w-full overflow-hidden bg-[#63cbfc]"
        style={{
          ['--ground-height' as string]: 'calc(50svh * 198 / 922)',
          ['--sky-height' as string]: 'calc(50svh * 724 / 922)',
          ['--ground-line' as string]: 'calc(50svh * 150 / 922)',
          ['--forest-bottom' as string]: 'calc(50svh * 83 / 922)',
        }}
      >
        <ParallaxLayer
          src={background}
          className="absolute bottom-[var(--ground-line)] z-0 h-[var(--sky-height)]"
          duration="80s"
          isRunning={isRunning}
        />
        <ParallaxLayer
          src={clouds}
          className="absolute bottom-[var(--ground-height)] z-10 h-[var(--sky-height)]"
          duration="50s"
          isRunning={isRunning}
        />
        <img
          src={sun}
          alt=""
          className="absolute top-[2svh] right-[2svh] z-20 h-[14svh] w-auto max-w-none"
        />
        <ParallaxLayer
          src={forest}
          className="absolute bottom-[var(--forest-bottom)] z-30 h-[var(--sky-height)]"
          duration="30s"
          isRunning={isRunning}
        />
        <ParallaxLayer
          src={ground}
          className="absolute bottom-0 z-40 h-[var(--ground-height)]"
          duration="16s"
          isRunning={isRunning}
        />
        <Corgi isRunning={isRunning} />
      </div>
    </div>
  )
}

export default App
