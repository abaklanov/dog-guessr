import { useEffect, useRef } from 'react'

type PreloadedPhotoProps = {
  src: string
  onReady: (src: string) => void
  onError: () => void
}

export function PreloadedPhoto({ src, onReady, onError }: PreloadedPhotoProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const onReadyRef = useRef(onReady)
  const onErrorRef = useRef(onError)
  onReadyRef.current = onReady
  onErrorRef.current = onError

  useEffect(() => {
    const image = imageRef.current
    if (!image) return
    const handleLoad = () => onReadyRef.current(src)
    const handleError = () => onErrorRef.current()
    if (image.complete && image.naturalWidth > 0) {
      handleLoad()
      return
    }
    image.addEventListener('load', handleLoad)
    image.addEventListener('error', handleError)
    return () => {
      image.removeEventListener('load', handleLoad)
      image.removeEventListener('error', handleError)
    }
  }, [src])

  return (
    <img
      ref={imageRef}
      src={src}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute h-px w-px opacity-0"
    />
  )
}
