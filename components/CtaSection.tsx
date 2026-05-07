'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export function CtaSection() {
  return (
    <section className="bg-[var(--dark)] text-center py-[clamp(5rem,10vw,8.75rem)] relative overflow-hidden w-full">
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)', position: 'relative', zIndex: 'var(--z-base)' }}>
      {/* Decorative ✦ */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-[clamp(150px,25vw,320px)]" style={{
        color: 'rgba(196,168,130,.04)',
        fontFamily: 'serif', lineHeight: 1,
      }}>✦</div>

      <motion.span
        whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }}
        style={{ color: 'var(--accent)', fontSize: 20, display: 'block', marginBottom: 32, opacity: .7 }}
      >✦</motion.span>

      <motion.h2
        whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 36 }}
        viewport={{ once: true }} transition={{ duration: .8, ease: [0.16,1,.3,1] }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(44px,7vw,96px)',
          fontWeight: 300, fontStyle: 'italic',
          color: '#FAF8F5', lineHeight: 1.05, marginBottom: 24,
        }}
        className="px-[20px] md:px-0"
      >Pronta para o teu<br />próximo look?</motion.h2>

      <motion.p
        whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }}
        viewport={{ once: true }} transition={{ duration: .7, delay: .15 }}
        className="text-[15px] md:text-[17px] text-[rgba(250,248,245,.6)] mb-[40px] md:mb-[52px] tracking-[.04em] px-4 md:px-0"
      >Marca a tua visita online em poucos segundos.</motion.p>

      <motion.div
        whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }}
        viewport={{ once: true }} transition={{ duration: .7, delay: .25 }}
        className="w-full flex justify-center"
      >
        <Link href="https://pt.zappysoftware.com/m/fadastudio" target="_blank" className="px-[36px] py-[18px] md:px-[52px] md:py-[20px] w-full sm:w-auto inline-block text-center" style={{
          fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase',
          background: 'var(--accent)', color: 'var(--dark)',
          textDecoration: 'none', transition: 'background .3s, color .3s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-dark)'; e.currentTarget.style.color = '#fff' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.color = 'var(--dark)' }}
        >Marcar Agora</Link>
      </motion.div>

      <motion.a
        href="https://wa.me/351928116651" target="_blank"
        whileInView={{ opacity: 1 }} initial={{ opacity: 0 }}
        viewport={{ once: true }} transition={{ delay: .4 }}
        style={{
          display: 'block', marginTop: 32, fontSize: 12,
          color: 'rgba(250,248,245,.35)', letterSpacing: '.12em',
          textDecoration: 'none', transition: 'color .3s',
        }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(250,248,245,.35)'}
      >↗ Ou fala connosco no WhatsApp · +351 928 116 651</motion.a>
      </div>
    </section>
  )
}
