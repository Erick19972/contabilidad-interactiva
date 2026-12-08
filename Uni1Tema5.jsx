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
    : `✗ Incorrecto. La opción correcta es ${String.fromCharCode(65 + pregunta.correcta)}. ${pregunta.opciones[pregunta.correcta]}`}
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
        {campos.map(({ etiqueta, valor, explicacion, unidad }, indice) => {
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
                  {' · '}{unidad ? `${valor}${unidad}` : moneda.format(valor)}. {explicacion}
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
  ['Si el asiento original del Diario registró $5,000 en lugar de $500 y se copió fielmente al Mayor, ¿dónde nació el error?', ['En el Diario', 'En el Mayor', 'En el balance', 'En las notas'], 0, 'El Mayor heredó el error del asiento original. Si el Diario estuviera correcto y el importe se cambiara al trasladarlo, el error sería del traspaso.'],
  ['¿Cómo corriges una operación del periodo registrada en la cuenta equivocada?', ['Borras el asiento original', 'La corriges con un asiento documentado que conserva la trazabilidad', 'Cambias solamente el total del balance', 'La registras otra vez sin revertir ni reclasificar'], 1, 'El asiento de corrección deja evidencia del registro original y de las cuentas afectadas.'],
  ['Si omites la depreciación del mes, ¿cómo quedan el equipo neto y la utilidad?', ['Ambos subvaluados', 'Equipo sobrevaluado y utilidad subvaluada', 'Ambos sobrevaluados', 'Ambos correctos si no hubo pagos'], 2, 'Falta reconocer el gasto y la depreciación acumulada. Por ello el valor neto del equipo y la utilidad quedan por encima de lo que corresponde.'],
  ['Al cierre quedó un mes de cobertura consumida de un seguro pagado por anticipado. ¿Qué ajuste corresponde?', ['Aumentar Bancos y disminuir el gasto', 'Aumentar el anticipo y el pasivo', 'Aumentar el ingreso y reducir el anticipo', 'Cargar el gasto de seguros y abonar el seguro pagado por anticipado'], 3, 'La parte consumida se reconoce como gasto. El activo conserva la cobertura pendiente.'],
  ['Entregaste un pedido de $2,000 a crédito y omitiste registrarlo. Su costo ya está contabilizado. ¿Qué ajuste falta?', ['Cargo a Clientes y abono a Ventas', 'Cargo a Bancos y abono a Ventas', 'Cargo a Ventas y abono a Clientes', 'Cargo a Inventario y abono a Proveedores'], 0, 'La venta ya se devengó y existe un derecho de cobro. El efectivo aumentará al cobrarla.'],
  ['Los empleados ya trabajaron, pero sus sueldos se pagarán el próximo mes. ¿Qué ocurre al reconocerlos?', ['Disminuyen inmediatamente Bancos y el pasivo', 'Aumentan el gasto y el pasivo a corto plazo', 'Aumentan los ingresos y Clientes', 'Aumentan el gasto y el efectivo'], 1, 'Se reconoce el gasto en el periodo trabajado y la obligación en Sueldos por pagar.'],
  ['¿Qué secuencia corresponde al proceso de análisis de tu guía?', ['Seleccionar herramientas, decidir y después definir el objetivo', 'Interpretar, definir objetivos, formular preguntas y medir', 'Definir objetivos, formular preguntas y criterios, seleccionar herramientas e interpretar', 'Proyectar ventas, comparar y después elegir el objetivo'], 2, 'El objetivo guía las preguntas y las herramientas. La interpretación relaciona los resultados con la realidad del negocio.'],
  ['Con $62,000 de activo circulante y $40,000 de pasivo circulante, ¿cuál es el capital de trabajo?', ['$102,000', '$40,000', '$62,000', '$22,000'], 3, 'Capital de trabajo = activo circulante − pasivo circulante. La diferencia ayuda a evaluar la posición de corto plazo.'],
  ['Según el esquema didáctico de tu material, ¿qué indica un activo circulante de $30,000 frente a un pasivo circulante de $45,000?', ['Desequilibrio de corto plazo', 'Máxima estabilidad', 'Capital de trabajo positivo', 'Que las utilidades retenidas son negativas'], 0, 'El capital de trabajo es −$15,000. Para estimar la capacidad de pago también debes revisar los vencimientos y los cobros esperados.'],
  ['¿Cuál de estos cálculos corresponde a un análisis vertical?', ['Comparar las ventas de abril con las de mayo', 'Dividir el costo de ventas entre las ventas del mismo mes', 'Comparar el margen del negocio con el promedio del sector', 'Medir el crecimiento de los cobros en tres años'], 1, 'El análisis vertical mide el peso relativo de una partida dentro del mismo periodo.'],
  ['Las ventas pasan de $80,000 a $100,000. ¿Cuál es el aumento porcentual en el análisis horizontal?', ['20%', '80%', '25%', '125%'], 2, 'El periodo anterior es la base. ($100,000 − $80,000) ÷ $80,000 × 100 = 25%.'],
  ['¿Cómo se clasifican, en orden, la razón circulante, el margen neto y el rendimiento sobre activos promedio?', ['Dinámica, estática y estático-dinámica', 'Estática, estático-dinámica y dinámica', 'Estático-dinámica, dinámica y estática', 'Estática, dinámica y estático-dinámica'], 3, 'La razón circulante usa el balance. El margen usa resultados. El rendimiento sobre activos combina utilidad del periodo con activos promedio.'],
  ['¿Qué evaluación responde a si las ventas generadas justifican los activos utilizados?', ['Rotación de activos', 'Liquidez inmediata', 'Clasificación de pasivos', 'Presentación de notas'], 0, 'La rotación relaciona las ventas con los activos promedio. Para evaluar utilidades y deuda también se revisan el rendimiento, la solvencia y la cobertura.'],
  ['¿Qué aportan las notas a los estados financieros?', ['Reemplazan el análisis de los estados comparativos', 'Aclaran políticas contables, contingencias y compromisos contractuales', 'Garantizan que todos los cobros se concretarán', 'Sustituyen el balance general'], 1, 'Las notas explican los criterios usados y hechos relevantes. Los vencimientos contractuales pueden cambiar cómo interpretas un problema de liquidez.'],
  ['¿Cómo usarías indicadores de varios meses y una razón estándar del sector?', ['Aplicando el promedio del sector como mínimo obligatorio', 'Proyectando el futuro con una sola cifra mensual', 'Observando tendencias y comparando periodos y negocios similares', 'Promediando indicadores aunque midan cosas diferentes'], 2, 'Las tendencias muestran la evolución. La referencia sectorial aporta contexto si las empresas, políticas y periodos son comparables.'],
].map(([texto, opciones, correcta, explicacion]) => ({ texto, opciones, correcta, explicacion }))

const datos = [
  ['Mes anterior', 'Ventas del periodo anterior', '$80,000'],
  ['Mes actual', 'Ventas registradas', '$98,000'],
  ['Mes actual', 'Costo de ventas registrado', '$55,000'],
  ['Mes actual', 'Otros gastos de operación registrados', '$25,000'],
  ['Antes del ajuste', 'Activo circulante', '$60,000'],
  ['Antes del ajuste', 'Pasivo a corto plazo', '$36,000'],
  ['Omisión 1', 'Pedido entregado a crédito, cobrable a 30 días. Su costo ya está incluido.', '$2,000'],
  ['Omisión 2', 'Sueldos devengados y pendientes de pago el próximo mes', '$4,000'],
  ['Omisión 3', 'Depreciación omitida del equipo de cocina', '$1,000'],
]

const campos = [
  { etiqueta: 'Ventas ajustadas del mes', valor: 100000, explicacion: 'Suma $98,000 registrados y $2,000 de la venta a crédito.' },
  { etiqueta: 'Utilidad ajustada', valor: 15000, explicacion: '$100,000 − $55,000 − $25,000 − $4,000 − $1,000.' },
  { etiqueta: 'Activo circulante ajustado', valor: 62000, explicacion: '$60,000 + $2,000 en Clientes. La depreciación reduce el activo no circulante.' },
  { etiqueta: 'Pasivo a corto plazo ajustado', valor: 40000, explicacion: '$36,000 + $4,000 en Sueldos por pagar.' },
  { etiqueta: 'Capital de trabajo ajustado', valor: 22000, explicacion: '$62,000 − $40,000. Antes del ajuste era de $24,000.' },
  { etiqueta: 'Razón circulante ajustada (escribe un decimal, por ejemplo 1.20)', valor: 1.55, unidad: ' veces', explicacion: '$62,000 ÷ $40,000. Por cada peso de deuda a corto plazo hay $1.55 en activos circulantes, que incluyen cuentas por cobrar.' },
  { etiqueta: 'Costo de ventas como porcentaje de ventas (escribe el número sin %)', valor: 55, unidad: '%', explicacion: 'Análisis vertical: $55,000 ÷ $100,000 × 100.' },
  { etiqueta: 'Crecimiento de ventas frente al mes anterior (escribe el número sin %)', valor: 25, unidad: '%', explicacion: 'Análisis horizontal: ($100,000 − $80,000) ÷ $80,000 × 100.' },
  { etiqueta: 'Margen ajustado del caso (escribe el número sin %)', valor: 15, unidad: '%', explicacion: '$15,000 ÷ $100,000 × 100. Quedan $15 de utilidad por cada $100 de ventas, sin considerar impuestos.' },
]

function SolucionGestion() {
  return (
    <details>
      <summary>Ver ajustes e interpretación</summary>
      <ol>
        <li>Carga Clientes y abona Ventas por $2,000.</li>
        <li>Carga Gasto de sueldos y abona Sueldos por pagar por $4,000.</li>
        <li>Carga Gasto de depreciación y abona Depreciación acumulada por $1,000.</li>
      </ol>
      <p>
        Las ventas crecieron 25%, pero los ajustes redujeron la utilidad de $18,000 a $15,000
        y el capital de trabajo de $24,000 a $22,000. Ninguno de esos tres ajustes movió
        efectivo al registrarse. Antes de comprar equipo, compara las fechas de cobro
        con los vencimientos y revisa el efectivo disponible.
      </p>
    </details>
  )
}

export default function Uni1Tema5() {
  return (
    <>
      <Cuestionario id="gestion-financiera" listaPreguntas={preguntas} />
      <EjercicioPractico
        id="gestion-financiera"
        titulo="Ejercicio práctico · ¿Puede La Casa del Sabor comprar equipo?"
        descripcion="Caso simulado en pesos mexicanos, sin IVA ni impuesto sobre la utilidad. Los meses son comparables y solo aplican los ajustes indicados."
        pista="Corrige primero las omisiones. Después compara los dos meses y calcula los indicadores con las cifras ajustadas."
        datos={datos}
        campos={campos}
        solucion={<SolucionGestion />}
      />
    </>
  )
}
