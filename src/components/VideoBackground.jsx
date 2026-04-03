import React, { useEffect, useRef } from 'react'

const HLS_SRC = 'https://stream.mux.com/BuGGTsiXq1T00WUb8qfURrHkTCbhrkfFLSv4uAOZzdhw.m3u8'

export default function VideoBackground({ overlayOpacity = 0.72 }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // If native HLS is supported (Safari), just set src
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SRC
      video.play().catch(() => {})
      return
    }

    // Otherwise use hls.js loaded from CDN via dynamic import workaround
    // We load hls.js via a script tag to avoid bundling issues
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.7/dist/hls.min.js'
    script.onload = () => {
      if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls({
          autoStartLoad: true,
          startLevel: -1,
          maxBufferLength: 30,
        })
        hls.loadSource(HLS_SRC)
        hls.attachMedia(video)
        hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {})
        })
        // cleanup
        video._hls = hls
      }
    }
    document.head.appendChild(script)

    return () => {
      if (video._hls) {
        video._hls.destroy()
        delete video._hls
      }
    }
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `rgba(0,0,0,${overlayOpacity})`,
        }}
      />
    </div>
  )
}
