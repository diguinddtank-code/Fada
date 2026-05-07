'use client'
import { motion } from 'framer-motion'

const reviews = [
  { text: 'Fiquei absolutamente encantada! A manicure foi impecável e o ambiente é delicioso. Vou definitivamente voltar!', name: 'Sofia M.', info: 'cliente há 2 anos' },
  { text: 'A nail art que pedi saiu exatamente como eu queria. Profissionalismo e atenção ao detalhe de excelência.', name: 'Beatriz L.', info: 'novembro 2024' },
  { text: 'Vim por recomendação e não me arrependo nada. Serviço de luxo a preço muito justo. Recomendo a todas!', name: 'Mariana C.', info: 'outubro 2024' },
]

export function ReviewsSection() {
  return (
    <section className="py-[clamp(5rem,10vw,7.5rem)] bg-[var(--bg)] w-full">
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
      <div style={{ textAlign: 'center', marginBottom: 64 }}>
        <motion.p whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ duration: .7 }}
          style={{ fontSize: 10, letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 12 }}>Avaliações</motion.p>
        <motion.h2 whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 24 }} viewport={{ once: true }} transition={{ duration: .7, delay: .1 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,5vw,64px)', fontWeight: 300, lineHeight: 1.08, marginBottom: 16 }}>
          O que as nossas<br /><em style={{ fontStyle: 'italic', color: 'var(--accent-dark)' }}>clientes dizem.</em>
        </motion.h2>
        <motion.p whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }} transition={{ delay: .2 }}
          style={{ fontSize: 14, color: 'var(--mid)' }}>
          <strong style={{ color: 'var(--accent-dark)', fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 400 }}>★★★★★  4.9</strong>  · 200+ avaliações Google
        </motion.p>
      </div>
      <div className="grid gap-[clamp(1.5rem,4vw,2.5rem)]" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
        {reviews.map((r, i) => (
          <motion.div key={i}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 36 }}
            viewport={{ once: true }}
            transition={{ duration: .7, delay: i * .1, ease: [0.16,1,.3,1] }}
            style={{
              background: 'var(--bg2)',
              position: 'relative', borderBottom: '2px solid var(--accent)',
            }}
            className="p-[28px_24px_24px] md:p-[36px_32px_32px]"
          >
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 72,
              fontStyle: 'italic', color: 'var(--accent)', opacity: .18,
              position: 'absolute', top: 12, left: 24, lineHeight: 1,
              pointerEvents: 'none',
            }}>&quot;</div>
            <p style={{ color: 'var(--accent)', fontSize: 13, letterSpacing: 2, marginBottom: 16 }}>★★★★★</p>
            <p style={{
              fontFamily: 'var(--font-display)', fontSize: 18,
              fontWeight: 300, fontStyle: 'italic',
              color: 'var(--dark)', lineHeight: 1.75, marginBottom: 24,
            }}>{r.text}</p>
            <p style={{ fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--mid)' }}>
              {r.name} · {r.info}
            </p>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  )
}
