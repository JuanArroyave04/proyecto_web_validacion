# Plan de mejora

## Datos generales

- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026
- **Proyecto:** Feria Rural Digital

| ID | Mejora propuesta | Justificacion | Prioridad | Siguiente accion |
|---|---|---|---|---|
| M-01 | Conectar el proyecto a una base de datos real | JSON Server es util para practicar, pero una version productiva necesita almacenamiento mas robusto. | Alta | Migrar a Firebase, Supabase o backend propio. |
| M-02 | Repetir validaciones en servidor | Las validaciones del navegador pueden ser manipuladas. | Alta | Crear un endpoint backend que valide antes de guardar. |
| M-03 | Agregar autenticacion | Permite controlar quien puede ver, editar o eliminar registros. | Media | Implementar usuarios y roles basicos. |
| M-04 | Generar reportes PDF | Facilita entregar resultados a docentes, comunidad o directivos. | Media | Crear una funcion de exportacion a PDF. |
| M-05 | Automatizar pruebas | Reduce el riesgo de dañar funciones al hacer cambios. | Media | Usar pruebas unitarias para validaciones. |
| M-06 | Mejorar analitica del dashboard | Ayuda a interpretar mejor los intereses de los visitantes. | Baja | Agregar filtros por fecha e indicadores adicionales. |

## Conclusion

El proyecto ya cumple el objetivo academico de Semana 15. Las mejoras futuras buscan llevarlo a una version mas cercana a una aplicacion real, con base de datos permanente, validacion backend, autenticacion y reportes avanzados.
