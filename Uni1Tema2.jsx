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
  {respuesta === pregunta.correcta ? (
    '✓ Correcto.'
  ) : (
    <>
      ✗ Incorrecto. Elegiste {String.fromCharCode(65 + respuesta)}.
      {' '}La opción correcta es {String.fromCharCode(65 + pregunta.correcta)}:
      {' '}{pregunta.opciones[pregunta.correcta]}.
    </>
  )}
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

const preguntasEstructura = [
  {
    texto: 'Si el precio del café puede subir y el presupuesto es limitado, ¿para qué sirve la información contable?',
    opciones: [
      'Para conocer con certeza el precio futuro del café',
      'Para comparar costos, planear compras y decidir cómo usar el dinero disponible',
      'Para determinar cuánto se puede gastar mirando solo las ventas',
      'Para calcular cuánto comprar sin revisar inventarios',
    ],
    correcta: 1,
    explicacion: 'La contabilidad apoya la planeación, el control y la toma de decisiones cuando hay recursos escasos e incertidumbre.',
  },
  {
    texto: '¿Por qué se dice que la contabilidad es el lenguaje de los negocios?',
    opciones: [
      'Porque utiliza las mismas claves de cuenta en todas las empresas',
      'Porque sustituye la misión y los objetivos de la organización',
      'Porque solo comunica información a los accionistas',
      'Porque comunica la situación financiera y los resultados a usuarios internos y externos',
    ],
    correcta: 3,
    explicacion: 'Un gerente puede usar los datos para planear compras y un acreedor para evaluar la capacidad de pago.',
  },
  {
    texto: 'Una cafetería compra mercancía a crédito. ¿Cuál es la operación y cuál es el asiento?',
    opciones: [
      'La compra es la operación y su anotación en el diario es el asiento',
      'La compra es el asiento y su anotación es la operación',
      'La factura es el saldo y el pago posterior es el asiento de compra',
      'El inventario es la operación y la factura es el saldo',
    ],
    correcta: 0,
    explicacion: 'La operación es el hecho económico. El asiento registra su efecto, por ejemplo, con un cargo a Inventario y un abono a Proveedores.',
  },
  {
    texto: '¿Qué utilidad tiene la cuenta de mayor de Efectivo?',
    opciones: [
      'Mostrar únicamente el saldo inicial del negocio',
      'Agrupar todos los activos en un solo importe',
      'Reunir los movimientos de Efectivo y permitir calcular su saldo',
      'Listar los nombres y códigos de todas las cuentas',
    ],
    correcta: 2,
    explicacion: 'Una cuenta contable registra los cambios de un concepto específico. En el mayor de Efectivo se concentran sus entradas y salidas.',
  },
  {
    texto: '¿Cómo se registran los movimientos en una cuenta T?',
    opciones: [
      'Los cargos a la derecha y los abonos a la izquierda',
      'Los cargos en el Debe, a la izquierda, y los abonos en el Haber, a la derecha',
      'Las entradas siempre a la izquierda y las salidas siempre a la derecha, en cualquier cuenta',
      'Los activos a la izquierda y los pasivos a la derecha de la misma cuenta',
    ],
    correcta: 1,
    explicacion: 'Cargo, débito y Debe corresponden al lado izquierdo. Abono, crédito y Haber corresponden al derecho. El efecto depende de la naturaleza de la cuenta.',
  },
  {
    texto: 'En el catálogo del ejemplo, ¿qué indica el código 2101 de Proveedores?',
    opciones: [
      'Que Proveedores es una cuenta de activo',
      'Que Proveedores tiene un saldo de $2,101',
      'Que se trata del asiento número 2101',
      'Que Proveedores pertenece al grupo 2, Pasivo',
    ],
    correcta: 3,
    explicacion: 'El catálogo ordena las cuentas por código y nombre. En este ejemplo, 1 es Activo, 2 Pasivo, 3 Capital, 4 Ingreso y 5 Gasto.',
  },
  {
    texto: '¿Cuál es la naturaleza normal de los cinco grupos de cuentas del material?',
    opciones: [
      'Activo y gasto son deudores. Pasivo, capital e ingreso son acreedores.',
      'Activo e ingreso son deudores. Pasivo, capital y gasto son acreedores.',
      'Activo y gasto son acreedores. Pasivo, capital e ingreso son deudores.',
      'Activo, pasivo y capital son deudores. Ingreso y gasto son acreedores.',
    ],
    correcta: 0,
    explicacion: 'Activo y gasto aumentan con cargos. Pasivo, capital e ingreso aumentan con abonos.',
  },
  {
    texto: 'Si Proveedores tiene $5,000 en el Haber y $3,000 en el Debe, ¿cuál es su saldo?',
    opciones: [
      '$8,000 acreedor',
      '$2,000 deudor',
      '$2,000 acreedor',
      '$0 porque hay movimientos en ambos lados',
    ],
    correcta: 2,
    explicacion: 'Haber − Debe = $5,000 − $3,000 = $2,000. Como el Haber es mayor, el saldo es acreedor.',
  },
  {
    texto: 'Compras mercancía por $6,000. Pagas $2,000 en efectivo y dejas $4,000 a crédito. ¿Cuál es el asiento correcto?',
    opciones: [
      'Cargo a Inventario por $6,000 y abono a Efectivo por $6,000',
      'Cargo a Inventario por $6,000 y abonos a Efectivo por $2,000 y a Proveedores por $4,000',
      'Cargos a Efectivo por $2,000 y a Proveedores por $4,000, y abono a Inventario por $6,000',
      'Cargo a Inventario por $4,000 y abono a Proveedores por $4,000',
    ],
    correcta: 1,
    explicacion: 'La partida doble admite más de dos cuentas. El cargo de $6,000 es igual a la suma de los dos abonos.',
  },
  {
    texto: '¿Cómo registras el pago de $3,000 de una deuda que ya estaba en Proveedores?',
    opciones: [
      'Cargo a Sueldos y abono a Efectivo',
      'Cargo a Efectivo y abono a Proveedores',
      'Cargo a Inventario y abono a Efectivo',
      'Cargo a Proveedores y abono a Efectivo',
    ],
    correcta: 3,
    explicacion: 'El cargo reduce la deuda y el abono reduce el efectivo. El pago liquida parte de una obligación registrada.',
  },
  {
    texto: '¿Cuál es el orden para analizar y registrar una operación?',
    opciones: [
      'Identificar las cuentas y sus cambios, clasificar, registrar y comprobar',
      'Registrar, clasificar, comprobar e identificar',
      'Comprobar, registrar, identificar y clasificar',
      'Clasificar, comprobar, registrar e identificar',
    ],
    correcta: 0,
    explicacion: 'Primero identificas qué cambió. Después clasificas las cuentas, decides el Debe o el Haber y compruebas que los importes coincidan.',
  },
  {
    texto: '¿Qué diferencia hay entre las cuentas patrimoniales y las cuentas de resultados?',
    opciones: [
      'Las patrimoniales son ingresos y gastos. Las de resultados son activos y pasivos.',
      'Las patrimoniales registran solo efectivo. Las de resultados registran solo créditos.',
      'Las patrimoniales incluyen activo, pasivo y capital. Las de resultados permiten determinar la utilidad o pérdida.',
      'Todas se cancelan al cierre de cada periodo.',
    ],
    correcta: 2,
    explicacion: 'Al cierre, las cuentas de ingresos y gastos se cancelan para determinar el resultado del periodo, que se incorpora al capital contable.',
  },
  {
    texto: '¿Qué opción relaciona correctamente inventario, depreciación y amortización?',
    opciones: [
      'Café para venta: gasto al comprarlo. Cafetera: amortización. Software de vida útil finita: depreciación.',
      'Café para venta: inventario. Cafetera: depreciación. Software de vida útil finita: amortización.',
      'Café para venta: pasivo. Cafetera: depreciación. Software de vida útil finita: inventario.',
      'Café para venta: capital. Cafetera: inventario. Software de vida útil finita: amortización.',
    ],
    correcta: 1,
    explicacion: 'El inventario incluye bienes destinados a la venta o al consumo productivo. La depreciación distribuye el importe depreciable de un activo tangible. La amortización hace lo propio con un intangible de vida útil finita.',
  },
  {
    texto: '¿Qué herramienta compara la cuenta Bancos con el estado de cuenta del banco?',
    opciones: [
      'Balance general',
      'Balanza de comprobación',
      'Auditoría financiera',
      'Conciliación bancaria',
    ],
    correcta: 3,
    explicacion: 'La conciliación explica diferencias con el banco. La balanza reúne los saldos de las cuentas, el balance general muestra la situación financiera y la auditoría examina la información financiera.',
  },
  {
    texto: 'Si un negocio tiene activos por $45,000 y pasivos por $12,000, ¿cuál es su capital contable?',
    opciones: [
      '$33,000',
      '$57,000',
      '$45,000',
      '$12,000',
    ],
    correcta: 0,
    explicacion: 'Activo = Pasivo + Capital. Por tanto, Capital = $45,000 − $12,000 = $33,000. Las aportaciones ya están reflejadas en el patrimonio.',
  },
]
const operacionesEstructura = [
  ['1 dic.', 'El dueño aporta dinero al negocio', '$30,000'],
  ['3 dic.', 'Compra café y vasos a crédito', '$5,000'],
  ['6 dic.', 'Vende de contado', '$8,000'],
  ['10 dic.', 'Paga sueldos en efectivo', '$2,500'],
  ['15 dic.', 'Paga parte de la deuda con el proveedor', '$3,000'],
  ['20 dic.', 'Vende de contado', '$4,000'],
]
const calculosEstructura = [
  {
    etiqueta: 'Total de cargos en la cuenta Efectivo',
    valor: 42000,
    explicacion: '$30,000 de aportación + $8,000 de la primera venta + $4,000 de la segunda = $42,000.',
  },
  {
    etiqueta: 'Total de abonos en la cuenta Efectivo',
    valor: 5500,
    explicacion: '$2,500 de sueldos + $3,000 de pago al proveedor = $5,500.',
  },
  {
    etiqueta: 'Saldo deudor de Efectivo',
    valor: 36500,
    explicacion: 'Debe $42,000 − Haber $5,500 = $36,500. Es deudor porque el Debe es mayor.',
  },
  {
    etiqueta: 'Saldo acreedor de Proveedores',
    valor: 2000,
    explicacion: 'Haber $5,000 − Debe $3,000 = $2,000. Es la deuda que aún queda pendiente.',
  },
  {
    etiqueta: 'Saldo acreedor de Ventas',
    valor: 12000,
    explicacion: '$8,000 + $4,000 = $12,000. La aportación del dueño se registró en Capital social.',
  },
  {
    etiqueta: 'Total de cargos del libro diario, considerando los seis asientos',
    valor: 52500,
    explicacion: '$30,000 + $5,000 + $8,000 + $2,500 + $3,000 + $4,000 = $52,500.',
  },
  {
    etiqueta: 'Total de abonos del libro diario, considerando los seis asientos',
    valor: 52500,
    explicacion: 'Los seis asientos tienen cargos y abonos iguales. El total de cada columna es $52,500.',
  },
  {
    etiqueta: 'Total de saldos deudores en la balanza de comprobación',
    valor: 44000,
    explicacion: 'Efectivo $36,500 + Inventario $5,000 + Sueldos $2,500 = $44,000.',
  },
  {
    etiqueta: 'Total de saldos acreedores en la balanza de comprobación',
    valor: 44000,
    explicacion: 'Proveedores $2,000 + Capital social $30,000 + Ventas $12,000 = $44,000.',
  },
]
const asientosEstructura = [
  ['1 dic.', 'Efectivo', 'Capital social', '$30,000'],
  ['3 dic.', 'Inventario', 'Proveedores', '$5,000'],
  ['6 dic.', 'Efectivo', 'Ventas', '$8,000'],
  ['10 dic.', 'Sueldos', 'Efectivo', '$2,500'],
  ['15 dic.', 'Proveedores', 'Efectivo', '$3,000'],
  ['20 dic.', 'Efectivo', 'Ventas', '$4,000'],
]
function SolucionEstructura() {
  return (
    <details>
      <summary>Ver los seis asientos resueltos</summary>
      <table>
        <thead>
          <tr>
            <th scope="col">Fecha</th>
            <th scope="col">Cuenta que se carga</th>
            <th scope="col">Cuenta que se abona</th>
            <th scope="col">Importe por lado</th>
          </tr>
        </thead>
        <tbody>
          {asientosEstructura.map(([fecha, debe, haber, importe]) => (
            <tr key={fecha}>
              <td>{fecha}</td>
              <td>{debe}</td>
              <td>{haber}</td>
              <td>{importe}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        El libro diario suma <strong>$52,500 por lado</strong> porque reúne
        todos los movimientos. La balanza suma <strong>$44,000 por lado</strong>
        {' '}porque presenta el saldo neto de cada cuenta.
      </p>
    </details>
  )
}

export default function Uni1Tema2() {
  return (
    <>
      <Cuestionario id="estructura" listaPreguntas={preguntasEstructura} />
      <EjercicioPractico
        id="estructura"
        titulo="Ejercicio práctico · Cafetería La Taza"
        descripcion="Registra las seis operaciones en pesos mexicanos, sin IVA ni costo de ventas."
        pista="Identifica qué cuentas se afectan, registra los cargos y abonos en cuentas T y calcula los saldos."
        datos={operacionesEstructura}
        campos={calculosEstructura}
        solucion={<SolucionEstructura />}
      />
    </>
  )
}
