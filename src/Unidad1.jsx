import { useState } from 'react'

import Uni1Tema1 from '../Uni1Tema1.jsx'
import Uni1Tema2 from '../Uni1Tema2.jsx'
import Uni1Tema3 from '../Uni1Tema3.jsx'
import Uni1Tema4 from '../Uni1Tema4.jsx'
import Uni1Tema5 from '../Uni1Tema5.jsx'
import Uni1Tema6 from '../Uni1Tema6.jsx'

const temas = [
  {
    titulo: 'Introducción a la contabilidad',
    descripcion: 'Practica los conceptos básicos y compara la base efectivo con la base devengada.',
    Componente: Uni1Tema1,
  },
  {
    titulo: 'Estructura de la contabilidad',
    descripcion: 'Cómo se registran las operaciones y cómo funciona la partida doble.',
    Componente: Uni1Tema2,
  },
  {
    titulo: 'Clasificación de las cuentas',
    descripcion: 'Cómo distinguir activos, pasivos, capital, ingresos, costos y gastos.',
    Componente: Uni1Tema3,
  },
  {
    titulo: 'Aspectos relevantes de los estados financieros',
    descripcion: 'Qué información presenta cada estado financiero.',
    Componente: Uni1Tema4,
  },
  {
    titulo: 'Los estados financieros para la gestión del negocio',
    descripcion: 'Cómo evaluar la liquidez y la rentabilidad del negocio.',
    Componente: Uni1Tema5,
  },
  {
    titulo: 'Punto de Equilibrio',
    descripcion: 'Cómo calcular cuántas unidades necesitas vender para cubrir tus costos.',
    Componente: Uni1Tema6,
  },
]

export default function Unidad1() {
  const [temaIndice, setTemaIndice] = useState(0)
  const temaActual = temas[temaIndice]

  return (
    <div className="distribucion">
      <nav className="menu" aria-label="Temas de la Unidad 1">
        <details open>
          <summary>
            <span>Unidad 1</span>
            <strong>PRINCIPIOS DE CONTABILIDAD</strong>
          </summary>

          <ol>
            {temas.map(({ titulo }, indice) => (
              <li key={titulo}>
                <button
                  type="button"
                  aria-current={indice === temaIndice ? 'true' : undefined}
                  onClick={() => setTemaIndice(indice)}
                >
                  {titulo}
                </button>
              </li>
            ))}
          </ol>
        </details>
      </nav>

      <main className="contenido">
        <p className="referencia">Unidad 1 · Tema {temaIndice + 1}</p>
        <h2>{temaActual.titulo}</h2>
        <p>{temaActual.descripcion}</p>

        {temas.map(({ titulo, Componente }, indice) => (
          <div key={titulo} hidden={temaIndice !== indice}>
            <Componente />
          </div>
        ))}
      </main>
    </div>
  )
}