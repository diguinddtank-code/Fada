'use client'
import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const photos = [
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=75',
  'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=75',
  'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=75',
  'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=75',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=75',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=75&sat=-20',
]

export function LookbookSection() {
  const [lb, setLb] = useState<string | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-[var(--bg2)] pt-[clamp(5rem,10vw,7.5rem)] pb-[clamp(3.75rem,8vw,6.25rem)] w-full">
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
      <div ref={ref} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-[40px] md:mb-[52px] gap-6">
        <div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }}
            style={{ fontSize: 10, letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 20 }}>Lookbook</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7, delay: .1 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,5.5vw,68px)', fontWeight: 300, lineHeight: 1.08 }}>
            Arte nas pontas<br /><em style={{ fontStyle: 'italic', color: 'var(--accent-dark)' }}>dos dedos.</em>
          </motion.h2>
        </div>
        <Link href="https://www.instagram.com/fadastudio.pt/" target="_blank" style={{ fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--dark)', textDecoration: 'none', borderBottom: '1px solid var(--accent)', paddingBottom: 4 }}>Ver Instagram →</Link>
      </div>

      {/* Masonry */}
      <div className="columns-2 md:columns-3 gap-2">
        {photos.map((src, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6, delay: i * .07, ease: [0.16,1,.3,1] }}
            onClick={() => setLb(src)}
            className="card-hover break-inside-avoid mb-2 overflow-hidden relative"
          >
            <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: .6 }}>
              <Image src={src} alt={`Nail art ${i+1}`} width={400} height={i % 2 === 0 ? 533 : 400} style={{ width: '100%', display: 'block' }} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              style={{
                position: 'absolute', inset: 0,
                background: 'rgba(26,23,20,.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <div style={{
                width: 40, height: 40, border: '1px solid rgba(255,255,255,.6)',
                borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: '#fff', fontSize: 20,
              }}>+</div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {lb && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLb(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(26,23,20,.95)',
            zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <button onClick={() => setLb(null)} style={{
            position: 'absolute', top: 28, right: 36,
            color: 'rgba(250,248,245,.6)', fontSize: 28,
            background: 'none', border: 'none', cursor: 'pointer',
          }}>✕</button>
          <Image src={lb} alt="Lookbook" width={800} height={1000} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain' }} />
        </motion.div>
      )}
      </div>
    </section>
  )
}
