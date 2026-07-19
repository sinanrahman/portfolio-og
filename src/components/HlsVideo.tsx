import { useEffect, useRef } from 'react'
import Hls from 'hls.js'
import { HLS_VIDEO_SRC } from '../data/content'

interface HlsVideoProps {
  className?: string
  flipped?: boolean
}

export function HlsVideo({ className = '', flipped = false }: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null

    if (Hls.isSupported()) {
      hls = new Hls()
      hls.loadSource(HLS_VIDEO_SRC)
      hls.attachMedia(video)
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_VIDEO_SRC
    }

    return () => {
      hls?.destroy()
    }
  }, [])

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      className={`absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover ${flipped ? 'scale-y-[-1]' : ''} ${className}`}
    />
  )
}
