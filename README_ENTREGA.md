# Documentacion tecnica del proyecto

## 1. Datos generales

- **Nombre del proyecto:** Feria Rural Digital - Semana 15
- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Asignatura:** Ejecutar el codigo de programacion del software
- **Tema:** Documentacion tecnica, bitacora de validacion, correccion y exposicion del proyecto

## 2. Descripcion general

Feria Rural Digital es una aplicacion web academica que permite registrar visitantes interesados en una feria rural o comunitaria. El sistema permite capturar informacion de contacto, validar datos antes de guardarlos, consultar registros desde JSON Server, visualizar un resumen grafico, buscar informacion, filtrar por interes, editar, eliminar y exportar registros.

La entrega no se limita al codigo fuente. Tambien incluye documentacion tecnica, bitacora de validacion, checklist de pruebas, decisiones tecnicas, guion de exposicion, plan de mejora, mapa conceptual y guia de evidencias. Esto demuestra que el proyecto fue construido, probado, corregido, documentado y preparado para una presentacion tecnica.

## 3. Objetivo del proyecto

El objetivo del proyecto es demostrar que una solucion web debe ser funcional, validada, documentada y explicable. La aplicacion permite practicar un flujo real de desarrollo: crear una interfaz, conectar una base local simulada, validar formularios, proteger la calidad de los datos, registrar pruebas y preparar una exposicion profesional del resultado.

## 4. Tecnologias utilizadas

| Tecnologia | Uso dentro del proyecto |
|---|---|
| HTML | Estructura semantica de la pagina, formulario, tabla, secciones y contenido principal. |
| CSS | Personalizacion visual, responsive, contraste, tarjetas, botones, foco accesible y estilo profesional. |
| JavaScript | Logica de validacion, carga de registros, busqueda, filtros, edicion, eliminacion y exportacion. |
| Vite | Servidor de desarrollo para ejecutar el frontend rapidamente. |
| JSON Server | Simulacion de una API y base de datos local mediante `db.json`. |
| Bootstrap | Componentes responsive, grillas, botones, tablas, navbar y estilos base. |
| Bootstrap Icons | Iconos visuales para mejorar la comprension de acciones y secciones. |
| SweetAlert2 | Alertas claras para exito, error, advertencia y confirmacion de eliminacion. |
| Chart.js | Grafico de resumen por interes principal. |

## 5. Instalacion

Para preparar el proyecto se debe abrir la carpeta completa en Visual Studio Code y ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias para ejecutar Vite, JSON Server, Bootstrap, SweetAlert2 y Chart.js.

## 6. Ejecucion

Para iniciar el frontend y la base local simulada al mismo tiempo:

```bash
npm run start
```

Rutas principales:

```text
Frontend: http://localhost:5173
API JSON Server: http://localhost:3001
Registros: http://localhost:3001/registros
```

Comandos utiles adicionales:

```bash
npm run check
npm run reset-db
npm run evidencias
npm run build
```

## 7. Estructura de carpetas

| Archivo o carpeta | Funcion |
|---|---|
| `index.html` | Contiene la estructura principal de la pagina, formulario, tabla, dashboard y secciones del taller. |
| `src/css/styles.css` | Define el diseño visual, responsive, accesibilidad, tarjetas, botones y estilos profesionales. |
| `src/js/main.js` | Controla el flujo principal de la aplicacion, eventos, filtros, exportaciones, edicion y eliminacion. |
| `src/js/api.js` | Centraliza la comunicacion con JSON Server mediante peticiones HTTP. |
| `src/js/validaciones.js` | Contiene las reglas de validacion del formulario y control de duplicados. |
| `src/js/ui.js` | Renderiza la tabla, actualiza estados visuales y carga datos en modo edicion. |
| `src/js/charts.js` | Genera el grafico de intereses con Chart.js. |
| `db.json` | Base de datos local usada por JSON Server. |
| `db.seed.json` | Copia limpia para restaurar la base de datos. |
| `docs/` | Documentacion academica, bitacora, checklist, informe, mapa conceptual y guion. |
| `evidencias/` | Carpeta para capturas de consola, pruebas, responsive, antes/despues y exposicion. |
| `scripts/` | Scripts de revision, reinicio de base y creacion de carpetas de evidencias. |

## 8. Funcionalidades principales

