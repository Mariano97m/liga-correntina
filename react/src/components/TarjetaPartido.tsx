
import type { Equipo, Partido } from '../types'

type TarjetaPartidoProps = {
  partido: Partido
  equipos: Equipo[]
}

export function TarjetaPartido({ partido, equipos }: TarjetaPartidoProps) {
  const local = equipos.find((equipo) => equipo.id === partido.local)
  const visitante = equipos.find((equipo) => equipo.id === partido.visitante)

  const nombreLocal = local?.nombre ?? partido.local
  const nombreVisitante = visitante?.nombre ?? partido.visitante

  const pendiente =
    partido.golesLocal === null || partido.golesVisitante === null

  const empate =
    !pendiente && partido.golesLocal === partido.golesVisitante

  const ganaLocal =
    partido.golesLocal !== null &&
    partido.golesVisitante !== null &&
    partido.golesLocal > partido.golesVisitante

  const ganaVisitante =
    partido.golesLocal !== null &&
    partido.golesVisitante !== null &&
    partido.golesVisitante > partido.golesLocal

  return (
    <article>
      <p>Fecha {partido.fecha}</p>
      <p>
        {ganaLocal ? <strong>{nombreLocal}</strong> : nombreLocal}
        {ganaLocal && <span> GANADOR</span>}
      </p>
      <p>
        {ganaVisitante ? <strong>{nombreVisitante}</strong> : nombreVisitante}
        {ganaVisitante && <span> GANADOR</span>}
      </p>
      {pendiente ? (
        <p>PENDIENTE</p>
      ) : (
        <>
          <p>{partido.golesLocal} - {partido.golesVisitante}</p>
          {empate && <p>EMPATE</p>}
        </>
      )}
    </article>
  )
}
