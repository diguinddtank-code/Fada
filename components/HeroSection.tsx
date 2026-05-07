'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function HeroSection() {
  return (
    <section style={{
      minHeight: '100svh',
      paddingTop: 'var(--header-height)',
      paddingBottom: 'clamp(3rem, 8vw, 5rem)',
      paddingLeft: 'clamp(1.25rem, 4vw, 3rem)',
      paddingRight: 'clamp(1.25rem, 4vw, 3rem)',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      background: 'var(--bg)',
      overflow: 'hidden',
    }}>
      {/* Watermark */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 0,
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(4rem, 14vw, 14rem)',
        fontWeight: 300,
        color: 'var(--dark)',
        opacity: 0.025,
        letterSpacing: '-.02em',
      }}>FADA STUDIO</div>

      {/* Content grid */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: 1440,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
        gap: 'clamp(2rem, 5vw, 5rem)',
        alignItems: 'center',
      }}>

        {/* Left — Text */}
        <div style={{ width: '100%' }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8, delay: .1, ease }}
            style={{
              fontSize: 10,
              letterSpacing: '.3em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: 'clamp(16px, 3vw, 28px)',
            }}
          >
            Nail Bar · Lisboa · Est. 2020
          </motion.p>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: 'clamp(16px, 3vw, 24px)',
          }}>
            {['Unhas que', 'contam', 'histórias.'].map((line, i) => (
              <span key={i} style={{ display: 'block', overflow: 'hidden', paddingBottom: 4 }}>
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: .9, delay: .3 + i * .13, ease }}
                  style={{
                    display: 'block',
                    fontStyle: i === 1 ? 'italic' : 'normal',
                    color: i === 1 ? 'var(--accent-dark)' : 'var(--dark)',
                  }}
                >{line}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8, delay: .6, ease }}
            style={{
              fontSize: 'clamp(14px, 1.5vw, 17px)',
              color: 'var(--mid)',
              lineHeight: 1.7,
              maxWidth: 440,
              marginBottom: 'clamp(28px, 5vw, 48px)',
            }}
          >
            Cuidamos das tuas unhas com precisão artística e produtos premium. Um momento só teu.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8, delay: .75, ease }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 'clamp(28px, 5vw, 48px)',
            }}
          >
            <Link href="https://pt.zappysoftware.com/m/fadastudio" target="_blank" style={{
              fontSize: 11,
              letterSpacing: '.16em',
              textTransform: 'uppercase',
              padding: '16px 36px',
              background: 'var(--dark)',
              color: '#fff',
              textDecoration: 'none',
              transition: 'opacity .3s',
              whiteSpace: 'nowrap',
            }}>Marcar Agora</Link>
            <Link href="/servicos" style={{
              fontSize: 11,
              letterSpacing: '.16em',
              textTransform: 'uppercase',
              padding: '16px 36px',
              background: 'transparent',
              border: '1px solid rgba(26,23,20,.3)',
              color: 'var(--dark)',
              textDecoration: 'none',
              transition: 'all .3s',
              whiteSpace: 'nowrap',
            }}>Ver Serviços</Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .9 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <span style={{ color: 'var(--accent)', fontSize: 14, letterSpacing: 2 }}>★★★★★</span>
            <span style={{ fontSize: 11, color: 'var(--mid)', letterSpacing: '.05em' }}>4.9 · 200+ avaliações Google</span>
          </motion.div>
        </div>

        {/* Right — Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease }}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4/5',
            maxHeight: 'clamp(320px, 60vh, 620px)',
            borderRadius: 'clamp(16px, 3vw, 40px)',
            overflow: 'hidden',
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80"
            alt="Nail art premium Fada Studio"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
            priority
          />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: 'absolute',
          bottom: 'clamp(1.5rem, 4vw, 2.5rem)',
          left: 'clamp(1.25rem, 4vw, 3rem)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          zIndex: 5,
        }}
      >
        <div style={{ width: 40, height: 1, background: 'var(--accent)' }} />
        <span style={{ fontSize: 10, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--mid)' }}>Desliza</span>
      </motion.div>
    </section>
  )
}