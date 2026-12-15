# Plan: tarjetas de resultados

1. Revisar y reutilizar los tipos `Partido` y `Equipo`, agregando únicamente lo que falte para integrar los datos existentes.
2. Crear `TarjetaPartido.tsx` con props tipadas y lógica sencilla para determinar ganador, empate o pendiente.
3. Integrar las tarjetas en `App.tsx` utilizando los JSON existentes y conservar `ListaEquipos`.
4. Crear pruebas de componente para los cuatro criterios de aceptación.
5. Realizar una prueba manual de la portada antes de ejecutar E2E.
6. Crear una prueba E2E que compruebe la visualización de los partidos y sus estados.

**Archivos previstos:**
- `src/components/TarjetaPartido.tsx` (nuevo).
- `src/components/TarjetaPartido.test.tsx` (nuevo).
- `src/App.tsx` (integración).
- `src/types.ts` (tipo `Equipo`, si es necesario).
- `e2e/tarjetas-resultados.spec.ts` (nuevo).