'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Serviços', href: '/servicos' },
    { label: 'Lookbook', href: '/lookbook' },
    { label: 'Estúdio', href: '/estudio' },
    { label: 'Marcação', href: '/marcacao' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          background: scrolled ? 'rgba(250,248,245,0.95)' : 'var(--bg)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,168,130,0.2)' : '1px solid transparent',
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        <div style={{
          width: '100%',
          maxWidth: 1440,
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 4vw, 3rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Image
              src="https://www.fadastudio.pt/images/logo-white-demo@2x.png"
              alt="Fada Studio"
              width={120}
              height={48}
              style={{
                width: 'auto',
                height: 'clamp(36px, 5vw, 48px)',
                objectFit: 'contain',
                filter: 'brightness(0.15)',
              }}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hide-mobile" style={{
            display: 'flex',
            gap: 'clamp(1.25rem, 2.5vw, 2.5rem)',
            listStyle: 'none',
            alignItems: 'center',
            margin: 0, padding: 0,
            flex: 1,
            justifyContent: 'center',
          }}>
            {navLinks.map(l => (
              <li key={l.href}>
                <Link href={l.href} style={{
                  fontSize: 11,
                  letterSpacing: '.18em',
                  textTransform: 'uppercase',
                  color: 'var(--dark)',
                  textDecoration: 'none',
                  opacity: .65,
                  transition: 'opacity .3s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '.65')}
                >{l.label}</Link>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <Link
            href="https://pt.zappysoftware.com/m/fadastudio"
            target="_blank"
            className="hide-mobile"
            style={{
              fontSize: 11,
              letterSpacing: '.18em',
              textTransform: 'uppercase',
              padding: '10px 22px',
              border: '1px solid var(--dark)',
              color: 'var(--dark)',
              textDecoration: 'none',
              transition: 'background .3s, color .3s',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--dark)'; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--dark)' }}
          >Marcar Agora</Link>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="show-mobile"
            aria-label="Menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 5,
              padding: 8,
              flexShrink: 0,
              zIndex: 2001,
              position: 'relative',
            }}
          >
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} style={{ display: 'block', width: 24, height: 1.5, background: menuOpen ? '#FAF8F5' : 'var(--dark)', borderRadius: 2 }} />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} style={{ display: 'block', width: 18, height: 1.5, background: 'var(--dark)', borderRadius: 2 }} />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} style={{ display: 'block', width: 24, height: 1.5, background: menuOpen ? '#FAF8F5' : 'var(--dark)', borderRadius: 2 }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'var(--dark)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '80px clamp(1.5rem, 8vw, 3rem) 48px',
            }}
          >
            {navLinks.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.2 }}
              >
                <Link href={l.href} onClick={() => setMenuOpen(false)} style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 10vw, 4.5rem)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  color: '#FAF8F5',
                  textDecoration: 'none',
                  display: 'block',
                  marginBottom: 12,
                  lineHeight: 1.2,
                }}>
                  <span style={{
                    fontSize: 12,
                    color: 'var(--accent)',
                    letterSpacing: '.2em',
                    fontStyle: 'normal',
                    fontFamily: 'DM Sans, sans-serif',
                    marginRight: 16,
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="https://pt.zappysoftware.com/m/fadastudio"
              target="_blank"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                marginTop: 40,
                fontSize: 12,
                letterSpacing: '.2em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                textDecoration: 'none',
              }}
            >✦ Marcar Agora →</motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}