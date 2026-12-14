# .NET: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar o corregir el resultado de un partido existente |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

### 1. POST `/partidos`

Actualiza el resultado de un partido existente. No crea partidos nuevos.

**Cuerpo de la solicitud:**

```json
{
  "id": 9,
  "golesLocal": 2,
  "golesVisitante": 1
}
```

Los tres campos son obligatorios. Los goles deben ser números enteros no negativos.

**Respuestas:**

- `200 OK`: resultado actualizado. Devuelve el partido actualizado.
- `400 Bad Request`: goles nulos, faltantes o negativos.
- `404 Not Found`: no existe un partido con el ID indicado.

### 2. GET `/equipos/{id}/partidos`

Devuelve todos los partidos en los que participa el equipo indicado, tanto como local como visitante.

**Ejemplo:**

```http
GET /equipos/camba-cua/partidos
```

**Respuestas:**

- `200 OK`: devuelve la lista de partidos del equipo.
- `404 Not Found`: el equipo no existe.

También incluye partidos pendientes, cuyos campos `golesLocal` y `golesVisitante` tienen valor `null`.

### Forma de un partido

```json
{
  "id": 1,
  "fecha": 1,
  "local": "camba-cua",
  "visitante": "river",
  "golesLocal": 2,
  "golesVisitante": 1
}
```

## Implementación

- **Archivo:** `src/Liga.Api/Program.cs`.
- **Pruebas:** `tests/Liga.Api.Tests/PartidosTests.cs`.
- **Ejemplo de referencia:** `GET /equipos` y `tests/Liga.Api.Tests/EquiposTests.cs`.
- **Tecnología:** ASP.NET Core 10 y Minimal API.
- **Datos:** se guardan en memoria. Se reinician al detener o reiniciar la API.
- **E2E:** una prueba integrada actualiza un resultado y comprueba que aparece al consultar los partidos del equipo.

## Cómo ejecutar

Desde la carpeta `dotnet`, ejecutar:

```powershell
dotnet run --project src/Liga.Api
```

La API queda disponible en:

```text
http://localhost:5080
```

## Cómo ejecutar las pruebas

Desde la carpeta `dotnet`:

**Pruebas normales:**

```powershell
dotnet test --filter "Category!=E2E"
```

**Prueba E2E:**

```powershell
dotnet test --filter "Category=E2E"
```

**Todas las pruebas:**

```powershell
dotnet test
```

## Alcance

- Actualizar resultados de partidos existentes.
- Corregir resultados previamente cargados.
- Consultar partidos como local y visitante.
- Incluir partidos pendientes.
- Validar goles y existencia de partidos y equipos.

No incluye creación de partidos, persistencia en base de datos ni autenticación y autorización.