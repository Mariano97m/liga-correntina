
# Actualizar resultados y consultar partidos

**Módulo:** dotnet  
**Estado:** implementada

## Problema

Actualmente la API permite consultar equipos, pero no permite actualizar los resultados de los partidos ni consultar todos los partidos de un equipo.

## Decisiones

- El POST actualiza partidos existentes mediante su ID.
- El POST recibe únicamente ID, goles del local y goles del visitante.
- Se permite corregir resultados ya registrados.
- Los goles deben ser enteros, obligatorios y no negativos.
- Un partido inexistente devuelve 404.
- Un equipo inexistente devuelve 404.
- La consulta incluye partidos como local y visitante.
- También incluye partidos pendientes con goles nulos.
- Una actualización correcta devuelve 200 y el partido actualizado.
- Los datos permanecen en memoria.
- Los campos obligatorios faltantes o nulos se rechazan con 400.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Administrador | Actualizar el resultado de un partido | Registrar o corregir sus goles |
| HU-2 | Usuario | Consultar los partidos de un equipo | Conocer sus encuentros |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Un partido existente | Envío sus goles válidos | Se actualiza y devuelve 200 con el partido actualizado |
| CA-2 | HU-1 | Un partido inexistente o goles inválidos | Envío el POST | Devuelve 404 si el partido no existe y 400 si los goles son inválidos |
| CA-3 | HU-2 | Un equipo existente | Consulto sus partidos | Devuelve sus encuentros como local y visitante, incluidos los pendientes con goles nulos |
| CA-4 | HU-2 | Un equipo inexistente | Consulto sus partidos | Devuelve 404 |

## Fuera de alcance

- Crear partidos nuevos.
- Guardar información en una base de datos.
- Incorporar autenticación y autorización.
- Modificar equipos o fechas.
