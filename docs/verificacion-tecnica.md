# Verificacion tecnica ejecutada

## Datos generales

- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Proyecto:** Feria Rural Digital - Semana 15

## Comandos ejecutados

```bash
node --check src/js/api.js
node --check src/js/charts.js
node --check src/js/main.js
node --check src/js/ui.js
node --check src/js/validaciones.js
npm run check
npm run build
```

## Resultado

- La sintaxis de los archivos JavaScript fue revisada correctamente.
- `npm run check` confirmo que los archivos minimos existen y que los documentos principales estan diligenciados.
- `npm run build` genero la compilacion de produccion correctamente.
- Antes de comprimir la entrega final se eliminaron `node_modules` y `dist` porque son carpetas regenerables y no deben incluirse en el ZIP academico.

## Observacion

Para ejecutar nuevamente el proyecto despues de descargarlo se debe usar:

```bash
npm install
npm run start
```
