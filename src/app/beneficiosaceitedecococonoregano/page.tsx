import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Beneficios del Aceite de Coco con Orégano | BIOS Productos Naturales',
  description: 'Conoce los beneficios del aceite de coco con orégano BIOS: artesanal, sin aditivos, sin conservadores y sin químicos.',
}

const beneficios = [
  { title: 'Aporta energía', desc: 'Gracias a sus grasas, principalmente triglicéridos de cadena media, que el cuerpo aprovecha con rapidez.' },
  { title: 'Tiene propiedades antimicrobianas', desc: 'El aceite de coco contiene ácido láurico, al que se le asocian propiedades antimicrobianas.' },
  { title: 'Puede ayudar a hidratar y proteger la piel', desc: 'Aplicado de manera tópica, ayuda a mantener la piel hidratada.' },
  { title: 'Puede funcionar como emoliente', desc: 'Ayuda a suavizar la piel reseca.' },
  { title: 'Útil en la cocina', desc: 'Es estable para ciertas preparaciones culinarias. Se recomienda consumirlo con moderación por su contenido de grasa saturada.' },
  { title: 'Orégano: antioxidante natural', desc: 'La combinación con orégano aporta compuestos bioactivos con propiedades antioxidantes y antimicrobianas que se han estudiado.' },
]

export default function BeneficiosAceite() {
  return (
    <>
      <style>{`
        .ben-hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 3rem; align-items: center; }
        .ben-hero-img { position: relative; height: 440px; background: radial-gradient(circle at 50% 55%, rgba(212,168,83,0.2), transparent 65%); border-radius: 6px; overflow: hidden; }
        @media (max-width: 900px) { .ben-hero { grid-template-columns: 1fr; } .ben-hero-img { height: 340px; } }
        .ben-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .ben-nav-links { display: flex; gap: 2rem; list-style: none; }
        @media (max-width: 900px) { .ben-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .ben-grid { grid-template-columns: 1fr; } .ben-nav-links { display: none !important; } }
      `}</style>

      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.1rem 1.5rem', background: 'rgba(247,243,236,0.93)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(61,43,26,0.08)' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 500, letterSpacing: '0.06em', color: 'var(--bark)', textDecoration: 'none' }}>
          BIOS <span style={{ color: 'var(--moss)' }}>·</span> Productos Naturales
        </Link>
        <ul className="ben-nav-links">
          <li><Link href="/" style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bark-mid)', textDecoration: 'none' }}>Inicio</Link></li>
          <li><Link href="/nuestra-historia" style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--bark-mid)', textDecoration: 'none' }}>Nuestra historia</Link></li>
        </ul>
        <Link href="/#productos" style={{ background: 'var(--bark)', color: 'var(--cream)', padding: '0.5rem 1.2rem', borderRadius: '2px', fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
          Comprar
        </Link>
      </nav>

      <section style={{ background: 'var(--bark)', padding: 'clamp(8rem,12vw,10rem) clamp(1.5rem,5vw,5rem) clamp(4rem,8vw,6rem)' }}>
        <div className="ben-hero"><div style={{ maxWidth: '720px' }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--gold-light)' }}></span>
            Conoce los beneficios
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem,5.5vw,4.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Aceite de coco<br />con orégano <em style={{ color: 'var(--gold-light)' }}>BIOS.</em>
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem,2vw,1.05rem)', fontWeight: 300, color: 'var(--stone-light)', lineHeight: 1.8, maxWidth: '540px' }}>
            Aceite de coco procesado en frío con orégano 100% natural. Elaborado artesanalmente, sin aditivos, sin conservadores y sin químicos.
          </p>
        </div>
          <div className="ben-hero-img"><Image src="/images/aceite-sin-fondo.png" alt="Aceite de Coco con Orégano BIOS" fill priority style={{ objectFit: 'contain', padding: '1rem' }} /></div>
        </div>
      </section>

      <section style={{ background: 'var(--white)', padding: 'clamp(4rem,8vw,6rem) clamp(1.5rem,5vw,5rem)' }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--moss)', marginBottom: '1rem' }}>Beneficios</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 300, color: 'var(--bark)', lineHeight: 1.15, marginBottom: '3rem' }}>
          Lo que el aceite de coco con orégano<br /><em style={{ color: 'var(--moss)' }}>puede hacer por ti.</em>
        </h2>

        <div className="ben-grid">
          {beneficios.map((b, i) => (
            <div key={b.title} style={{ background: 'var(--cream)', borderRadius: '4px', padding: '1.8rem 1.5rem' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: 'var(--moss)', marginBottom: '0.8rem' }}>{String(i + 1).padStart(2, '0')}</p>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--bark)', marginBottom: '0.6rem', lineHeight: 1.3 }}>{b.title}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--stone)', lineHeight: 1.7 }}>{b.desc}</p>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.75rem', color: 'var(--stone)', lineHeight: 1.7, marginTop: '2.5rem', maxWidth: '720px' }}>
          * Información de carácter general. Este producto no es un medicamento y no sustituye el consejo de un profesional de la salud. Si tienes alguna condición médica, alergias o tomas medicamentos, consulta a tu médico antes de consumirlo. Prueba primero en una zona pequeña de piel antes de usarlo de forma tópica.
        </p>
      </section>

      <section style={{ background: 'var(--cream-dark)', padding: 'clamp(4rem,8vw,6rem) clamp(1.5rem,5vw,5rem)', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 300, color: 'var(--bark)', marginBottom: '1.5rem' }}>
          Pruébalo <em style={{ color: 'var(--moss)' }}>hoy.</em>
        </h2>
        <Link href="/#productos" style={{ background: 'var(--bark)', color: 'var(--cream)', padding: '1rem 2.5rem', borderRadius: '2px', fontSize: '0.82rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block' }}>
          Ver productos
        </Link>
      </section>
    </>
  )
}
