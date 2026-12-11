'use client'
import { useMemo, useState } from 'react'
import { ESTADOS, ubicaciones, Ubicacion } from '@/data/distribuidores'

const tipos = Array.from(new Set(ubicaciones.map(u => u.tipo)))

function mapsUrl(u: Ubicacion) {
  const q = [u.nombre, u.direccion, u.zona, u.ciudad, u.estado].filter(Boolean).join(', ')
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}

function chip(active: boolean) {
  return {
    padding: '0.5rem 1rem', borderRadius: '999px', cursor: 'pointer',
    border: `1px solid ${active ? 'var(--bark)' : 'var(--stone-light)'}`,
    background: active ? 'var(--bark)' : 'transparent',
    color: active ? 'var(--cream)' : 'var(--bark-mid)',
    fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.06em', whiteSpace: 'nowrap' as const,
  }
}

export default function Ubicaciones() {
  const [estado, setEstado] = useState<string>('Todos')
  const [tipo, setTipo] = useState<string>('Todos')

  const filtradas = useMemo(
    () => ubicaciones.filter(u => (estado === 'Todos' || u.estado === estado) && (tipo === 'Todos' || u.tipo === tipo)),
    [estado, tipo]
  )

  return (
    <>
      <style>{`
        .ub-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .ub-chips { display: flex; gap: 0.6rem; overflow-x: auto; padding-bottom: 0.5rem; }
        @media (max-width: 900px) { .ub-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .ub-grid { grid-template-columns: 1fr; } }
      `}</style>
      <section id="ubicaciones" style={{ background: 'var(--cream)', padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,5vw,5rem)' }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--moss)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--moss)', flexShrink: 0 }}></span>
          Dónde comprar
        </p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem,4vw,3.8rem)', fontWeight: 300, lineHeight: 1.15, color: 'var(--bark)', marginBottom: '1rem' }}>
          Nuestros <em style={{ color: 'var(--moss)' }}>distribuidores.</em>
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'var(--stone)', lineHeight: 1.7, maxWidth: '560px', marginBottom: '2rem' }}>
          Encuentra BIOS en tiendas naturistas, eco markets, homeopáticas y más. Estamos buscando distribuidores en el resto de la República.
        </p>

        <p style={{ fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.5rem' }}>Estado</p>
        <div className="ub-chips" style={{ marginBottom: '1rem' }}>
          {['Todos', ...ESTADOS].map(e => (
            <button key={e} onClick={() => setEstado(e)} style={chip(estado === e)}>{e}</button>
          ))}
        </div>

        <p style={{ fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: '0.5rem' }}>Tipo de tienda</p>
        <div className="ub-chips" style={{ marginBottom: '2.5rem' }}>
          {['Todos', ...tipos].map(t => (
            <button key={t} onClick={() => setTipo(t)} style={chip(tipo === t)}>{t}</button>
          ))}
        </div>

        {ESTADOS.map(est => {
          const lista = filtradas.filter(u => u.estado === est)
          if (!lista.length) return null
          return (
            <div key={est} style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem', marginBottom: '1.2rem', borderBottom: '1px solid var(--cream-dark)', paddingBottom: '0.6rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 400, color: 'var(--bark)' }}>{est}</h3>
                <span style={{ fontSize: '0.78rem', color: 'var(--stone)' }}>{lista.length} {lista.length === 1 ? 'ubicación' : 'ubicaciones'}</span>
              </div>
              <div className="ub-grid">
                {lista.map((u, i) => (
                  <div key={u.nombre + i} style={{ background: 'var(--white)', border: '1px solid var(--cream-dark)', borderRadius: '4px', padding: '1.3rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span style={{ alignSelf: 'flex-start', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--moss)', background: 'rgba(74,94,58,0.08)', padding: '0.25rem 0.6rem', borderRadius: '2px' }}>{u.tipo}</span>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--bark)', lineHeight: 1.25 }}>{u.nombre}</p>
                    {u.direccion && <p style={{ fontSize: '0.82rem', color: 'var(--bark-mid)', lineHeight: 1.5 }}>{u.direccion}</p>}
                    {(u.zona || u.ciudad) && <p style={{ fontSize: '0.78rem', color: 'var(--stone)' }}>{[u.zona, u.ciudad].filter(Boolean).join(' · ')}</p>}
                    {u.nota && <p style={{ fontSize: '0.75rem', color: 'var(--stone)', fontStyle: 'italic', lineHeight: 1.5 }}>{u.nota}</p>}
                    <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto', paddingTop: '0.8rem', flexWrap: 'wrap' }}>
                      {u.web ? (
                        <a href={u.web} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cream)', background: 'var(--bark)', padding: '0.5rem 0.9rem', borderRadius: '2px', textDecoration: 'none' }}>Ver sucursales</a>
                      ) : u.direccion || u.zona || u.ciudad ? (
                        <a href={mapsUrl(u)} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--cream)', background: 'var(--bark)', padding: '0.5rem 0.9rem', borderRadius: '2px', textDecoration: 'none' }}>Cómo llegar</a>
                      ) : null}
                      {u.telefono && (
                        <a href={`tel:${u.telefono.replace(/-/g, '')}`} style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bark)', border: '1px solid var(--bark)', padding: '0.5rem 0.9rem', borderRadius: '2px', textDecoration: 'none' }}>Llamar · {u.telefono}</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        {filtradas.length === 0 && (
          <p style={{ fontSize: '0.9rem', color: 'var(--stone)' }}>No hay ubicaciones con esos filtros.</p>
        )}
      </section>
    </>
  )
}
