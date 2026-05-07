'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const POSTS = [
  'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&q=80',
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&q=80',
  'https://images.unsplash.com/photo-1595868625902-6014457a41ea?w=400&q=80',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
  'https://images.unsplash.com/photo-1589718485293-27ccca388d75?w=400&q=80',
  'https://images.unsplash.com/photo-1602492987167-96a8ee52df53?w=400&q=80'
]

export function SomosFadaSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      style={{
        width: '100%',
        backgroundColor: 'var(--dark)',
        paddingTop: 'clamp(5rem, 10vw, 8rem)',
        paddingBottom: 'clamp(5rem, 10vw, 8rem)',
        overflow: 'hidden'
      }}
    >
      <div 
        ref={ref}
        style={{
          width: '100%',
          maxWidth: 1440,
          margin: '0 auto',
          paddingLeft: 'clamp(1.25rem, 4vw, 3rem)',
          paddingRight: 'clamp(1.25rem, 4vw, 3rem)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}
        >
          <img 
            src="https://www.fadastudio.pt/images/logo-white-demo.png" 
            alt="Fada Studio Logo"
            style={{ height: 'clamp(48px, 6vw, 72px)', width: 'auto', display: 'block' }} 
          />
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: '10px',
            letterSpacing: '.35em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '1rem',
            textAlign: 'center'
          }}
        >
          CAMPANHA
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4rem, 12vw, 10rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#FAF8F5',
            lineHeight: 1,
            textAlign: 'center',
            margin: 0
          }}
        >
          #SomosFada
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(14px, 1.5vw, 17px)',
            color: 'rgba(250,248,245,0.55)',
            maxWidth: 480,
            margin: 'clamp(1rem, 2vw, 1.5rem) auto 0',
            textAlign: 'center',
            lineHeight: 1.6
          }}
        >
          Partilha o teu momento. Marca-nos nas tuas fotos.
        </motion.p>

        {/* Grid cards */}
        <div 
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
            gap: 'clamp(8px, 1.5vw, 16px)',
            marginTop: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          {POSTS.map((imgUrl, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 + (i * 0.05), ease: [0.16, 1, 0.3, 1] }}
              className="group"
              style={{
                position: 'relative',
                aspectRatio: '1/1',
                borderRadius: 'clamp(8px, 1.5vw, 16px)',
                overflow: 'hidden',
                border: '1px solid rgba(250,248,245,0.06)'
              }}
            >
              <Image 
                src={imgUrl} 
                alt="Unhas Fada Studio" 
                fill 
                style={{ objectFit: 'cover' }} 
              />
              
              <div 
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(26,23,20,0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1rem',
                  textAlign: 'center'
                }}
              >
                <span 
                  style={{
                    color: '#FAF8F5',
                    fontSize: '11px',
                    letterSpacing: '.2em',
                    textTransform: 'uppercase'
                  }}
                >
                  #SomosFada
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider above CTA */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={inView ? { opacity: 1, height: 'clamp(40px, 5vw, 60px)' } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
            margin: '0 auto clamp(1.5rem, 3vw, 2rem)',
            marginTop: 'clamp(2.5rem, 5vw, 4rem)',
            display: 'block'
          }}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <a 
            href="https://www.instagram.com/fadastudio.pt" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity duration-300"
            style={{
              fontSize: '12px',
              letterSpacing: '.25em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            ✦ Partilha no Instagram →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
