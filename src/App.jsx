import { useState, useCallback, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

const TOUCH_RUN_AWAY_RADIUS = 100

function App() {
  const [showResponse, setShowResponse] = useState(false)
  const [nejPosition, setNejPosition] = useState(null)
  const nejButtonRef = useRef(null)

  const moveNej = useCallback(() => {
    const padding = 60
    const maxX = window.innerWidth - 120
    const maxY = window.innerHeight - 80
    setNejPosition({
      x: padding + Math.random() * Math.max(0, maxX - padding * 2),
      y: padding + Math.random() * Math.max(0, maxY - padding * 2),
    })
  }, [])

  const handleJaClick = () => setShowResponse(true)

  const handleNejHover = moveNej

  const handleNejTouchStart = (e) => {
    e.preventDefault()
    moveNej()
  }

  // On mobile: run away when finger gets close (touchmove/touchstart anywhere)
  useEffect(() => {
    const checkTouchNearButton = (clientX, clientY) => {
      const el = nejButtonRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = clientX - cx
      const dy = clientY - cy
      if (dx * dx + dy * dy < TOUCH_RUN_AWAY_RADIUS * TOUCH_RUN_AWAY_RADIUS) moveNej()
    }

    const onTouch = (e) => {
      if (e.touches.length) checkTouchNearButton(e.touches[0].clientX, e.touches[0].clientY)
    }

    document.addEventListener('touchmove', onTouch, { passive: true })
    document.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      document.removeEventListener('touchmove', onTouch)
      document.removeEventListener('touchstart', onTouch)
    }
  }, [moveNej])

  // Absurd celebration when she says Ja
  useEffect(() => {
    if (!showResponse) return

    const duration = 4000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#c41e3a', '#e8a0a8', '#fff5f6', '#8b1538'],
      })
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#c41e3a', '#e8a0a8', '#fff5f6', '#8b1538'],
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    const t1 = setTimeout(() => {
      confetti({ particleCount: 80, spread: 100, origin: { y: 0.6 } })
    }, 150)
    const t2 = setTimeout(() => {
      confetti({ particleCount: 60, angle: 60, spread: 70, origin: { x: 0.5, y: 0.8 } })
    }, 400)
    const t3 = setTimeout(() => {
      confetti({ particleCount: 100, spread: 120, origin: { x: 0.5, y: 0.5 } })
    }, 800)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [showResponse])

  return (
    <div className="page">
      <div className="hearts-bg" aria-hidden="true">
        {[...Array(12)].map((_, i) => (
          <span key={i} className="heart-float" style={{ '--i': i }}>❤</span>
        ))}
      </div>

      <main className="card">
        <p className="question">
          Hej Ellinor, vill du bli min valentine 2026 och livet ut?
        </p>

        <div className="buttons">
          <button
            type="button"
            className="btn btn-ja"
            onClick={handleJaClick}
          >
            Ja
          </button>

          <button
            ref={nejButtonRef}
            type="button"
            className="btn btn-nej"
            style={
              nejPosition
                ? { position: 'fixed', left: nejPosition.x, top: nejPosition.y }
                : undefined
            }
            onMouseEnter={handleNejHover}
            onTouchStart={handleNejTouchStart}
          >
            Nej
          </button>
        </div>
      </main>

      {showResponse && (
        <div className="overlay overlay-celebration" onClick={() => setShowResponse(false)}>
          <div className="celebration-hearts" aria-hidden="true">
            {[...Array(40)].map((_, i) => {
              const angle = (i / 40) * Math.PI * 2
              const r = 60 + (i % 5) * 25
              const tx = Math.cos(angle) * r
              const ty = Math.sin(angle) * r
              return (
                <span
                  key={i}
                  className="celebration-heart"
                  style={{ '--i': i, '--tx': `${tx}px`, '--ty': `${ty}px` }}
                >
                  ❤
                </span>
              )
            })}
          </div>
          <div className="celebration-sparkles" aria-hidden="true">
            {[...Array(24)].map((_, i) => (
              <span key={i} className="sparkle" style={{ '--i': i }}>✦</span>
            ))}
          </div>
          <div className="modal modal-celebration" onClick={(e) => e.stopPropagation()}>
            <p className="modal-text modal-text-bounce">Förväntade mig inget annat</p>
            <p className="modal-subtext">❤️ 🎉 ❤️</p>
            <button
              type="button"
              className="btn btn-ja btn-close"
              onClick={() => setShowResponse(false)}
            >
              Stäng
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
