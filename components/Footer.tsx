'use client'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-[var(--bg2)] pt-[clamp(2.5rem,5vw,4rem)] pb-[clamp(2.5rem,5vw,2.5rem)] border-t border-[rgba(196,168,130,.25)] w-full">
      <div style={{ width: '100%', maxWidth: 1440, margin: '0 auto', paddingLeft: 'clamp(1.25rem, 4vw, 3rem)', paddingRight: 'clamp(1.25rem, 4vw, 3rem)' }}>
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-[clamp(2.5rem,5vw,3.75rem)] mb-[clamp(2.5rem,4vw,3.25rem)]">
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontStyle: 'italic', marginBottom: 14 }}>Fada Studio</p>
          <p style={{ fontSize: 13, color: 'var(--mid)', lineHeight: 1.7 }}>Nail Bar em Lisboa.<br />Aberto todos os dias · 09h–20h<br />Por marcação.</p>
        </div>
        <div>
          <p style={{ fontSize: 10, letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 18 }}>Navegação</p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['Serviços', '/servicos'], ['Lookbook', '/lookbook'], ['O Estúdio', '/estudio'], ['Marcação', '/marcacao']].map(([l, h]) => (
              <li key={h}><Link href={h} style={{ fontSize: 14, color: 'var(--mid)', textDecoration: 'none', transition: 'color .3s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--dark)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--mid)'}
              >{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p style={{ fontSize: 10, letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 18 }}>Contacto</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: 'var(--mid)', lineHeight: 1.6 }}>
            <span>Lisboa, Portugal</span>
            <a href="tel:+351300505149" style={{ color: 'var(--mid)', textDecoration: 'none' }}>+351 300 505 149</a>
            <a href="https://wa.me/351928116651" target="_blank" style={{ color: 'var(--mid)', textDecoration: 'none' }}>WhatsApp · +351 928 116 651</a>
            <a href="https://www.instagram.com/fadastudio.pt/" target="_blank" style={{ color: 'var(--mid)', textDecoration: 'none' }}>@fadastudio.pt</a>
          </div>
        </div>
      </div>
      <div className="border-t border-[rgba(196,168,130,.18)] pt-[28px] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <span style={{ fontSize: 12, color: 'var(--mid)', opacity: .6 }}>© 2025 Fada Studio · Todos os direitos reservados</span>
        <div className="flex gap-5 flex-wrap sm:flex-nowrap">
          {[['Instagram', 'https://www.instagram.com/fadastudio.pt/'], ['WhatsApp', 'https://wa.me/351928116651'], ['Marcação', 'https://pt.zappysoftware.com/m/fadastudio']].map(([l, h]) => (
            <a key={l} href={h} target="_blank" style={{ fontSize: 12, letterSpacing: '.15em', textTransform: 'uppercase', color: 'var(--mid)', textDecoration: 'none', transition: 'color .3s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--dark)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--mid)'}
            >{l}</a>
          ))}
        </div>
      </div>
      </div>
    </footer>
  )
}
