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
    : `✗ Incorrecto. La opción correcta es ${String.fromCharCode(65 + pregunta.correcta)}: ${pregunta.opciones[pregunta.correcta]}.`}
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
    texto: '¿Qué representa la cuenta Clientes cuando una venta se cobrará en 30 días?',
    opciones: ['Un pasivo a corto plazo', 'Un activo circulante', 'Capital contribuido', 'Un gasto'],
    correcta: 1,
    explicacion: 'Es un derecho de cobro. Se clasifica como circulante porque se espera cobrar en el corto plazo.',
  },
  {
    texto: '¿Cómo se clasifican Bancos con saldo disponible, Proveedores y Capital social, respectivamente?',
    opciones: ['Pasivo, activo y capital', 'Activo, gasto e ingreso', 'Activo, pasivo y capital', 'Capital, pasivo e ingreso'],
    correcta: 2,
    explicacion: 'Bancos representa dinero disponible, Proveedores representa deudas y Capital social reúne aportaciones de los propietarios.',
  },
  {
    texto: 'Si el activo suma $135,000 y el pasivo $70,000, ¿cuánto es el capital contable?',
    opciones: ['$65,000', '$205,000', '$70,000', '$135,000'],
    correcta: 0,
    explicacion: 'Capital = Activo − Pasivo = $135,000 − $70,000 = $65,000.',
  },
  {
    texto: 'Bancos suma $40,000, Clientes a corto plazo $15,000, Mercancías $30,000 y Equipo de oficina $50,000. ¿Cuánto es el activo circulante?',
    opciones: ['$135,000', '$55,000', '$90,000', '$85,000'],
    correcta: 3,
    explicacion: '$40,000 + $15,000 + $30,000 = $85,000. El equipo de oficina es activo fijo porque se usa en la operación durante varios periodos.',
  },
  {
    texto: '¿Cuál es un activo fijo para una hamburguesería?',
    opciones: ['Carne almacenada para preparar pedidos', 'Una plancha que se usará durante varios años', 'Una factura por cobrar este mes', 'Dinero en caja'],
    correcta: 1,
    explicacion: 'La plancha es un bien tangible de uso duradero. La carne almacenada se clasifica como inventario.',
  },
  {
    texto: '¿Cómo se reconoce un seguro pagado por anticipado que cubrirá los próximos seis meses?',
    opciones: ['Como activo circulante al pagarlo y como gasto conforme se recibe la cobertura', 'Como activo fijo porque se pagó por anticipado', 'Como pasivo a corto plazo', 'Como gasto por el importe total desde el primer día'],
    correcta: 0,
    explicacion: 'La cobertura pendiente es un beneficio futuro. Como se consumirá en seis meses, el anticipo se presenta como circulante.',
  },
  {
    texto: '¿Cómo se clasifica un software adquirido que cumple los criterios de reconocimiento como intangible y se usará tres años?',
    opciones: ['Inventario circulante', 'Equipo tangible sujeto a depreciación', 'Activo intangible no circulante sujeto a amortización', 'Pasivo a largo plazo'],
    correcta: 2,
    explicacion: 'Se reconoce como intangible y se amortiza durante su vida útil finita. Algunos materiales introductorios agrupan estos casos bajo activo diferido.',
  },
  {
    texto: 'Tienes Proveedores por $65,000 a 30 días, Documentos por pagar por $20,000 a seis meses, Acreedores por $40,000 a tres meses y un documento por $50,000 con único pago en 18 meses. ¿Cuánto vence a corto plazo?',
    opciones: ['$85,000', '$175,000', '$105,000', '$125,000'],
    correcta: 3,
    explicacion: '$65,000 + $20,000 + $40,000 = $125,000. El documento de $50,000 vence íntegramente a largo plazo.',
  },
  {
    texto: 'De un préstamo vigente por $200,000, debes pagar $60,000 en los próximos 12 meses y $140,000 después. ¿Cómo lo presentas?',
    opciones: ['$200,000 a largo plazo', '$60,000 a corto plazo y $140,000 a largo plazo', '$140,000 a corto plazo y $60,000 a largo plazo', '$200,000 a corto plazo'],
    correcta: 1,
    explicacion: 'Se clasifica cada porción según su vencimiento. Los $60,000 son la parte corriente del préstamo.',
  },
  {
    texto: 'El banco deposita un préstamo de $200,000, con pago único en 18 meses. ¿Cuál es el efecto inicial?',
    opciones: ['Bancos y pasivo a largo plazo aumentan $200,000 cada uno', 'Bancos e ingresos por ventas aumentan $200,000 cada uno', 'Bancos y capital social aumentan $200,000 cada uno', 'Bancos aumenta $200,000 y el pasivo disminuye $200,000'],
    correcta: 0,
    explicacion: 'Se carga Bancos y se abona Préstamo bancario. Los dos lados de la ecuación aumentan por igual y el capital permanece igual.',
  },
  {
    texto: 'Los socios aportan $55,000 y la empresa conserva $10,000 de utilidades acumuladas. ¿Cómo se clasifican?',
    opciones: ['Ambos son capital ganado', 'Ambos son capital contribuido', '$55,000 en capital contribuido y $10,000 en capital ganado', '$55,000 en pasivo y $10,000 en capital contribuido'],
    correcta: 2,
    explicacion: 'El capital contribuido proviene de las aportaciones. El ganado incluye los resultados acumulados de la entidad.',
  },
  {
    texto: 'La empresa acumuló $20,000 de ganancias y después tuvo $4,000 de pérdidas y declaró $6,000 de dividendos. ¿Cuánto queda de utilidades retenidas netas?',
    opciones: ['$30,000', '$16,000', '$14,000', '$10,000'],
    correcta: 3,
    explicacion: '$20,000 − $4,000 − $6,000 = $10,000. Los dividendos declarados reducen el saldo una vez.',
  },
  {
    texto: 'Compraste $4,000 de materiales de oficina y registraste la compra como activo. Al cierre consumiste $1,500. ¿Cuál es el ajuste?',
    opciones: ['Cargo a Materiales y abono a Bancos por $1,500', 'Cargo a Gasto de materiales y abono a Materiales por $1,500', 'Cargo a Bancos y abono a Materiales por $1,500', 'Cargo a Materiales y abono a Gasto de materiales por $1,500'],
    correcta: 1,
    explicacion: 'El consumo aumenta el gasto y reduce el activo. Quedan $2,500 en materiales y el efectivo ya se registró al comprar.',
  },
  {
    texto: 'En el registro simplificado de una compra y una venta de contado sujetas a IVA, ¿qué cuentas corresponden al IVA de la compra acreditable y al IVA por enterar de la venta?',
    opciones: ['IVA acreditable (activo) e IVA por pagar (pasivo)', 'IVA por pagar (pasivo) e IVA acreditable (activo)', 'Inventario (activo) y Ventas (ingreso)', 'Gasto (resultados) y Capital social (capital)'],
    correcta: 0,
    explicacion: 'El IVA de una compra que cumple los requisitos de acreditamiento se distingue del IVA cobrado en una venta pendiente de enterar.',
  },
  {
    texto: 'Si Debe y Haber coinciden en la balanza de comprobación, ¿qué puedes concluir?',
    opciones: ['Todas las cuentas fueron clasificadas correctamente', 'Todas las operaciones quedaron registradas', 'Los totales coinciden, pero aún puede existir una omisión o un registro en la cuenta equivocada', 'El negocio obtuvo utilidad'],
    correcta: 2,
    explicacion: 'La balanza verifica la igualdad aritmética. Omitir un asiento completo o usar una cuenta incorrecta puede dejarla cuadrada.',
  },
]

