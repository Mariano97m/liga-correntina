# Tarjetas de resultados

**Módulo:** React  
**Estado:** implementada

## Problema

La portada muestra los equipos, pero no permite visualizar los partidos ni identificar fácilmente sus resultados y ganadores.

## Decisiones

- Crear el componente `TarjetaPartido.tsx`.
- Mostrar todos los partidos disponibles en `partidos.json`.
- Obtener los nombres mediante `equipos.json`.
- Mostrar fecha, equipos y marcador.
- Destacar al ganador con negrita y una etiqueta «GANADOR».
- Mostrar «EMPATE» cuando ambos equipos tengan los mismos goles.
- Mostrar «PENDIENTE» cuando los goles sean null.
- Mantener los datos locales, sin utilizar fetch.
- No instalar dependencias nuevas.
- Mantener el componente basado en props.

## Historias de usuario

**HU-1:** Como usuario, quiero ver cada partido en una tarjeta para consultar los equipos, la fecha y el resultado.

**HU-2:** Como usuario, quiero identificar al ganador o saber si el partido terminó empatado o está pendiente.

## Criterios de aceptación

- **CA-1:** Cada partido aparece en una tarjeta con fecha, nombres de los equipos y marcador cuando existe.
- **CA-2:** El equipo con más goles aparece destacado en negrita y con la etiqueta «GANADOR».
- **CA-3:** Los partidos empatados muestran «EMPATE» y los pendientes muestran «PENDIENTE».
- **CA-4:** La portada muestra las tarjetas de todos los partidos de `partidos.json` sin eliminar la lista de equipos existente.