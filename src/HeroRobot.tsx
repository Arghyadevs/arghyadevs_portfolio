import { useEffect, useRef, useState, type RefObject } from 'react'
import './hero-robot.css'

const poster = `${import.meta.env.BASE_URL}assets/hero-robot.webp`

export default function HeroRobot({ pointerArea }: { pointerArea: RefObject<HTMLDivElement> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!canvas.current || !pointerArea.current || !('ResizeObserver' in window) || !('IntersectionObserver' in window)) return
    const surface = canvas.current
    const area = pointerArea.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup: (() => void) | undefined
    let generation = 0
    let visible = false

    function stop() {
      generation++
      cleanup?.()
      cleanup = undefined
      setReady(false)
    }

    async function start() {
      if (!visible || motion.matches || cleanup) return
      const current = ++generation
      try {
        const { mountRobot } = await import('./robotScene')
        if (generation !== current) return
        cleanup = mountRobot(surface, area)
        setReady(true)
      } catch {
        // The poster stays visible when WebGL is unavailable.
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) void start()
    })
    observer.observe(surface)

    function changeMotion() {
      if (motion.matches) stop()
      else void start()
    }
    function loseContext(event: Event) {
      event.preventDefault()
      stop()
    }
    function restoreContext() {
      void start()
    }

    motion.addEventListener('change', changeMotion)
    surface.addEventListener('webglcontextlost', loseContext)
    surface.addEventListener('webglcontextrestored', restoreContext)
    return () => {
      generation++
      cleanup?.()
      observer.disconnect()
      motion.removeEventListener('change', changeMotion)
      surface.removeEventListener('webglcontextlost', loseContext)
      surface.removeEventListener('webglcontextrestored', restoreContext)
    }
  }, [pointerArea])

  return (
    <div className="hero-robot" data-ready={ready} aria-hidden="true">
      <span className="robot-orbit" />
      <span className="robot-platform" />
      <img className="robot-poster" src={poster} alt="" width="512" height="512" draggable={false} />
      <canvas className="robot-canvas" ref={canvas} />
    </div>
  )
}