const operaciones = [
  ['Inicio', 'Bancos, Clientes a 30 días, Mercancías y Equipo de oficina', '$40,000 / $15,000 / $30,000 / $50,000'],
  ['Inicio', 'Proveedores a 30 días y Documento por pagar con vencimiento a 18 meses', '$20,000 / $50,000'],
  ['Inicio', 'Capital social y Utilidades retenidas', '$55,000 / $10,000'],
  ['Día 1', 'El banco deposita un préstamo con pago único dentro de 18 meses', '$200,000'],
  ['Día 2', 'Compra de materiales de oficina con cargo a Bancos', '$4,000'],
  ['Cierre', 'Ajuste por consumo de materiales comprados', '$1,500'],
]

const calculos = [
  { etiqueta: 'Activo circulante inicial', valor: 85000, explicacion: '$40,000 en Bancos + $15,000 en Clientes + $30,000 en Mercancías.' },
  { etiqueta: 'Capital contable inicial', valor: 65000, explicacion: '$135,000 de activo − $70,000 de pasivo. También obtienes $65,000 al sumar $55,000 de Capital social y $10,000 de Utilidades retenidas.' },
  { etiqueta: 'Saldo final de Bancos', valor: 236000, explicacion: '$40,000 + $200,000 del préstamo − $4,000 de la compra.' },
  { etiqueta: 'Materiales disponibles al cierre', valor: 2500, explicacion: '$4,000 de materiales comprados − $1,500 consumidos.' },
  { etiqueta: 'Activo circulante final', valor: 283500, explicacion: '$236,000 en Bancos + $15,000 en Clientes + $30,000 en Mercancías + $2,500 en Materiales.' },
  { etiqueta: 'Pasivo a corto plazo final', valor: 20000, explicacion: 'Solo Proveedores vence durante los próximos 12 meses.' },
  { etiqueta: 'Pasivo a largo plazo final', valor: 250000, explicacion: '$50,000 del Documento por pagar + $200,000 del Préstamo bancario.' },
  { etiqueta: 'Capital contable final', valor: 63500, explicacion: '$55,000 de Capital social + $10,000 de Utilidades retenidas − $1,500 del gasto del periodo.' },
  { etiqueta: 'Activo total final', valor: 333500, explicacion: '$283,500 de activo circulante + $50,000 de equipo. También equivale a $270,000 de pasivo + $63,500 de capital.' },
]

function SolucionClasificacion() {
  return (
    <details>
      <summary>Ver los asientos y comprobar la ecuación contable</summary>
      <ol>
        <li>Carga Bancos y abona Préstamo bancario por $200,000.</li>
        <li>Carga Materiales de oficina y abona Bancos por $4,000.</li>
        <li>Carga Gasto de materiales y abona Materiales de oficina por $1,500.</li>
      </ol>
      <p>Al cierre, el activo de $333,500 equivale a $270,000 de pasivo más $63,500 de capital. El préstamo aumenta el dinero y la deuda. El consumo de materiales reduce el activo y el resultado del periodo.</p>
    </details>
  )
}

export default function Uni1Tema3() {
  return (
    <>
      <Cuestionario id="clasificacion" listaPreguntas={preguntas} />
      <EjercicioPractico
        id="clasificacion"
        titulo="Ejercicio práctico · La Casa del Sabor"
        descripcion="Caso simulado en pesos mexicanos. Todos los saldos corresponden al mismo corte. Usa un ciclo de operación menor a 12 meses y omite IVA, intereses y depreciación."
        pista="Clasifica los saldos iniciales, registra las tres operaciones y comprueba que el activo final sea igual al pasivo más el capital."
        datos={operaciones}
        campos={calculos}
        solucion={<SolucionClasificacion />}
      />
    </>
  )
}