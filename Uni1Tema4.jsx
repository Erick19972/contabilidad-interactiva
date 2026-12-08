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
    : `✗ Incorrecto. La respuesta correcta es: ${pregunta.opciones[pregunta.correcta]}.`}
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
  ['¿Para qué sirven en conjunto los estados financieros?', ['Para sustituir los registros contables', 'Para evaluar la situación, el desempeño y los flujos de efectivo', 'Para garantizar utilidades futuras', 'Para reportar solamente impuestos'], 1, 'Organizan la información contable para que administradores, inversionistas y acreedores puedan tomar decisiones.'],
  ['¿Qué estado muestra cuánto ganó o perdió la empresa durante el mes?', ['Estado de situación financiera', 'Estado de flujos de efectivo', 'Estado de cambios en el capital contable', 'Estado de resultados'], 3, 'El estado de resultados reúne los ingresos, costos y gastos del periodo.'],
  ['¿Qué estado muestra los activos, pasivos y capital al 31 de diciembre?', ['Estado de situación financiera', 'Estado de resultados', 'Estado de flujos de efectivo', 'Estado de cambios en el capital contable'], 0, 'El balance general presenta la posición financiera en una fecha específica.'],
  ['¿Qué estado explica las aportaciones, dividendos y resultados que modificaron el patrimonio?', ['Estado de resultados', 'Estado de flujos de efectivo', 'Estado de cambios en el capital contable', 'Estado de situación financiera'], 2, 'Reconcilia el capital inicial y final mediante los resultados y los movimientos de los propietarios.'],
  ['¿Qué estado explica de dónde entró el dinero y en qué se utilizó?', ['Estado de cambios en el capital contable', 'Estado de flujos de efectivo', 'Estado de resultados', 'Balanza de comprobación'], 1, 'El estado de flujos clasifica las entradas y salidas en operación, inversión y financiamiento.'],
  ['¿Qué encabezado identifica correctamente un estado de resultados mensual?', ['La Casa del Sabor · Estado de resultados · Al 31 de diciembre', 'Estado de resultados · Diciembre', 'La Casa del Sabor · Balance general · Del 1 al 31 de diciembre', 'La Casa del Sabor · Estado de resultados · Del 1 al 31 de diciembre'], 3, 'El encabezado identifica la entidad, el informe y el periodo. En el formato de tu guía, las firmas identifican a quienes elaboran, revisan y autorizan.'],
  ['Con ventas de $50,000, costo de ventas de $20,000 y gastos de $10,000, ¿cuál es la utilidad antes de impuestos?', ['$20,000', '$30,000', '$40,000', '$60,000'], 0, 'La utilidad bruta es $30,000. Al restar $10,000 de gastos, quedan $20,000 antes de impuestos.'],
  ['¿Cómo se relaciona la utilidad neta con el estado de cambios en el capital contable?', ['Se registra como una aportación de socios', 'Aumenta automáticamente el efectivo en el mismo importe', 'Se incorpora al capital ganado como resultado del periodo', 'Se presenta como un préstamo por pagar'], 2, 'La utilidad neta aumenta el capital ganado. Una pérdida lo disminuye.'],
  ['Si el capital inicial es $40,000, la utilidad es $20,000 y se pagan $3,000 de dividendos declarados este mes, ¿cuánto queda de capital?', ['$60,000', '$57,000', '$63,000', '$37,000'], 1, '$40,000 + $20,000 − $3,000 = $57,000. Este saldo final se presenta en el balance general.'],
  ['Se entrega un pedido de $15,000 a crédito y se cobrará el próximo mes. ¿Cómo afecta los informes de este mes?', ['Aumentan el efectivo y las ventas este mes', 'Solo aumenta el flujo de inversión', 'Se reconoce la venta hasta el cobro', 'Aumentan los ingresos y Clientes, sin entrada de efectivo este mes'], 3, 'Por devengación se reconoce la venta al entregar el pedido. El flujo de operación registra el efectivo cuando se cobra.'],
  ['¿Cómo se clasifican, respectivamente, un cobro a clientes, la compra de equipo al contado y el depósito de un préstamo recibido?', ['Operación, inversión y financiamiento', 'Inversión, operación y financiamiento', 'Financiamiento, inversión y operación', 'Operación, financiamiento e inversión'], 0, 'Cobrar ventas forma parte de la operación. Comprar equipo es inversión. Recibir un préstamo es financiamiento.'],
  ['¿Por qué la depreciación puede reducir la utilidad sin reducir el efectivo del mes?', ['Porque es una distribución de dividendos', 'Porque es una entrada de financiamiento', 'Porque reconoce el desgaste contable sin un desembolso en ese momento', 'Porque solo se registra en el estado de flujos'], 2, 'La depreciación distribuye el importe depreciable a lo largo de la vida útil. En el método directo, no aparece como un pago.'],
  ['¿Qué cifra del estado de flujos de efectivo debe coincidir con la del balance al cierre?', ['El flujo neto de operación', 'El saldo final de efectivo y equivalentes', 'El saldo inicial de efectivo', 'El aumento neto de efectivo del periodo'], 1, 'Efectivo inicial más el cambio neto da el saldo final. En este caso el balance presenta ese saldo en Bancos.'],
  ['¿Qué debería revisar un proveedor que evalúa otorgar crédito a 30 días?', ['Solo la utilidad bruta', 'Solo el capital social', 'Solo la compra de maquinaria', 'El efectivo disponible, las obligaciones próximas y los flujos de operación'], 3, 'La liquidez depende de la capacidad de pagar compromisos cercanos. Una empresa rentable puede tener dinero pendiente de cobrar.'],
  ['¿Qué diferencia hay entre el balance en forma de cuenta y en forma de reporte?', ['La forma de cuenta coloca Activo frente a Pasivo y Capital, y la de reporte los presenta verticalmente', 'La forma de reporte excluye el capital', 'La forma de cuenta muestra ingresos y gastos', 'La forma de reporte cubre un periodo y la de cuenta una fecha'], 0, 'Ambos formatos presentan la misma igualdad contable y corresponden a la misma fecha.'],
].map(([texto, opciones, correcta, explicacion]) => ({ texto, opciones, correcta, explicacion }))

