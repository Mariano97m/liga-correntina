
# Plan: Actualizar resultados y consultar partidos

**Módulo:** dotnet  
**Spec:** `spec.md`

## Archivo de código

- `dotnet/src/Liga.Api/Program.cs`

Archivo de pruebas previsto:

- `dotnet/tests/Liga.Api.Tests/PartidosTests.cs`

## Enfoque

- Agregar un endpoint POST para actualizar los goles de un partido existente.
- Validar que el partido exista y que ambos goles sean obligatorios y no negativos.
- Agregar un endpoint GET para consultar los partidos de un equipo, tanto local como visitante.
- Mantener los datos en memoria y reutilizar los records existentes.

## Estándares que aplican

- ASP.NET Core 10 y Minimal API.
- Mantener los records inmutables.
- Usar nombres descriptivos en español para el dominio.
- Respetar los límites de líneas establecidos.
- No agregar dependencias NuGet.
- Mantener la implementación en el archivo de código previsto.
- No modificar tests existentes para forzar resultados positivos.

## Riesgos y casos borde

- Partido inexistente.
- Equipo inexistente.
- Goles negativos, nulos o faltantes.
- Corregir un resultado previamente cargado.
- Consultar partidos pendientes.
- Un equipo puede aparecer como local o visitante.
