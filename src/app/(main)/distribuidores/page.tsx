import Link from 'next/link'
import Ubicaciones from '@/components/layout/Ubicaciones'

export const metadata = {
  title: 'Distribuidores | BIOS Productos Naturales',
  description: 'Encuentra los productos BIOS en tiendas naturistas, eco markets y más en Jalisco, Michoacán, Nayarit y Sonora.',
}

export default function Distribuidores() {
  return (
    <>
      <style>{`
        .dl-nav-links { display: flex; gap: 2rem; list-style: none; }
        @media (max-width: 768px) { .dl-nav-links { display: none !important; } }
      `}</style>

      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', background: 'rgba(247,243,236,0.93)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(61,43,26,0.08)' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 500, letterSpacing: '0.08em', color: 'var(--bark)', textDecoration: 'none' }}>
          BIOS <span style={{ color: 'var(--moss)' }}>·</span> Productos Naturales
        </Link>
        <ul className="dl-nav-links">
          <li><Link href="/" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--bark-mid)', textDecoration: 'none' }}>← Inicio</Link></li>
          <li><Link href="/nuestra-historia" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--bark-mid)', textDecoration: 'none' }}>Nuestra historia</Link></li>
        </ul>
        <Link href="/ser-distribuidor" style={{ background: 'var(--bark)', color: 'var(--cream)', padding: '0.55rem 1.4rem', borderRadius: '2px', fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none' }}>
          Ser distribuidor
        </Link>
      </nav>

      <section style={{ background: 'var(--bark)', padding: 'clamp(8rem,12vw,10rem) clamp(1.5rem,5vw,5rem) clamp(3rem,6vw,5rem)' }}>
        <div style={{ maxWidth: '720px' }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--gold-light)', flexShrink: 0 }}></span>
            Distribuidores BIOS
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Encuentra BIOS<br /><em style={{ color: 'var(--gold-light)' }}>cerca de ti.</em>
          </h1>
          <p style={{ fontSize: 'clamp(0.9rem,2vw,1.05rem)', fontWeight: 300, color: 'var(--stone-light)', lineHeight: 1.8, maxWidth: '520px' }}>
            Nuestros productos están en tiendas naturistas, eco markets, homeopáticas y más. Filtra por estado o tipo de tienda y toca &quot;Cómo llegar&quot;.
          </p>
        </div>
      </section>

      <Ubicaciones />

      <section style={{ background: 'var(--bark)', padding: 'clamp(3rem,6vw,5rem) clamp(1.5rem,5vw,5rem)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 300, color: 'var(--cream)', marginBottom: '1rem' }}>
          ¿Tienes una tienda y quieres <em style={{ color: 'var(--gold-light)' }}>vender BIOS?</em>
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'var(--stone-light)', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto 2rem' }}>
          Conoce el programa de distribuidores y el servicio de maquila para cadenas naturistas.
        </p>
        <Link href="/ser-distribuidor" style={{ background: 'var(--gold)', color: 'var(--bark)', padding: '0.9rem 2.2rem', borderRadius: '2px', fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block' }}>
          Quiero ser distribuidor
        </Link>
      </section>
    </>
  )
}
