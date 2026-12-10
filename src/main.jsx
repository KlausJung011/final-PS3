import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { filtrarDiscos, generos } from './discos.js'
import './styles.css'

function Disco({ disco }) {
  const consulta = encodeURIComponent(`${disco.artista} ${disco.pista}`)

  return (
    <article className="disco">
      <div className={`portada portada--${disco.tema}`} aria-hidden="true"><span /></div>
      <div className="disco-info">
        <p className="meta">{disco.genero} <span>·</span> {disco.anio}</p>
        <h3>{disco.artista}</h3>
        <p className="album">{disco.titulo}</p>
        <p className="nota">{disco.nota}</p>
      </div>
    </article>
  )
}

function App() {
  const [genero, elegirGenero] = useState('Todos')
  const seleccion = filtrarDiscos(genero)

  return (
    <>
      <header className="barra marco" id="inicio">
        <a className="marca" href="#inicio" aria-label="Fuera de sintonía, inicio">
          <span className="onda" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          Fin de Semestre
        </a>
        <nav aria-label="Navegación principal"><a href="#discos">Discos <span aria-hidden="true">↘</span></a></nav>
      </header>
      <main className="marco">
        <section className="hero" aria-labelledby="titulo">
          <div className="hero-texto">
            <p className="meta etiqueta">Una guía de música indie</p>
            <h1 id="titulo">Fin de<br /><em>Semestre<span>.</span></em></h1>
            <p className="entrada">De la psicodelia de MGMT a los sintetizadores de Neon Indian. Cuatro discos para explorar el indie por sus bordes.</p>
            <a className="boton" href="#discos">Explorar los discos <span aria-hidden="true">↘</span></a>
          </div>
          <img className="hero-foto" src="/concierto.png" alt="Silueta de un guitarrista entre el público y la luz roja del escenario" width="1536" height="1024" fetchPriority="high" />
        </section>
        <section className="seleccion" id="discos" aria-labelledby="titulo-discos">
          <div className="seleccion-cabecera">
            <h2 id="titulo-discos">En rotación</h2>
            <div className="filtros" role="group" aria-label="Filtrar discos por género">
              {generos.map((opcion) => (
                <button key={opcion} type="button" aria-pressed={genero === opcion} onClick={() => elegirGenero(opcion)}>{opcion}</button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{seleccion.length} discos</p>
          <div className="discos">
            {seleccion.map((disco) => <Disco key={disco.artista} disco={disco} />)}
          </div>
        </section>
      </main>
      <footer className="pie marco"><span>Fin de Semestre</span><a href="#inicio">Volver arriba ↑</a></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
