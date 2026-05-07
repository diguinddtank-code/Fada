'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const services = [
  { num: '01', name: 'Manicure Gel', dur: '45 min', price: 'A partir de €25', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80' },
  { num: '02', name: 'Nail Art', dur: '1h 15 min', price: 'A partir de €35', img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&q=80' },
  { num: '03', name: 'Pedicure Spa', dur: '50 min', price: 'A partir de €30', img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=80' },
  { num: '04', name: 'Semi-Permanente', dur: '40 min', price: 'A partir de €28', img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&q=80' },
]

function ServiceCard({ svc, delay }: any) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="card-hover w-full sm:w-auto bg-[#fff] overflow-hidden relative"
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(26,23,20,.08)' }}
    >
      <div className="overflow-hidden aspect-[3/4] w-full">
        <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: .7, ease: [0.16,1,.3,1] }} className="w-full h-full">
          <Image src={svc.img} alt={svc.name} width={400} height={533} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </motion.div>
      </div>
      <div className="p-[20px_20px_24px] md:p-[24px_22px_28px]">
        <p className="text-[10px] tracking-[.3em] text-[var(--accent)] mb-[8px]">{svc.num}</p>
        <p className="text-[20px] md:text-[22px] font-[300] mb-[4px]" style={{ fontFamily: 'var(--font-display)' }}>{svc.name}</p>
        <p className="text-[11px] md:text-[12px] text-[var(--mid)] mb-[14px] tracking-[.05em]">{svc.dur}</p>
        <p className="text-[18px] md:text-[20px] text-[var(--accent-dark)]" style={{ fontFamily: 'var(--font-display)' }}>{svc.price}</p>
      </div>
    </motion.div>
  )
}

export function ServicesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <section className="bg-[var(--bg)] py-[clamp(5rem,10vw,8rem)] w-full">
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
      <div ref={ref} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-[40px] md:mb-[64px] gap-6">
        <div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7 }}
            className="text-[10px] tracking-[.35em] uppercase text-[var(--accent)] mb-[16px] md:mb-[20px]">Tratamentos</motion.p>
          <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .7, delay: .1 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px,5vw,68px)', fontWeight: 300, lineHeight: 1.08 }}>
            O que fazemos <br className="block md:hidden"/> <em style={{ fontStyle: 'italic', color: 'var(--accent-dark)' }}>melhor.</em>
          </motion.h2>
        </div>
        <Link href="/servicos" className="text-[12px] tracking-[.2em] uppercase text-[var(--dark)] no-underline border-b border-[var(--accent)] pb-[4px]">Ver todos →</Link>
      </div>
      <div className="grid gap-[clamp(1.5rem,4vw,2.5rem)]" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
        {services.map((s, i) => <ServiceCard key={s.num} svc={s} delay={i * .08} />)}
      </div>
      </div>
    </section>
  )
}
