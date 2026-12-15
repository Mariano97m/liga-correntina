
import equiposData from './data/equipos.json'
import partidosData from './data/partidos.json'
import { ListaEquipos } from './components/ListaEquipos'
import { TarjetaPartido } from './components/TarjetaPartido'
import type { Equipo, Partido } from './types'

const equipos: Equipo[] = equiposData
const partidos: Partido[] = partidosData

export function App() {
  return (
    <main>
      <h1>Liga Correntina</h1>

      <h2>Equipos</h2>
      <ListaEquipos equipos={equipos} />

      <h2>Resultados de partidos</h2>
      {partidos.map((partido) => (
        <TarjetaPartido
          key={partido.id}
          partido={partido}
          equipos={equipos}
        />
      ))}
    </main>
  )
}
