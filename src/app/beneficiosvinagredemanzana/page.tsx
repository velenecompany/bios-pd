import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Beneficios del Vinagre de Sidra de Manzana | BIOS Productos Naturales',
  description: 'Conoce los beneficios del vinagre de sidra de manzana BIOS: artesanal, con madre de vinagre, sin conservadores.',
}

const beneficios = [
  { title: 'Puede ayudar a controlar la glucosa en sangre', desc: 'Consumido junto con una comida, el ácido acético puede disminuir modestamente el aumento de glucosa después de comer.' },
  { title: 'Puede mejorar la sensibilidad a la insulina', desc: 'Algunos estudios han encontrado efectos favorables sobre la respuesta del organismo a la insulina.' },
  { title: 'Puede apoyar el control del peso', desc: 'Puede aumentar ligeramente la sensación de saciedad y, como parte de una alimentación adecuada, contribuir al control del consumo de alimentos. No es un producto para “quemar grasa” por sí solo.' },
  { title: 'Puede favorecer la digestión', desc: 'Su acidez puede estimular ciertos procesos digestivos. Sin embargo, no todas las personas lo toleran bien.' },
  { title: 'Tiene propiedades antimicrobianas', desc: 'El ácido acético puede inhibir el crecimiento de determinados microorganismos, razón por la cual el vinagre también se utiliza tradicionalmente como conservador.' },
  { title: 'Puede contribuir a mejorar marcadores cardiovasculares', desc: 'Existen investigaciones que han observado posibles reducciones pequeñas en colesterol y triglicéridos, aunque la evidencia todavía es limitada.' },
  { title: 'Contiene compuestos antioxidantes', desc: 'Puede contener polifenoles y otros compuestos provenientes de la manzana y del proceso de fermentación.' },
  { title: 'Puede ayudar a prolongar la saciedad', desc: 'Útil para personas que buscan controlar porciones y consumo calórico.' },
  { title: 'Puede formar parte de una alimentación saludable', desc: 'Utilizado en ensaladas, aderezos y alimentos, permite aportar sabor sin añadir muchas calorías.' },
  { title: 'Puede ayudar con las náuseas y el malestar estomacal leve', desc: 'Tradicionalmente se toma diluido en agua para el malestar estomacal ocasional. La evidencia científica es limitada y no a todas las personas les cae bien.' },
  { title: 'Puede contribuir a la presión arterial', desc: 'Algunos estudios preliminares sugieren un efecto pequeño. No sustituye el tratamiento médico.' },
  { title: 'Puede ayudar a reducir la inflamación', desc: 'Sus compuestos antioxidantes se han estudiado por un posible efecto antiinflamatorio, aún en investigación preliminar.' },
  { title: 'Uso tradicional para el cabello', desc: 'Diluido en agua, se usa como enjuague para dar brillo al cabello y ayudar con la caspa leve. Prueba primero en una zona pequeña.' },
]

export default function BeneficiosVinagre() {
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
            Vinagre de sidra<br />de manzana <em style={{ color: 'var(--gold-light)' }}>BIOS.</em>
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem,2vw,1.05rem)', fontWeight: 300, color: 'var(--stone-light)', lineHeight: 1.8, maxWidth: '540px' }}>
            Elaborado artesanalmente con manzanas seleccionadas y con la madre de vinagre. Crudo, libre de gluten y sin conservadores.
          </p>
        </div>
          <div className="ben-hero-img"><Image src="/images/vinagre-sin-fondo.png" alt="Vinagre de Sidra de Manzana BIOS" fill priority style={{ objectFit: 'contain', padding: '1rem' }} /></div>
        </div>
      </section>

      <section style={{ background: 'var(--white)', padding: 'clamp(4rem,8vw,6rem) clamp(1.5rem,5vw,5rem)' }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--moss)', marginBottom: '1rem' }}>Beneficios</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 300, color: 'var(--bark)', lineHeight: 1.15, marginBottom: '3rem' }}>
          Lo que el vinagre de manzana<br /><em style={{ color: 'var(--moss)' }}>puede hacer por ti.</em>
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
          * Información de carácter general. Este producto no es un medicamento y no sustituye el consejo de un profesional de la salud. Si tienes alguna condición médica o tomas medicamentos, consulta a tu médico antes de consumirlo.
        </p>
      </section>

      <section style={{ background: 'var(--white)', padding: 'clamp(3rem,6vw,5rem) clamp(1.5rem,5vw,5rem)' }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--moss)', marginBottom: '1rem' }}>Cómo se usa</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 300, color: 'var(--bark)', lineHeight: 1.15, marginBottom: '2rem' }}>Una cucharada <em style={{ color: 'var(--moss)' }}>al día.</em></h2>
        <div style={{ background: 'var(--cream)', borderRadius: '4px', padding: '2rem', maxWidth: '720px' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--bark)', lineHeight: 1.5, marginBottom: '1rem' }}>1 cucharada diluida en medio vaso de agua, en ayunas.</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--stone)', lineHeight: 1.7 }}>Siempre dilúyelo: tomado puro puede irritar la garganta y dañar el esmalte de los dientes. Agita la botella antes de usar. Si tienes gastritis, úlcera, reflujo o tomas medicamentos, consulta a tu médico antes de consumirlo.</p>
        </div>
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
