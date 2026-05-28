# Guion de exposicion tecnica

## Datos generales

- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Proyecto:** Feria Rural Digital
- **Duracion sugerida:** 3 a 5 minutos

## 1. Saludo e introduccion

Buenos dias. Somos Juan Esteban Rendon Arroyave y Jeronimo Roman, del grupo Mañana. Vamos a presentar el proyecto **Feria Rural Digital**, desarrollado para la Semana 15. Esta entrega se centra en documentacion tecnica, validacion, correccion y preparacion de exposicion.

## 2. Objetivo del proyecto

El objetivo del proyecto es registrar visitantes interesados en una feria rural o comunitaria, validar sus datos antes de guardarlos, almacenar la informacion en una base local simulada con JSON Server y presentar resultados en una tabla y un grafico.

Tambien se busca demostrar que un proyecto profesional no solo debe funcionar, sino que debe estar documentado, probado, corregido y preparado para ser explicado tecnicamente.

## 3. Tecnologias utilizadas

- **HTML:** estructura de la pagina, formulario, tabla, dashboard y secciones.
- **CSS:** diseño visual, responsive, contraste, botones, tarjetas y experiencia de usuario.
- **JavaScript:** validaciones, eventos, busqueda, filtros, edicion, eliminacion y exportacion.
- **Vite:** servidor de desarrollo para ejecutar el frontend.
- **JSON Server:** base de datos local simulada con `db.json`.
- **Bootstrap:** grilla responsive y componentes visuales.
- **SweetAlert2:** alertas profesionales para errores, exitos y confirmaciones.
- **Chart.js:** grafico resumen de intereses registrados.

## 4. Demostracion funcional

Durante la demostracion se puede mostrar este orden:

1. Abrir el proyecto en el navegador.
2. Mostrar el formulario de registro.
3. Intentar enviar el formulario vacio para evidenciar validaciones.
4. Probar un telefono invalido para mostrar la correccion aplicada.
5. Guardar un registro correcto.
6. Mostrar el dato en la tabla.
7. Abrir `http://localhost:3001/registros` para evidenciar el guardado en JSON Server.
8. Mostrar busqueda, filtro, edicion, eliminacion y exportacion.
9. Mostrar el grafico actualizado.
10. Mostrar README_ENTREGA y la bitacora de validacion.

## 5. Pruebas realizadas

Las pruebas mas importantes fueron:

1. Formulario vacio: el sistema muestra errores y no guarda datos.
2. Telefono invalido: el sistema exige exactamente 10 digitos iniciando por 3.
3. Correo invalido: el sistema pide un formato correcto.
4. Registro correcto: el dato se guarda en JSON Server y aparece en la tabla.
5. Duplicados: el sistema impide repetir correo o telefono.
6. Responsive: la pagina se adapta a pantalla pequeña.
7. Consola: se revisa que no existan errores criticos.

## 6. Errores encontrados y correcciones

Uno de los errores principales fue que la validacion del telefono era debil, porque aceptaba numeros con menos digitos. Se corrigio en `src/js/validaciones.js` usando una expresion regular que exige exactamente 10 digitos y que el numero empiece por 3.

Tambien se agrego control de duplicados por correo y telefono, se mejoro la interfaz visual, se agregaron acciones de edicion y eliminacion, y se completo la documentacion tecnica del proyecto.

## 7. Evidencias

Las evidencias estan organizadas en la carpeta `evidencias/`:

- `evidencias/consola/`: consola sin errores criticos.
- `evidencias/pruebas/`: formulario, tabla, JSON Server, exportacion y grafico.
- `evidencias/responsive/`: vista en pantalla pequeña.
- `evidencias/antes-despues/`: comparacion de errores corregidos.
- `evidencias/exposicion/`: material de apoyo para presentar.

## 8. Aprendizaje final

Aprendimos que documentar un proyecto es tan importante como programarlo, porque permite que otra persona entienda como ejecutarlo, que pruebas se realizaron y que correcciones se aplicaron.

Tambien comprendimos que validar datos protege la integridad de la informacion y que una bitacora demuestra el proceso real de prueba y mejora.

## 9. Mejora futura

En una siguiente version se podria conectar el proyecto con una base de datos real, agregar autenticacion de usuarios, generar reportes PDF y crear pruebas automatizadas para validar el formulario sin depender solo de pruebas manuales.
