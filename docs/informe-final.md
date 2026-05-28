# Informe final de entrega

## 1. Datos generales

- **Nombre de los estudiantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Nombre del proyecto:** Feria Rural Digital - Semana 15
- **Tema:** Documentacion tecnica, validacion, correccion y exposicion

## 2. Resumen del trabajo realizado

Durante el taller se reviso y mejoro el proyecto Feria Rural Digital. Se ejecuto la aplicacion con Vite y JSON Server, se analizaron los archivos principales, se fortalecieron las validaciones del formulario, se mejoro la interfaz visual, se agregaron acciones de busqueda, filtro, edicion, eliminacion y exportacion, y se completo la documentacion tecnica solicitada.

Tambien se diligenciaron la bitacora de validacion, el checklist de pruebas, las decisiones tecnicas, el guion de exposicion, el mapa conceptual, las consultas de investigacion y la guia de evidencias. La entrega final queda organizada para que el docente pueda revisar tanto el codigo como el proceso de validacion y mejora.

## 3. Funcionalidades revisadas

| Funcionalidad | Estado | Observacion |
|---|---|---|
| Formulario de registro | Completado | Valida campos obligatorios, correo, telefono, municipio, interes, comentario y consentimiento. |
| Guardado en JSON Server | Completado | Los registros se guardan en `db.json` mediante la ruta `/registros`. |
| Tabla de registros | Completado | Muestra datos, acciones de editar y eliminar. |
| Grafico de intereses | Completado | Resume la cantidad de visitantes por interes principal. |
| Busqueda y filtro | Completado | Permite encontrar registros por texto y filtrar por interes. |
| Exportacion | Completado | Descarga registros en JSON y CSV. |
| Diseno responsive | Completado | Se ajusto para computador y celular. |
| Documentacion tecnica | Completado | README_ENTREGA y documentos de `docs/` diligenciados. |

## 4. Correcciones aplicadas

1. Se corrigio la validacion del telefono para exigir exactamente 10 digitos iniciando por 3.
2. Se agrego validacion de nombre completo sin numeros.
3. Se agrego validacion de municipio o vereda.
4. Se agrego consentimiento obligatorio antes de guardar.
5. Se agrego control de duplicados por correo y telefono.
6. Se mejoro la tabla con acciones de editar y eliminar.
7. Se agrego busqueda, filtro y exportacion de registros.
8. Se rediseño la interfaz con CSS mas profesional, responsive y accesible.
9. Se completo la documentacion academica solicitada.

## 5. Evidencias entregadas

Las evidencias se deben ubicar en:

- `evidencias/consola/`
- `evidencias/pruebas/`
- `evidencias/responsive/`
- `evidencias/antes-despues/`
- `evidencias/exposicion/`

Capturas sugeridas:

1. Proyecto abierto en VS Code.
2. Proyecto funcionando en navegador.
3. Consola sin errores criticos.
4. Formulario mostrando errores de validacion.
5. Registro guardado correctamente.
6. Ruta `http://localhost:3001/registros` mostrando datos.
7. Vista responsive.
8. Antes y despues de la validacion del telefono.
9. README_ENTREGA completo.
10. Bitacora de validacion completa.

## 6. Conclusiones

Esta actividad permitio comprender que el desarrollo de software incluye varias etapas: construir, validar, corregir, documentar y exponer. El proyecto quedo mas profesional porque no solamente tiene una interfaz funcional, sino tambien validaciones fuertes, organizacion de archivos, documentacion tecnica y evidencias.

La principal mejora tecnica fue fortalecer la calidad de los datos antes de guardarlos. La principal mejora visual fue rediseñar la interfaz para que sea mas clara, moderna y responsive. En una siguiente version se podria conectar a una base de datos real y crear pruebas automatizadas.
