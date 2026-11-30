type ParallaxLayerProps = {
  src: string
  className: string
  imageClassName?: string
  duration: string
  isRunning: boolean
}

function ParallaxLayer({
  src,
  className,
  imageClassName = 'h-full w-auto max-w-none shrink-0',
  duration,
  isRunning,
}: ParallaxLayerProps) {
  return (
    <div
      className={`flex ${className}`}
      style={{
        animation: `parallax-scroll ${duration} linear infinite`,
        animationPlayState: isRunning ? 'running' : 'paused',
      }}
    >
      <img src={src} alt="" className={imageClassName} />
      <img src={src} alt="" className={imageClassName} aria-hidden />
    </div>
  )
}

export default ParallaxLayer
