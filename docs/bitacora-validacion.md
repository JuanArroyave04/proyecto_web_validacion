# Bitacora de validacion y correccion

## Datos generales

- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Proyecto:** Feria Rural Digital - Semana 15

## Objetivo de la bitacora

Registrar de manera ordenada las pruebas realizadas, los errores encontrados, las correcciones aplicadas y las evidencias necesarias para demostrar que el proyecto fue validado tecnicamente.

| Nº | Fecha | Prueba realizada | Resultado esperado | Resultado obtenido | Error encontrado | Correccion aplicada | Evidencia |
|---:|---|---|---|---|---|---|---|
| 1 | 28/05/2026 | Enviar el formulario vacio | El sistema debe mostrar errores y bloquear el guardado. | El formulario muestra mensajes en los campos obligatorios y no guarda el registro. | La version base tenia validaciones incompletas. | Se reforzaron mensajes por campo y se mantiene el bloqueo de envio. | `evidencias/pruebas/02-formulario-validacion.png` |
| 2 | 28/05/2026 | Escribir un telefono con menos de 10 digitos | El sistema debe rechazar el dato. | El sistema rechaza telefonos que no tengan exactamente 10 digitos. | La regla original aceptaba telefonos desde 7 digitos. | Se aplico `/^3\d{9}$/` para exigir 10 digitos iniciando por 3. | `evidencias/antes-despues/telefono-validado.png` |
| 3 | 28/05/2026 | Escribir un correo invalido como `correo.com` | El sistema debe pedir un correo valido. | El sistema muestra un mensaje claro y evita guardar. | El formato podia ser mal diligenciado por el usuario. | Se mantuvo y fortalecio la expresion regular de correo. | `evidencias/pruebas/correo-invalido.png` |
| 4 | 28/05/2026 | Registrar datos correctos | El sistema debe guardar en JSON Server y actualizar tabla/grafico. | El registro aparece en la tabla, en `/registros` y actualiza el total. | La entrega necesitaba evidenciar persistencia. | Se recargan datos despues de guardar y se actualiza dashboard. | `evidencias/pruebas/03-json-server-registros.png` |
| 5 | 28/05/2026 | Intentar duplicar correo | El sistema debe bloquear el registro duplicado. | El correo repetido se rechaza con mensaje especifico. | La version base no comparaba registros existentes. | Se agrego validacion de duplicados contra `registrosCache`. | `evidencias/pruebas/duplicado-correo.png` |
| 6 | 28/05/2026 | Intentar duplicar telefono | El sistema debe impedir el duplicado. | El telefono repetido se rechaza antes de guardar. | Podian existir dos registros con el mismo contacto. | Se agrego comparacion del telefono normalizado. | `evidencias/pruebas/duplicado-telefono.png` |
| 7 | 28/05/2026 | Editar un registro existente | El formulario debe cargar datos y actualizar sin crear duplicado. | El registro entra en modo edicion, se actualiza y vuelve a la tabla. | No existia accion de edicion. | Se agregaron botones de editar, estado de edicion y `PUT`. | `evidencias/pruebas/editar-registro.png` |
| 8 | 28/05/2026 | Eliminar un registro | El sistema debe pedir confirmacion y eliminarlo. | SweetAlert2 confirma la accion y la tabla se actualiza. | No existia accion de eliminacion. | Se agrego boton eliminar con confirmacion y `DELETE`. | `evidencias/pruebas/eliminar-registro.png` |
| 9 | 28/05/2026 | Buscar y filtrar registros | La tabla debe mostrar coincidencias. | La busqueda y el filtro por interes funcionan sin recargar pagina. | No habia herramientas de consulta en tabla. | Se agregaron input de busqueda y filtro por interes. | `evidencias/pruebas/busqueda-filtro.png` |
| 10 | 28/05/2026 | Revisar consola del navegador | No deben existir errores criticos. | La aplicacion queda preparada para ejecutarse sin errores criticos si JSON Server esta activo. | La consola podia mostrar errores si el servidor no estaba iniciado. | Se agrego aviso claro cuando JSON Server no responde. | `evidencias/consola/01-consola-sin-errores.png` |
| 11 | 28/05/2026 | Revisar vista responsive | El sitio debe ser legible en celular. | El hero, formulario, botones y tabla se adaptan mejor a pantallas pequenas. | El CSS base tenia mejoras responsive pendientes. | Se ajustaron espaciados, tabla con ancho minimo, botones al 100% y hero responsive. | `evidencias/responsive/01-vista-movil.png` |
| 12 | 28/05/2026 | Exportar registros | El usuario debe poder descargar datos. | Se puede exportar en JSON y CSV. | No existia exportacion. | Se agregaron botones y funciones de descarga. | `evidencias/pruebas/exportacion.png` |

## Conclusion de la bitacora

Las pruebas permitieron comprobar que el sistema no solo abre en el navegador, sino que tambien protege la calidad de los datos, responde a acciones importantes del usuario, actualiza la informacion en pantalla y cuenta con documentacion suficiente para ser revisado por otra persona.
