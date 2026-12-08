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
    : `✗ Incorrecto. Elegiste ${String.fromCharCode(65 + respuesta)}. La opción correcta es ${String.fromCharCode(65 + pregunta.correcta)}: ${pregunta.opciones[pregunta.correcta]}`}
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
  {
    texto: '¿Qué ocurre exactamente en el punto de equilibrio?',
    opciones: ['El efectivo final es cero', 'Los ingresos igualan los costos totales y la utilidad es cero', 'Las ventas cubren únicamente los costos fijos', 'La utilidad equivale al margen unitario'],
    correcta: 1,
    explicacion: 'Los ingresos cubren tanto los costos variables como los fijos del periodo.',
  },
  {
    texto: '¿Cuál es un costo fijo mensual en este modelo?',
    opciones: ['El pan de cada pedido', 'La carne de cada hamburguesa', 'La caja de cada entrega', 'La renta mensual pactada'],
    correcta: 3,
    explicacion: 'La renta total permanece igual dentro del rango de actividad analizado.',
  },
  {
    texto: '¿Cuál es un costo variable por hamburguesa?',
    opciones: ['Ingredientes y empaque por pedido', 'Renta mensual pactada', 'Licencia anual de operación', 'Cuota mensual fija de internet'],
    correcta: 0,
    explicacion: 'Cada hamburguesa adicional consume ingredientes y un empaque.',
  },
  {
    texto: 'Si vendes a $140 y gastas $80 por pedido, ¿cuál es tu margen de contribución unitario?',
    opciones: ['$80', '$140', '$60', '$220'],
    correcta: 2,
    explicacion: '$140 − $80 = $60. Esa cantidad contribuye primero a cubrir los costos fijos.',
  },
  {
    texto: '¿Qué fórmula calcula el punto de equilibrio en unidades?',
    opciones: ['Precio ÷ costo variable unitario', 'Costos fijos totales ÷ margen de contribución unitario', 'Costos fijos totales ÷ precio', 'Costos variables totales ÷ margen unitario'],
    correcta: 1,
    explicacion: 'Divide lo que debes cubrir en el periodo entre lo que aporta cada unidad.',
  },
  {
    texto: 'El cálculo da 111.5 pulseras. ¿Cuántas unidades completas necesitas vender para cubrir costos?',
    opciones: ['110', '111', '111.5', '112'],
    correcta: 3,
    explicacion: 'Redondea hacia arriba. Con 111 todavía faltaría contribución. Con 112 se cubren los costos y queda una pequeña utilidad.',
  },
  {
    texto: 'Si necesitas vender 150 pedidos a $140 para llegar al equilibrio, ¿cuánto representan en ventas?',
    opciones: ['$21,000', '$12,000', '$9,000', '$1,500'],
    correcta: 0,
    explicacion: '150 × $140 = $21,000 de ingresos. De ellos, $12,000 cubren costos variables y $9,000 los fijos.',
  },
  {
    texto: 'Si vendes 120 pedidos con un margen unitario de $60 y costos fijos de $9,000, ¿qué resultado obtienes?',
    opciones: ['Utilidad de $7,200', 'Utilidad de $1,800', 'Pérdida de $1,800', 'Equilibrio'],
    correcta: 2,
    explicacion: '120 × $60 = $7,200 de contribución total. Al restar $9,000 queda una pérdida de $1,800.',
  },
  {
    texto: 'Si sube el costo variable de $80 a $90 y mantienes el precio en $140, ¿qué pasa con tu punto de equilibrio?',
    opciones: ['Baja porque cada pedido aporta más', 'Sube porque cada pedido aporta menos', 'Queda igual porque la renta sigue igual', 'Se vuelve cero'],
    correcta: 1,
    explicacion: 'El margen baja de $60 a $50. Con costos fijos de $9,000, pasas de 150 a 180 pedidos.',
  },
  {
    texto: 'Si tus costos fijos aumentan y el margen unitario sigue positivo y sin cambios, ¿qué ocurre?',
    opciones: ['Necesitas menos unidades', 'El margen unitario disminuye automáticamente', 'El punto de equilibrio queda igual', 'Necesitas más unidades'],
    correcta: 3,
    explicacion: 'Cada pedido aporta lo mismo, pero ahora hay un costo fijo mayor por cubrir.',
  },
  {
    texto: 'Con costos fijos positivos, ¿qué sucede si el precio es igual o menor que el costo variable unitario?',
    opciones: ['No hay un volumen de ventas que cubra todos los costos', 'El negocio alcanza el equilibrio en una unidad', 'El punto de equilibrio baja automáticamente', 'Cada pedido cubre parte de la renta'],
    correcta: 0,
    explicacion: 'Con un margen cero cada venta cubre justo su propio costo variable. Con un margen negativo cada venta aumenta la pérdida.',
  },
  {
    texto: '¿Qué pasa si omites la renta al calcular los costos fijos?',
    opciones: ['El margen unitario baja automáticamente', 'El punto de equilibrio queda sobreestimado', 'El punto de equilibrio queda subestimado', 'La renta se convierte en costo variable'],
    correcta: 2,
    explicacion: 'Al usar costos fijos incompletos, calculas menos unidades de las que realmente necesitas. Corrige el registro antes de decidir.',
  },
  {
    texto: 'En el caso Grand Bazar, las piedras volcánicas requerían 481 paquetes y se vendían 150. Las pulseras requerían 112 y se vendían 200. ¿Qué muestra la comparación?',
    opciones: ['Ambos productos cubrían sus costos', 'Las piedras quedaban por debajo del umbral y las pulseras lo superaban', 'Las pulseras perdían dinero por vender 200', 'Ambos productos estaban exactamente en equilibrio'],
    correcta: 1,
    explicacion: 'Comparar las ventas reales con el mínimo de cada producto ayuda a evaluar el cambio de oferta bajo los costos y precios del caso.',
  },
  {
    texto: '¿Cuántos pedidos necesitas para obtener $3,000 de utilidad con $9,000 de costos fijos y $60 de margen por pedido?',
    opciones: ['50', '150', '180', '200'],
    correcta: 3,
    explicacion: 'La contribución total debe cubrir $9,000 de costos fijos y $3,000 de utilidad. $12,000 ÷ $60 = 200 pedidos.',
  },
  {
    texto: 'Si vendes por encima del punto de equilibrio, ¿qué necesitas revisar además para saber si podrás pagar a tiempo a tus proveedores?',
    opciones: ['El efectivo disponible y las fechas de cobro y pago', 'Solo el precio unitario', 'Solo el número de pedidos', 'Solo el costo del empaque'],
    correcta: 0,
    explicacion: 'El punto de equilibrio ayuda a analizar la rentabilidad. Para evaluar la capacidad de pago también necesitas conocer los flujos y los vencimientos.',
  },
]