1. Registrar visitantes interesados en la Feria Rural Digital.
2. Validar nombre, correo, telefono, municipio, interes, comentario y consentimiento.
3. Evitar registros duplicados por correo o telefono.
4. Guardar informacion en JSON Server.
5. Mostrar registros en una tabla responsive.
6. Buscar registros por nombre, correo, telefono, municipio, interes o comentario.
7. Filtrar registros por interes principal.
8. Editar registros existentes.
9. Eliminar registros con confirmacion.
10. Exportar informacion en formato JSON o CSV.
11. Mostrar un total general y un grafico de intereses.
12. Presentar documentacion y tareas del taller dentro del proyecto.

## 9. Validaciones implementadas

| Campo | Validacion aplicada |
|---|---|
| Nombre | Debe tener nombre y apellido, minimo 6 caracteres y no aceptar numeros. |
| Correo | Debe tener formato valido y no estar repetido en otro registro. |
| Telefono | Debe tener exactamente 10 digitos, iniciar por 3 y no estar duplicado. |
| Municipio o vereda | Debe estar diligenciado con minimo 3 caracteres. |
| Interes | Debe seleccionarse una opcion valida. |
| Comentario | Debe tener minimo 15 caracteres. |
| Consentimiento | Debe estar marcado antes de guardar. |
| Duplicados | El sistema compara correo y telefono contra los registros existentes. |

## 10. Pruebas realizadas

| Prueba | Resultado |
|---|---|
| Enviar formulario vacio | El sistema muestra mensajes de error y no guarda informacion incompleta. |
| Escribir telefono con menos de 10 digitos | El sistema rechaza el telefono e indica el formato esperado. |
| Escribir correo sin formato valido | El sistema solicita un correo con estructura correcta. |
| Registrar datos correctos | El registro se guarda en JSON Server y aparece en la tabla. |
| Intentar duplicar correo o telefono | El sistema bloquea el registro duplicado. |
| Editar un registro | El formulario carga los datos y permite actualizarlos. |
| Eliminar un registro | El sistema pide confirmacion y luego actualiza la tabla. |
| Buscar y filtrar | La tabla muestra solo los registros que coinciden. |
| Exportar JSON y CSV | Se descargan archivos con la informacion registrada. |
| Revisar vista responsive | La interfaz se adapta a pantallas pequeñas. |

## 11. Errores encontrados y correcciones aplicadas

| Error encontrado | Correccion aplicada | Archivo modificado |
|---|---|---|
| El telefono aceptaba numeros con longitud insuficiente | Se agrego expresion regular para exigir exactamente 10 digitos iniciando por 3. | `src/js/validaciones.js` |
| El formulario no controlaba duplicados | Se comparan correo y telefono contra los registros existentes antes de guardar. | `src/js/validaciones.js`, `src/js/main.js` |
| La tabla solo mostraba datos basicos | Se agregaron municipio, origen, acciones de editar y eliminar. | `index.html`, `src/js/ui.js` |
| La interfaz se veia basica | Se mejoro hero, tarjetas, botones, tabla, espaciados, colores y responsive. | `src/css/styles.css`, `index.html` |
| Faltaba documentacion diligenciada | Se completaron README_ENTREGA, bitacora, checklist, guion e informe. | `README_ENTREGA.md`, `docs/` |
| Faltaban opciones para reutilizar datos | Se agrego exportacion JSON y CSV. | `index.html`, `src/js/main.js` |

## 12. Evidencias

| Evidencia | Ubicacion |
|---|---|
| Proyecto funcionando | `evidencias/pruebas/01-proyecto-funcionando.png` |
| Consola sin errores | `evidencias/consola/01-consola-sin-errores.png` |
| Formulario validando | `evidencias/pruebas/02-formulario-validacion.png` |
| Registro en JSON Server | `evidencias/pruebas/03-json-server-registros.png` |
| Vista responsive | `evidencias/responsive/01-vista-movil.png` |
| Antes/despues de correccion | `evidencias/antes-despues/` |
| Apoyo para exposicion | `evidencias/exposicion/` |

## 13. Conclusiones

Durante esta actividad aprendimos que un proyecto de software no termina cuando el codigo funciona. Tambien debe estar documentado, validado, corregido y preparado para ser explicado. La documentacion permite que otra persona entienda el objetivo, la instalacion, la ejecucion, la estructura y las pruebas realizadas.

Tambien comprendimos que la bitacora de validacion es importante porque demuestra el proceso tecnico seguido para probar, encontrar errores y aplicar correcciones. En esta entrega se fortalecio la validacion del formulario, se mejoro la interfaz, se agrego control de duplicados y se prepararon evidencias para explicar el trabajo.

En una siguiente version se podria conectar el proyecto a una base de datos real, agregar autenticacion de usuarios y generar reportes PDF desde la informacion registrada.