const operaciones = [
  ['Inicio', 'Bancos $20,000 y Equipo neto $30,000. Deuda $10,000 y Capital contable $40,000.', '$50,000 de activo'],
  ['1', 'Ventas realizadas. Se cobran $35,000 y el resto queda en Clientes.', '$50,000'],
  ['2', 'Costo de los insumos vendidos, comprados y pagados en el mes.', '$20,000'],
  ['3', 'Gastos de operación pagados en efectivo.', '$8,000'],
  ['4', 'Depreciación del equipo durante el mes.', '$2,000'],
  ['5', 'Compra de equipo pagada en efectivo.', '$12,000'],
  ['6', 'Préstamo bancario recibido en efectivo.', '$10,000'],
  ['7', 'Dividendos declarados y pagados durante el mes.', '$3,000'],
]

const calculos = [
  { etiqueta: 'Resultados · Utilidad bruta', valor: 30000, explicacion: '$50,000 de ventas − $20,000 de costo de ventas.' },
  { etiqueta: 'Resultados · Utilidad neta del caso', valor: 20000, explicacion: '$30,000 de utilidad bruta − $8,000 de gastos − $2,000 de depreciación. Se omiten impuestos.' },
  { etiqueta: 'Cambios en el capital · Capital final', valor: 57000, explicacion: '$40,000 de capital inicial + $20,000 de utilidad − $3,000 de dividendos.' },
  { etiqueta: 'Flujos · Flujo neto de operación', valor: 7000, explicacion: '$35,000 cobrados − $20,000 de insumos pagados − $8,000 de gastos pagados.' },
  { etiqueta: 'Flujos · Salida de efectivo por inversión (importe positivo)', valor: 12000, explicacion: 'La compra de equipo representa una salida de $12,000. Su efecto en el flujo es −$12,000.' },
  { etiqueta: 'Flujos · Flujo neto de financiamiento', valor: 7000, explicacion: '$10,000 del préstamo − $3,000 de dividendos. Para este ejercicio, el pago de dividendos se presenta en financiamiento.' },
  { etiqueta: 'Flujos y balance · Efectivo final', valor: 22000, explicacion: '$20,000 iniciales + $7,000 de operación − $12,000 de inversión + $7,000 de financiamiento.' },
  { etiqueta: 'Balance · Activo total final', valor: 77000, explicacion: '$22,000 en Bancos + $15,000 en Clientes + $40,000 de Equipo neto ($30,000 + $12,000 − $2,000).' },
  { etiqueta: 'Balance · Pasivo total final', valor: 20000, explicacion: '$10,000 de deuda inicial + $10,000 del préstamo recibido.' },
]

function SolucionEstados() {
  return (
    <details>
      <summary>Ver cómo se conectan los cuatro estados</summary>
      <ol>
        <li>El estado de resultados muestra una utilidad de $20,000.</li>
        <li>El estado de cambios en el capital incorpora esa utilidad y los dividendos. El capital termina en $57,000.</li>
        <li>El flujo de efectivo explica un aumento de $2,000. El efectivo termina en $22,000.</li>
        <li>El balance presenta ese efectivo y ese capital. El activo de $77,000 equivale a $20,000 de pasivo más $57,000 de capital.</li>
      </ol>
      <p>Compara las tres cifras del caso. La utilidad fue de $20,000, el flujo de operación de $7,000 y el saldo final de efectivo de $22,000. Cada una mide algo distinto.</p>
    </details>
  )
}

export default function Uni1Tema4() {
  return (
    <>
      <Cuestionario id="estados-financieros" listaPreguntas={preguntas} />
      <EjercicioPractico
        id="estados-financieros"
        titulo="Ejercicio práctico · La Casa del Sabor"
        descripcion="Caso simulado en pesos mexicanos. Usa solo las operaciones del mes indicadas y omite impuestos e intereses."
        pista="Separa ventas de cobros. Calcula la utilidad y el capital final. Después calcula el efectivo final y comprueba que Activo = Pasivo + Capital."
        datos={operaciones}
        campos={calculos}
        solucion={<SolucionEstados />}
      />
    </>
  )
}