'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function Reveal({ children, delay = 0, className = '' }: any) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .8, delay, ease: [0.16, 1, 0.3, 1] }}
    >{children}</motion.div>
  )
}

export function AboutSection() {
  return (
    <section className="bg-[var(--bg2)] py-[clamp(5rem,10vw,8.75rem)] w-full overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(3rem,8vw,6.25rem)] items-center" style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
      <Reveal className="order-2 md:order-1 relative mt-[10px] md:mt-0">
        <div className="relative max-w-[440px] w-full mx-auto md:max-w-none md:ml-auto">
          <div className="relative overflow-hidden mx-auto md:ml-auto md:mr-4" style={{
            width: '100%', maxWidth: '380px', aspectRatio: '4/5',
            borderRadius: 'clamp(2rem, 10vw, 12rem) clamp(1rem, 4vw, 2rem) clamp(2rem, 10vw, 12rem) clamp(1rem, 4vw, 2rem)',
            boxShadow: '0 24px 48px rgba(26,23,20,0.06)'
          }}>
            <Image
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
              alt="Mãos cuidadas"
              fill style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="text-[12px] md:text-[13px] right-[clamp(0.5rem,2vw,2rem)] bottom-[-20px] md:-bottom-8 max-w-[160px] md:max-w-[200px]" style={{
            position: 'absolute',
            zIndex: 'var(--z-content)',
            background: 'var(--dark)', color: '#fff',
            padding: 'clamp(1.25rem, 3vw, 1.75rem)',
            borderRadius: 'clamp(1rem, 4vw, 3rem) clamp(0.5rem, 2vw, 1rem) clamp(1rem, 4vw, 3rem) clamp(0.5rem, 2vw, 1rem)',
            boxShadow: '0 16px 32px rgba(26,23,20,0.12)',
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            lineHeight: 1.6,
          }}>
            &quot;Arte que nasce do cuidado genuíno.&quot;
          </div>
        </div>
      </Reveal>

      <div className="order-1 md:order-2 text-center md:text-left flex flex-col items-center md:items-start">
        <Reveal><p className="text-[10px] tracking-[.35em] uppercase text-[var(--accent)] mb-[16px] md:mb-[20px]">Sobre Nós</p></Reveal>
        <Reveal delay={.1}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px,5vw,68px)',
            fontWeight: 300, lineHeight: 1.08, marginBottom: '24px',
          }}>
            Não fazemos unhas.<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent-dark)' }}>Cuidamos delas.</em>
          </h2>
        </Reveal>
        <Reveal delay={.2}>
          <p className="text-[15px] md:text-[16px] text-[var(--mid)] leading-[1.7] md:leading-[1.8] mb-[32px] md:mb-[40px] max-w-[440px]">
            O Fada Studio nasceu da paixão pela nail art e pelo cuidado genuíno. Cada visita é uma experiência — um momento teu, onde a beleza começa pela saúde das tuas unhas.
          </p>
        </Reveal>
        <Reveal delay={.3}>
          <div className="flex flex-col gap-[14px] md:gap-[16px] mb-[40px] md:mb-[44px] text-left">
            {['Produtos 100% seguros e premium', 'Técnicas certificadas e atualizadas', 'Ambiente acolhedor e íntimo'].map(v => (
              <div key={v} className="flex items-center gap-[12px] md:gap-[14px] text-[13px] md:text-[14px]">
                <div style={{ width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%', flexShrink: 0 }} />
                {v}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={.4}>
          <Link href="/estudio" className="text-[12px] tracking-[.2em] uppercase text-[var(--dark)] no-underline inline-flex items-center gap-[10px] pb-[4px] border-b border-[var(--accent)] transition-all duration-300"
          onMouseEnter={e => e.currentTarget.style.gap = '18px'}
          onMouseLeave={e => e.currentTarget.style.gap = '10px'}
          >Conhecer o Estúdio →</Link>
        </Reveal>
      </div>
      </div>
    </section>
  )
}