const datos = [
  ['Escenario base', 'Precio de venta por pedido de hamburguesa con papas', '$140'],
  ['Escenario base', 'Costo variable por pedido, incluidos ingredientes y empaque', '$80'],
  ['Escenario base', 'Costos fijos mensuales', '$9,000'],
  ['Escenario base', 'Pedidos vendidos en el mes', '180'],
  ['Escenario alternativo', 'Nuevo costo variable por pedido, con el mismo precio y costos fijos', '$90'],
  ['Meta', 'Utilidad mensual deseada con los costos del escenario base', '$3,000'],
]

const campos = [
  { etiqueta: 'Margen de contribución por pedido', valor: 60, explicacion: '$140 − $80 = $60 por pedido.' },
  { etiqueta: 'Pedidos mínimos para cubrir los costos', valor: 150, unidad: ' pedidos', explicacion: '$9,000 ÷ $60 = 150 pedidos al mes.' },
  { etiqueta: 'Ingresos en el punto de equilibrio', valor: 21000, explicacion: '150 pedidos × $140 = $21,000.' },
  { etiqueta: 'Costo variable total con 180 pedidos', valor: 14400, explicacion: '180 × $80 = $14,400.' },
  { etiqueta: 'Costo total con 180 pedidos', valor: 23400, explicacion: '$14,400 de costos variables + $9,000 de costos fijos.' },
  { etiqueta: 'Utilidad con 180 pedidos', valor: 1800, explicacion: '180 × $140 − $23,400 = $1,800. También puedes multiplicar los 30 pedidos por encima del equilibrio por $60.' },
  { etiqueta: 'Nuevo punto de equilibrio con costo variable de $90', valor: 180, unidad: ' pedidos', explicacion: '$9,000 ÷ ($140 − $90) = 180 pedidos.' },
  { etiqueta: 'Utilidad con 180 pedidos en el escenario alternativo', valor: 0, explicacion: '180 × ($140 − $90) − $9,000 = $0.' },
  { etiqueta: 'Pedidos necesarios para ganar $3,000 con los costos originales', valor: 200, unidad: ' pedidos', explicacion: '($9,000 + $3,000) ÷ $60 = 200 pedidos.' },
]

function SolucionEquilibrio() {
  return (
    <details>
      <summary>Ver la comprobación y comparar los escenarios</summary>
      <p>
        A 150 pedidos, los ingresos son $21,000. Los costos totales también
        son $21,000 ($9,000 + 150 × $80). La utilidad es $0.
      </p>
      <p>
        Con 180 pedidos, la utilidad es de $1,800 en el escenario base.
        Un aumento de $10 en el costo de cada pedido absorbe esos $1,800
        y deja la utilidad en $0. Para evaluar un cambio de precio, calcula
        el nuevo margen y estima cómo respondería la demanda.
      </p>
    </details>
  )
}

export default function Uni1Tema6() {
  return (
    <>
      <Cuestionario id="punto-equilibrio" listaPreguntas={preguntas} />
      <EjercicioPractico
        id="punto-equilibrio"
        titulo="Ejercicio práctico · La Casa del Sabor"
        descripcion="Caso simulado en pesos mexicanos para un mes y un solo producto. Supón que el precio y el costo variable unitario se mantienen dentro de cada escenario. Captura los resultados sin unidades."
        pista="Resta el costo variable al precio para obtener el margen. Divide los costos fijos entre ese margen y redondea hacia arriba si necesitas unidades enteras."
        datos={datos}
        campos={campos}
        solucion={<SolucionEquilibrio />}
      />
    </>
  )
}