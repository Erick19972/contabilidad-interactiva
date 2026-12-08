import { useState } from 'react'

function Cuestionario({ listaPreguntas, id }) {
  const [respuestas, setRespuestas] = useState({})
  const respondidas = Object.keys(respuestas).length
  const aciertos = listaPreguntas.filter(
    (pregunta, indice) => respuestas[indice] === pregunta.correcta,
  ).length
  return (
    <section aria-labelledby={`${id}-cuestionario`}>
      <h3 id={`${id}-cuestionario`}>Preguntas de opción múltiple</h3>
      <p aria-live="polite">
        Respondidas: {respondidas}/{listaPreguntas.length} · Aciertos: {aciertos}
      </p>
      {listaPreguntas.map((pregunta, indice) => {
        const respuesta = respuestas[indice]
        const respondida = respuesta !== undefined
        return (
          <fieldset key={pregunta.texto} style={{ marginBottom: 16 }}>
            <legend>{indice + 1}. {pregunta.texto}</legend>
            {pregunta.opciones.map((opcion, opcionIndice) => (
              <label key={opcion} style={{ display: 'block', margin: '6px 0' }}>
                <input
                  type="radio"
                  name={`${id}-pregunta-${indice}`}
                  checked={respuesta === opcionIndice}
                  disabled={respondida}
                  onChange={() =>
                    setRespuestas((actuales) => ({
                      ...actuales,
                      [indice]: opcionIndice,
                    }))
                  }
                />{' '}
                {String.fromCharCode(65 + opcionIndice)}. {opcion}
              </label>
            ))}
            <div aria-live="polite">
              {respondida && (
                <p>
                 <strong>
  {respuesta === pregunta.correcta
    ? '✓ Correcto.'
    : `✗ Incorrecto. Elegiste ${String.fromCharCode(65 + respuesta)}. La respuesta correcta es ${String.fromCharCode(65 + pregunta.correcta)}: ${pregunta.opciones[pregunta.correcta]}.`}
</strong>{' '}
                  {pregunta.explicacion}
                </p>
              )}
            </div>
          </fieldset>
        )
      })}
      <button type="button" onClick={() => setRespuestas({})}>
        Reiniciar cuestionario
      </button>
    </section>
  )
}

const moneda = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
})

