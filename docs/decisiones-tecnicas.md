# Decisiones tecnicas del proyecto

## Datos generales

- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026

## 1. Tecnologias usadas

| Tecnologia | Por que se uso? | Que aporta al proyecto? |
|---|---|---|
| Vite | Permite ejecutar el frontend de forma rapida en desarrollo. | Mejora el flujo de trabajo y facilita la prueba local del sitio. |
| JSON Server | Simula una API REST usando `db.json`. | Permite practicar guardado, consulta, edicion y eliminacion de datos sin backend complejo. |
| Bootstrap | Ofrece grilla responsive y componentes base. | Acelera el diseño y mejora la adaptacion a diferentes pantallas. |
| SweetAlert2 | Permite mostrar alertas visuales profesionales. | Mejora la comunicacion de errores, exitos y confirmaciones. |
| Chart.js | Genera graficos dinamicos. | Ayuda a visualizar intereses registrados y datos resumidos. |
| JavaScript modular | Separa API, validaciones, UI, graficos y logica principal. | Hace que el codigo sea mas claro, mantenible y facil de explicar. |

## 2. Estructura del proyecto

Separar HTML, CSS, JavaScript, documentos y evidencias es conveniente porque cada parte cumple una funcion especifica. `index.html` define la estructura, `styles.css` controla el diseño visual, los archivos de `src/js` manejan la logica, `docs/` contiene la explicacion academica y `evidencias/` organiza las capturas de validacion.

Esta separacion permite que otra persona revise el proyecto sin confundirse. Tambien facilita encontrar errores, aplicar mejoras y mantener el proyecto en futuras versiones.

## 3. Validaciones

Validar formularios antes de guardar informacion es importante porque evita datos vacios, falsos, duplicados o incoherentes. En este proyecto se validan nombre, correo, telefono, municipio, interes, comentario y consentimiento. Tambien se controla que el correo y el telefono no esten repetidos.

Estas reglas protegen la integridad de datos y hacen que la informacion guardada sea mas confiable.

## 4. Evidencias

Las capturas ayudan a demostrar que el proyecto fue ejecutado y probado. Una evidencia permite comprobar visualmente que el formulario valida, que la tabla muestra datos, que JSON Server guarda informacion, que la consola esta sin errores y que la interfaz funciona en celular.

## 5. Mejoras realizadas

Las mejoras mas importantes fueron:

1. Validacion estricta de telefono con 10 digitos iniciando por 3.
2. Control de duplicados por correo y telefono.
3. Mejora visual completa del hero, formulario, tabla y dashboard.
4. Implementacion de busqueda, filtro, edicion, eliminacion y exportacion.
5. Documentacion tecnica completa para entregar y exponer el proyecto.
6. Preparacion de una bitacora con pruebas reales y evidencias sugeridas.
