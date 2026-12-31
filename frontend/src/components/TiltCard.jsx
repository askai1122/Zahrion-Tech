import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// 3D tilt-on-hover wrapper. Pure progressive enhancement: renders a normal block on the server and on touch devices.
export default function TiltCard({ children, className = '', max = 9, ...rest }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 220, damping: 20 })
  const sy = useSpring(py, { stiffness: 220, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const glareX = useTransform(sx, v => `${v * 100}%`)
  const glareY = useTransform(sy, v => `${v * 100}%`)

  const onMove = e => {
    if (e.pointerType === 'touch' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { px.set(0.5); py.set(0.5) }

  return (
    <div className="tilt-scene">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`tilt-card relative ${className}`}
        {...rest}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.14), transparent 55%)`) }}
        />
      </motion.div>
    </div>
  )
}