function EjercicioPractico({ id, titulo, descripcion, pista, datos, campos, solucion }) {
  const [importes, setImportes] = useState({})
  const [resultado, setResultado] = useState(null)
  function revisar(evento) {
    evento.preventDefault()
    const aciertos = campos.map(({ valor }, indice) => {
      const importe = (importes[indice] ?? '').trim()
      // Acepta importes como 10000, 10,000, $10,000 o 10,000.00.
      const formatoValido = /^\$?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/
      return formatoValido.test(importe) &&
        Number(importe.replace(/[$,]/g, '')) === valor
    })
    setResultado(aciertos)
  }
  return (
    <section aria-labelledby={`${id}-ejercicio`}>
      <h3 id={`${id}-ejercicio`}>{titulo}</h3>
      <p>{descripcion}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Fecha</th>
            <th scope="col">Operación</th>
            <th scope="col">Importe</th>
          </tr>
        </thead>
        <tbody>
          {datos.map(([fecha, concepto, importe]) => (
            <tr key={`${fecha}-${concepto}`}>
              <td>{fecha}</td>
              <td>{concepto}</td>
              <td>{importe}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p><strong>Pista:</strong> {pista}</p>
      <form onSubmit={revisar}>
        {campos.map(({ etiqueta, valor, explicacion }, indice) => {
          const campoId = `${id}-calculo-${indice}`
          return (
            <div key={etiqueta} style={{ marginBottom: 12 }}>
              <label htmlFor={campoId} style={{ display: 'block' }}>
                {indice + 1}. {etiqueta}
              </label>
              <input
                id={campoId}
                inputMode="decimal"
                placeholder="Ej. 10000"
                value={importes[indice] ?? ''}
                aria-describedby={resultado ? `${campoId}-respuesta` : undefined}
                onChange={(evento) => {
                  const importe = evento.target.value
                  setImportes((actuales) => ({ ...actuales, [indice]: importe }))
                  setResultado(null)
                }}
                required
              />
              {resultado && (
                <p id={`${campoId}-respuesta`}>
                  <strong>
                    {resultado[indice] ? 'Correcto' : 'Revisa el cálculo'}
                  </strong>
                  {' · '}{moneda.format(valor)}. {explicacion}
                </p>
              )}
            </div>
          )
        })}
        <button type="submit">Revisar cálculos</button>
        <p aria-live="polite">
          {resultado &&
            `${resultado.filter(Boolean).length} de ${campos.length} cálculos correctos.`}
        </p>
      </form>
      {solucion}
    </section>
  )
}

const preguntas = [
  {
    texto: '¿Cuál es el objetivo principal de la contabilidad?',
    opciones: [
      'Controlar únicamente el efectivo',
      'Registrar, clasificar y resumir operaciones para producir información útil',
      'Calcular exclusivamente los impuestos',
      'Registrar solamente las ventas',
    ],
    correcta: 1,
    explicacion: 'La información contable permite controlar recursos, evaluar resultados y tomar decisiones.',
  },
  {
    texto: '¿Qué aportación se asocia con Luca Pacioli en 1494?',
    opciones: [
      'Los primeros registros de bienes de la Antigüedad',
      'La creación del estado de flujo de efectivo',
      'La fundación de la ESCA en México',
      'La sistematización y difusión escrita de la partida doble',
    ],
    correcta: 3,
    explicacion: 'Las civilizaciones antiguas ya registraban bienes e intercambios. Pacioli documentó el método de partida doble.',
  },
  {
    texto: 'Si compras una computadora a crédito, ¿qué efecto tiene la operación?',
    opciones: [
      'Aumentan el activo Equipo y el pasivo por pagar',
      'Aumentan el activo Equipo y el capital',
      'Disminuye el efectivo y aumenta el pasivo',
      'Aumentan el equipo y los ingresos por ventas',
    ],
    correcta: 0,
    explicacion: 'La partida doble refleja la dualidad económica. El equipo se carga y la obligación se abona por el mismo importe.',
  },
  {
    texto: '¿Qué clasificación es correcta?',
    opciones: [
      'Clientes es pasivo, Proveedores es activo y las aportaciones son ingresos',
      'Clientes es ingreso, Proveedores es gasto y las aportaciones son pasivo',
      'Clientes es activo, Proveedores es pasivo y las aportaciones forman parte del capital',
      'Clientes es capital, Proveedores es ingreso y las aportaciones son gasto',
    ],
    correcta: 2,
    explicacion: 'Clientes representa un derecho de cobro, Proveedores una deuda y las aportaciones una inversión de los propietarios.',
  },
  {
    texto: 'El dueño paga su despensa personal. ¿Qué postulado permite distinguirla de los gastos del negocio?',
    opciones: [
      'Negocio en marcha',
      'Entidad económica',
      'Valuación',
      'Consistencia',
    ],
    correcta: 1,
    explicacion: 'La entidad económica se identifica por separado de sus propietarios. La despensa personal queda fuera de los gastos operativos del negocio.',
  },
  {
    texto: '¿Qué postulado indica que el registro debe reflejar la realidad económica de la operación?',
    opciones: [
      'Consistencia',
      'Negocio en marcha',
      'Asociación de costos y gastos con ingresos',
      'Sustancia económica',
    ],
    correcta: 3,
    explicacion: 'La sustancia económica ayuda a identificar qué ocurrió en la práctica al analizar una operación.',
  },
  {
    texto: '¿Qué significa negocio en marcha?',
    opciones: [
      'Se presume que la empresa continuará operando en el futuro previsible',
      'La empresa debe liquidar todos sus activos al fin de mes',
      'La empresa tiene utilidades garantizadas',
      'La empresa debe cobrar todas sus ventas de contado',
    ],
    correcta: 0,
    explicacion: 'La continuidad es un supuesto para preparar la información financiera.',
  },
  {
    texto: 'Si entregas un pedido en diciembre y el cliente paga en enero, ¿cuándo reconoces la venta por devengación?',
    opciones: [
      'En enero, al cobrarla',
      'En diciembre y otra vez en enero',
      'En diciembre, cuando realizas la venta',
      'Al cierre del año siguiente',
    ],
    correcta: 2,
    explicacion: 'En diciembre registras Ventas y Clientes. En enero el cobro aumenta Efectivo y disminuye Clientes.',
  },
  {
    texto: '¿Cuándo se reconoce el costo de los ingredientes de las hamburguesas vendidas en diciembre?',
    opciones: [
      'Cuando se pague al proveedor, aunque sea en enero',
      'En diciembre, junto con el ingreso de las hamburguesas vendidas',
      'Cuando se cobren todas las ventas de diciembre',
      'Cuando el dueño retire la utilidad',
    ],
    correcta: 1,
    explicacion: 'La asociación de costos y gastos con ingresos permite calcular cuánto costó generar las ventas del periodo.',
  },
  {
    texto: '¿Qué opción distingue correctamente valuación y consistencia?',
    opciones: [
      'Valuación separa el negocio del dueño y consistencia registra ventas al cobro',
      'Valuación mide la rentabilidad y consistencia mide la liquidez',
      'Valuación compara ejercicios y consistencia asigna importes monetarios',
      'Valuación asigna importes monetarios y consistencia aplica el mismo tratamiento a operaciones similares',
    ],
    correcta: 3,
    explicacion: 'La valuación cuantifica las operaciones. La consistencia facilita la comparación entre periodos.',
  },
  {
    texto: '¿Qué opción relaciona bien un tipo de contabilidad con su uso?',
    opciones: [
      'Financiera para acreedores e inversionistas, fiscal para obligaciones ante el SAT y administrativa para presupuestos internos',
      'Financiera para presupuestos internos, fiscal para inversionistas y administrativa para el SAT',
      'Financiera para el SAT, fiscal para costos internos y administrativa para acreedores',
      'Financiera, fiscal y administrativa cumplen exactamente el mismo propósito',
    ],
    correcta: 0,
    explicacion: 'Cada tipo de contabilidad responde a necesidades distintas de información y tiene usuarios con objetivos diferentes.',
  },
  {
    texto: '¿Cuál es un ejemplo de información relevante y confiable?',
    opciones: [
      'Un reporte de ventas estimadas sin respaldo',
      'Un listado verificable que no guarda relación con la decisión',
      'Un reporte de ventas sustentado en registros que ayuda a decidir qué productos ofrecer',
      'Un reporte con cifras elegidas para que el negocio parezca más rentable',
    ],
    correcta: 2,
    explicacion: 'Es relevante porque ayuda a decidir y confiable porque se puede verificar. Un formato claro y consistente facilita comprenderlo y compararlo.',
  },
  {
    texto: '¿Qué estados consultarías para conocer la utilidad del mes y las deudas al cierre, respectivamente?',
    opciones: [
      'Flujo de efectivo y cambios en el capital',
      'Estado de resultados y estado de situación financiera',
      'Estado de situación financiera y estado de resultados',
      'Cambios en el capital y flujo de efectivo',
    ],
    correcta: 1,
    explicacion: 'Resultados muestra ingresos, costos, gastos y utilidad del periodo. Situación financiera muestra activos, pasivos y capital a una fecha.',
  },
  {
    texto: '¿Qué estados muestran los cobros y pagos, y las aportaciones y retiros de los propietarios, respectivamente?',
    opciones: [
      'Resultados y situación financiera',
      'Cambios en el capital y flujo de efectivo',
      'Situación financiera y resultados',
      'Flujo de efectivo y cambios en el capital contable',
    ],
    correcta: 3,
    explicacion: 'El flujo explica el movimiento de dinero. El estado de cambios en el capital explica las variaciones del capital contable.',
  },
  {
    texto: 'Según tu material, ¿qué organismos se relacionan con la emisión de normas contables?',
    opciones: [
      'IASB a nivel internacional y CINIF en México',
      'IFAC y el IMCP',
      'IOSCO y la CNBV',
      'El SAT y los bancos comerciales',
    ],
    correcta: 0,
    explicacion: 'El mapa distingue a los emisores de normas de los organismos profesionales y de los organismos vinculados con la supervisión de mercados.',
  },
]
const operaciones = [
  ['1 dic.', 'El dueño aporta efectivo al negocio', '$50,000'],
  ['5 dic.', 'Venta de contado', '$10,000'],
  ['15 dic.', 'Venta a crédito', '$6,000'],
  ['20 dic.', 'Pago de la renta de diciembre', '$3,000'],
  ['10 ene.', 'Cobro de la venta a crédito de diciembre', '$6,000'],
]
const calculos = [
  {
    etiqueta: 'Ventas de diciembre en base efectivo',
    valor: 10000,
    explicacion: 'En diciembre solo se cobraron $10,000 por ventas.',
  },
  {
    etiqueta: 'Ventas de diciembre en base devengada',
    valor: 16000,
    explicacion: '$10,000 de contado + $6,000 a crédito = $16,000.',
  },
  {
    etiqueta: 'Utilidad de diciembre en base efectivo',
    valor: 7000,
    explicacion: '$10,000 de ventas cobradas − $3,000 de renta = $7,000.',
  },
  {
    etiqueta: 'Utilidad de diciembre en base devengada',
    valor: 13000,
    explicacion: '$16,000 de ventas realizadas − $3,000 de renta = $13,000.',
  },
  {
    etiqueta: 'Saldo de Efectivo al cierre de diciembre',
    valor: 57000,
    explicacion: '$50,000 de aportación + $10,000 cobrados − $3,000 pagados = $57,000.',
  },
  {
    etiqueta: 'Saldo de Clientes al cierre de diciembre en base devengada',
    valor: 6000,
    explicacion: 'La venta a crédito generó un derecho de cobro por $6,000.',
  },
  {
    etiqueta: 'Utilidad de enero en base efectivo',
    valor: 6000,
    explicacion: 'En enero se cobraron $6,000 por la venta a crédito y no hubo gastos.',
  },
  {
    etiqueta: 'Utilidad de enero en base devengada',
    valor: 0,
    explicacion: 'La venta ya se reconoció en diciembre. En enero solo se cobra la cuenta.',
  },
  {
    etiqueta: 'Saldo de Efectivo después del cobro de enero',
    valor: 63000,
    explicacion: '$57,000 de saldo inicial de enero + $6,000 cobrados = $63,000.',
  },
]

function SolucionIntroduccion() {
  return (
    <details>
      <summary>Ver los asientos de la venta a crédito y del cobro</summary>
      <ul>
        <li>
          <strong>15 dic.</strong> Cargo a Clientes por $6,000 y abono a Ventas por $6,000.
        </li>
        <li>
          <strong>10 ene.</strong> Cargo a Efectivo por $6,000 y abono a Clientes por $6,000.
        </li>
      </ul>
      <p>
        Al cierre de diciembre, por devengación, el activo suma
        {' '}<strong>$63,000</strong> ($57,000 de Efectivo más $6,000 de Clientes).
        Como no hay pasivos, el capital contable también suma $63,000
        ($50,000 de aportación más $13,000 de utilidad).
      </p>
    </details>
  )
}

export default function Uni1Tema1() {
  return (
    <>
      <Cuestionario id="introduccion" listaPreguntas={preguntas} />
      <EjercicioPractico
        id="introduccion"
        titulo="Ejercicio práctico · Papelería La Pluma"
        descripcion="La papelería inicia operaciones en diciembre. Usa pesos mexicanos, sin IVA ni costo de ventas."
        pista="Calcula por separado las ventas, la utilidad y el saldo de efectivo. La aportación del dueño aumenta el efectivo y el capital."
        datos={operaciones}
        campos={calculos}
        solucion={<SolucionIntroduccion />}
      />
    </>
  )
}
