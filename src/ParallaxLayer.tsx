type ParallaxLayerProps = {
  src: string
  className: string
  duration: string
  isRunning: boolean
  tileWidth: string
}

function ParallaxLayer({
  src,
  className,
  duration,
  isRunning,
  tileWidth,
}: ParallaxLayerProps) {
  return (
    <div
      className={`absolute left-0 w-full ${className}`}
      style={{
        backgroundImage: `url(${src})`,
        backgroundRepeat: 'repeat-x',
        backgroundSize: 'auto 100%',
        ['--tile-width' as string]: tileWidth,
        animation: `parallax-scroll ${duration} linear infinite`,
        animationPlayState: isRunning ? 'running' : 'paused',
      }}
    />
  )
}

export default ParallaxLayer
