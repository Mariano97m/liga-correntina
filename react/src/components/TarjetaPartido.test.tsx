
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TarjetaPartido } from './TarjetaPartido'
import { App } from '../App'

const equipos = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
]

const partido = {
  id: 1,
  fecha: 1,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

describe('TarjetaPartido', () => {
  it('CA-1 muestra fecha, equipos y marcador', () => {
    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    expect(screen.getByText(/fecha 1/i)).toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC')).toBeInTheDocument()
    expect(screen.getByText('River Plate')).toBeInTheDocument()
    expect(screen.getByText('2 - 1')).toBeInTheDocument()
  })

  it('CA-2 destaca al equipo ganador', () => {
    render(<TarjetaPartido partido={partido} equipos={equipos} />)

    expect(screen.getByText('GANADOR')).toBeInTheDocument()
  })

  it('CA-3 identifica empates y partidos pendientes', () => {
    const empate = {
      ...partido,
      golesLocal: 1,
      golesVisitante: 1,
    }

    const pendiente = {
      ...partido,
      golesLocal: null,
      golesVisitante: null,
    }

    const { rerender } = render(
      <TarjetaPartido partido={empate} equipos={equipos} />,
    )

    expect(screen.getByText('EMPATE')).toBeInTheDocument()

    rerender(<TarjetaPartido partido={pendiente} equipos={equipos} />)

    expect(screen.getByText('PENDIENTE')).toBeInTheDocument()
  })
})

describe('App', () => {
  it('CA-4 muestra todos los partidos y conserva la lista de equipos', () => {
    render(<App />)

    expect(screen.getAllByRole('article')).toHaveLength(12)
    expect(screen.getAllByRole('listitem')).toHaveLength(8)
  })
})
