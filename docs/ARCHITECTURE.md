# Arquitectura de ChatPro

## Principios
1. Monorepo TypeScript.
2. Separación entre interfaz, API, dominio e integraciones.
3. Secretos exclusivamente en servidor.
4. Autorización en backend, nunca solo en cliente.
5. Aprobación explícita para acciones externas o sensibles.
6. Observabilidad y auditoría desde el inicio.

## Servicios
- Web: Next.js App Router.
- API: Express + TypeScript.
- Datos: Supabase/PostgreSQL (siguiente integración).
- IA: adaptador de proveedor Claude (siguiente integración).

## Flujo previsto de una acción
Solicitud -> análisis -> plan -> comprobación de permisos -> aprobación cuando corresponda -> ejecución aislada -> verificación -> auditoría -> resumen.

## Estado actual
La web es una primera interfaz navegable. La API incluye health check y validación de tareas. No hay todavía autenticación, persistencia, ejecución de agentes ni llamadas reales a Claude.
