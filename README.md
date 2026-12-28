# ChatPro

Ecosistema de inteligencia artificial, agentes y automatización.

## Estado
Base inicial del monorepo. La interfaz web y el servicio API tienen una primera implementación ejecutable. La conexión real con Claude, Supabase, OAuth y las integraciones se incorporará mediante módulos y credenciales seguras; no se simula que ya estén conectados.

## Estructura
- `apps/web`: aplicación web Next.js.
- `services/api`: API Node.js + TypeScript.
- `packages/shared`: contratos compartidos.
- `docs`: arquitectura y decisiones técnicas.

## Requisitos
Node.js 20.9+ y npm 10+.

## Desarrollo
```bash
npm install
npm run dev
```
Web: http://localhost:3000
API: http://localhost:4000/health

## Variables de entorno
Copiar los archivos `.env.example` de cada aplicación. Nunca subir secretos reales.

## Principios
- Acciones externas sujetas a permisos y aprobación.
- Secretos solo en el servidor.
- Registro de operaciones relevantes.
- Cada módulo debe incluir pruebas y documentación.
