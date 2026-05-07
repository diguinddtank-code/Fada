'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export function FloatingButton() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: .5, ease: [0.16,1,.3,1] }}
          style={{ zIndex: 'var(--z-header)' }}
          className="fixed bottom-[24px] right-[24px] md:bottom-[32px] md:right-[32px]"
        >
          <Link href="https://pt.zappysoftware.com/m/fadastudio" target="_blank" style={{
            fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase',
            padding: '14px 24px', background: 'var(--dark)', color: '#fff',
            textDecoration: 'none', display: 'block', transition: 'background .3s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-dark)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--dark)'}
          >✦ Marcar</Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
