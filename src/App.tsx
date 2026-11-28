import { useState } from 'react'
import background from './assets/background.png'
import clouds from './assets/clouds.png'
import forest from './assets/forest.png'
import ground from './assets/ground.png'
import sun from './assets/sun.png'
import Corgi from './Corgi.tsx'
import ParallaxLayer from './ParallaxLayer.tsx'

function App() {
  const [isRunning, setIsRunning] = useState(false)

  return (
    <div className="flex h-svh w-full flex-col overflow-hidden">
      <div className="relative h-[50svh] w-full overflow-hidden">
        <ParallaxLayer
          src={background}
          isRunning={isRunning}
          duration="80s"
          className="absolute inset-y-0 left-0 z-0 h-full w-[200%]"
          imageClassName="h-full w-1/2 max-w-none shrink-0 object-cover object-bottom"
        />
        <img
          src={sun}
          alt=""
          className="absolute top-0 right-8 z-[5] w-40"
        />
        <ParallaxLayer
          src={clouds}
          isRunning={isRunning}
          duration="40s"
          className="absolute -top-15 left-0 z-10 w-[200%]"
        />
        <ParallaxLayer
          src={forest}
          isRunning={isRunning}
          duration="22s"
          className="absolute bottom-0 left-0 z-20 w-[200%]"
        />
        <ParallaxLayer
          src={ground}
          isRunning={isRunning}
          duration="12s"
          className="absolute bottom-0 left-0 z-30 w-[200%]"
        />
        <Corgi isRunning={isRunning} />
      </div>
      <div className="flex flex-col items-center gap-4 py-6">
        <h1 className="text-3xl font-semibold tracking-tight">Dog Guessr</h1>
        <button
          type="button"
          onClick={() => setIsRunning((current) => !current)}
          className="rounded-xl bg-amber-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-amber-600"
        >
          {isRunning ? 'Lopeta juoksu' : 'Aloita juoksu'}
        </button>
      </div>
    </div>
  )
}

export default App
