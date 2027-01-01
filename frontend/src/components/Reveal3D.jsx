import { motion } from 'framer-motion'

// Scroll-triggered 3D entrance: card tilts up out of the page into place.
export default function Reveal3D({ children, delay = 0, className = '', from = 'bottom', ...rest }) {
  const rotateY = from === 'left' ? -22 : from === 'right' ? 22 : 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: from === 'bottom' ? 22 : 0, rotateY, scale: 0.94, transformPerspective: 1000 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
