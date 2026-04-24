import { useEffect, useRef } from 'react'

export function AbstractVisual() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const dots: HTMLDivElement[] = []
    for (let i = 0; i < 30; i++) {
      const dot = document.createElement('div')
      const size = Math.random() * 2 + 1
      dot.className = 'absolute rounded-full bg-white/40'
      dot.style.width = `${size}px`
      dot.style.height = `${size}px`
      dot.style.left = `${Math.random() * 100}%`
      dot.style.top = `${Math.random() * 100}%`
      dot.style.opacity = `${Math.random() * 0.5 + 0.1}`
      container.appendChild(dot)
      dots.push(dot)
    }

    return () => {
      dots.forEach((d) => d.remove())
    }
  }, [])

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[500px] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,250,240,0.25) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* 3D Perspective container */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        {/* Bottom platform */}
        <div
          className="absolute bottom-[18%] left-1/2 -translate-x-1/2 w-[320px] h-[320px] border border-white/10"
          style={{
            transform: 'translateX(-50%) rotateX(65deg) rotateZ(45deg)',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 60%)',
            boxShadow: '0 0 60px rgba(255,250,240,0.05), inset 0 0 40px rgba(255,250,240,0.02)',
          }}
        >
          {/* Concentric circles on platform */}
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]"
              style={{
                width: `${i * 18}%`,
                height: `${i * 18}%`,
              }}
            />
          ))}
        </div>

        {/* Top floating plane */}
        <div
          className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[280px] h-[280px] border border-white/10"
          style={{
            transform: 'translateX(-50%) rotateX(60deg) rotateZ(-15deg)',
            background: 'linear-gradient(225deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
            boxShadow: '0 0 40px rgba(255,250,240,0.04)',
          }}
        />

        {/* Middle plane */}
        <div
          className="absolute top-[32%] left-[55%] w-[200px] h-[200px] border border-white/[0.06]"
          style={{
            transform: 'translateX(-50%) rotateX(70deg) rotateZ(30deg)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 70%)',
          }}
        />

        {/* Central beam */}
        <div
          className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[1.5px] h-[65%]"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(255,250,240,0.9) 20%, rgba(255,250,240,0.6) 60%, transparent 100%)',
            boxShadow: '0 0 20px rgba(255,250,240,0.3), 0 0 60px rgba(255,250,240,0.1)',
          }}
        />

        {/* Central glow core */}
        <div
          className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#fafaf9]"
          style={{
            boxShadow: '0 0 30px 10px rgba(255,250,240,0.4), 0 0 80px 30px rgba(255,250,240,0.15)',
          }}
        />
      </div>

      {/* Edge label */}
      <div className="absolute bottom-10 right-0 flex items-center gap-2 text-xs text-moon-muted tracking-wide">
        <span className="w-6 h-px bg-white/20" />
        <span>core system</span>
      </div>
    </div>
  )
}
