# React: Liga Correntina

## Descripción

Aplicación frontend desarrollada con React, TypeScript y Vite para consultar los equipos y resultados de la Liga Correntina.

## Funcionalidades

### Equipos
- Muestra los 8 equipos de la liga.

### Resultados de partidos
- Muestra los 12 partidos disponibles.
- Presenta la fecha, los equipos y el marcador.
- Destaca al equipo ganador con negrita y la etiqueta **GANADOR**.
- Identifica los partidos empatados con **EMPATE**.
- Identifica los partidos pendientes con **PENDIENTE**.

## Datos

Los datos se encuentran almacenados localmente en:

- `src/data/equipos.json`
- `src/data/partidos.json`

No se utiliza `fetch` ni una conexión externa para consultar estos datos.

## Estructura principal

```text
react/
├── e2e/
│   ├── inicio.spec.ts
│   └── tarjetas-resultados.spec.ts
├── src/
│   ├── components/
│   │   ├── ListaEquipos.tsx
│   │   ├── ListaEquipos.test.tsx
│   │   ├── TarjetaPartido.tsx
│   │   └── TarjetaPartido.test.tsx
│   ├── data/
│   │   ├── equipos.json
│   │   └── partidos.json
│   ├── App.tsx
│   ├── estilos.css
│   ├── main.tsx
│   └── types.ts
└── README.md
```

## Instalación

Desde la carpeta `react`, ejecutar:

```powershell
npm.cmd install
```

Para instalar el navegador requerido por Playwright:

```powershell
npx.cmd playwright install chromium
```

## Ejecución

Iniciar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

Abrir la dirección local que muestra Vite en el navegador.

## Pruebas

Ejecutar las pruebas de componentes:

```powershell
npm.cmd test
```

Ejecutar la compilación:

```powershell
npm.cmd run build
```

Ejecutar las pruebas E2E:

```powershell
npm.cmd run e2e
```

## Tecnologías

- React
- TypeScript
- Vite
- Vitest
- Testing Library
- Playwright