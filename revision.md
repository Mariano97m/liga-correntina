# Revisión — Actualizar resultados y consultar partidos

**Módulo:** dotnet  
**Resultado:** aprobado con observación documentada  
**Tipo:** revisión manual contra spec y estándares.

1. **HU-1:** cumplida. E2E `E2E_HU_1_HU_2_actualiza_y_consulta_el_resultado_por_equipo`.
2. **HU-2:** cumplida. El mismo E2E comprueba la consulta posterior por equipo.
3. **CA-1:** cumplido. `CA_1_actualiza_el_resultado_de_un_partido_existente`.
4. **CA-2:** cumplido. `CA_2_rechaza_partidos_inexistentes_y_goles_invalidos`.
5. **CA-3:** cumplido. `CA_3_devuelve_partidos_locales_visitantes_y_pendientes`.
6. **CA-4:** cumplido. `CA_4_devuelve_not_found_para_un_equipo_inexistente`.
7. **T3:** marcada antes de crear el E2E. T1–T5 figuran completadas.
8. **Casos borde:** se prueban goles negativos, nulos y faltantes, partido inexistente y equipo inexistente. No se observa código agregado únicamente para satisfacer un test ni cambios fuera del alcance.
9. **Observación:** se mantienen los endpoints en `Program.cs` porque así lo establecen el README original del módulo y el plan aprobado. Esto entra en conflicto con la separación por archivos indicada en los estándares personalizados. Se priorizó el alcance aprobado, sin reorganizar la arquitectura.

**Nota:** revisión manual; no se ejecutó el agente revisor de Claude Code.


---

# Revisión del módulo React: tarjetas de resultados

**Estado:** Aprobado

- HU-1: Cumplida.
- HU-2: Cumplida.
- CA-1: Cumplido.
- CA-2: Cumplido.
- CA-3: Cumplido.
- CA-4: Cumplido.
- Pruebas de componentes: 5/5 aprobadas.
- Pruebas E2E: 3/3 aprobadas.
- Prueba manual: aprobada antes de E2E.
- Compilación: correcta.
- Sin dependencias nuevas para la funcionalidad.
- Sin cambios fuera del alcance de la SPEC.

**Resultado:** Revisión manual aprobada contra la SPEC y los estándares general.md y react.md.
