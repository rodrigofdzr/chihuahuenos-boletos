# Chihuahueños S.A. de C.V. · Boletos de autobús

Sistema de compra de boletos entre estados.

- `backend/`: API en **Nest** + TypeORM + Postgres
- `frontend/`: **Next 14** (App Router, server actions) + NextUI + Tailwind

## Cómo levantarlo

1. Crea un bucket **privado** en S3 y un usuario de IAM con permisos `s3:PutObject` y `s3:GetObject` sobre ese bucket.
2. Copia `.env.example` como `.env` y llena `AWS_BUCKET`, `AWS_ACCESS_KEY_ID` y `AWS_SECRET_ACCESS_KEY` (y `AWS_REGION` si tu bucket no está en `us-east-2`).
3. Levanta todo:

```bash
docker compose up --build
```

| Servicio | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API | http://localhost:4000 |
| Documentación de la API (Swagger) | http://localhost:4000/api |

La primera vez que arranca, la API crea:

- El usuario administrador **admin@chihuahuenos.com / admin12345**
- Las 4 rutas (Oaxaca → Puebla, Chihuahua → Nuevo León, Baja California Norte → Baja California Sur y Chihuahua → CDMX), cada una con 3 salidas de 40 asientos

Los clientes se registran desde `/signup`. Sin las llaves de AWS todo funciona excepto subir la identificación.

### Sin Docker (para desarrollar)

```bash
# Postgres corriendo en localhost:5432 con una base llamada "chihuahuenos"
cd backend && npm install && npm run start:dev      # puerto 4000
cd frontend && npm install && npm run dev           # puerto 3000
```

## ¿Qué puede hacer cada quien?

**Cliente**
1. Ver las rutas y sus próximas salidas, con cuántos asientos quedan.
2. Elegir asientos en el mapa del autobús. El asiento se **aparta durante 5 minutos** en cuanto lo tocas.
3. Comprar y ver sus boletos en *Mis boletos*.
4. Subir su INE o pasaporte en *Mi perfil* (bonus). El archivo se guarda en S3.

**Administrador**: además de lo anterior, puede crear rutas y salidas nuevas y verificar los documentos de identidad. Al dar clic en *Ver documento*, la API genera un enlace de S3 que solo funciona 5 minutos, así las identificaciones nunca quedan públicas.

## ¿Cómo se evita que dos personas compren el mismo asiento?

1. Al tocar un asiento, el frontend llama a `POST /tickets/reserve`.
2. El backend abre una transacción y lee los asientos con `SELECT ... FOR UPDATE`
   (`lock: { mode: 'pessimistic_write' }` en `tickets.service.ts`).
   Si dos personas piden el mismo asiento al mismo tiempo, Postgres hace esperar a la segunda.
   Cuando la segunda por fin lo lee, el asiento ya está apartado y recibe un **409**.
3. El apartado dura 5 minutos (`reservedUntil`). Si no se paga, el asiento vuelve a quedar libre solo.
4. Al pagar (`POST /tickets/purchase`) se repite el bloqueo y se confirma que los asientos siguen apartados a tu nombre.
   Además, `Ticket → Seat` es `OneToOne`, así que la base de datos no permite vender un asiento dos veces.
5. El mapa de asientos se refresca cada 5 segundos, así que ves lo que apartan los demás sin recargar.

## Endpoints

| Método | Ruta | Quién |
|---|---|---|
| POST | `/auth/signup`, `/auth/login` | Público |
| GET | `/auth/me` | Cliente |
| POST | `/auth/identity` (archivo `file`: JPG, PNG o PDF, máximo 5 MB) | Cliente |
| GET | `/auth/identity/pending` | Admin |
| GET | `/auth/identity/:userId` (regresa `{ url }`, un enlace temporal de S3) | Admin |
| PATCH | `/auth/identity/:userId/verify` | Admin |
| GET | `/routes`, `/routes/:id` | Público |
| POST / PATCH / DELETE | `/routes`, `/routes/:id` | Admin |
| GET | `/trips?routeId=1` | Público |
| GET | `/trips/:id` (incluye el mapa de asientos) | Cliente |
| POST / DELETE | `/trips`, `/trips/:id` | Admin |
| POST | `/tickets/reserve`, `/tickets/release`, `/tickets/purchase` | Cliente |
| GET | `/tickets/me` | Cliente |

## Estructura

```
backend/src
├── auth/        usuarios, login con JWT, roles y documento de identidad
├── aws/         AwsService: subir archivos a S3 y generar enlaces temporales
├── routes/      rutas (origen, destino, precio)
├── trips/       salidas de cada ruta y sus asientos
├── tickets/     apartar, liberar y comprar asientos
└── seed/        datos iniciales

frontend
├── actions/     server actions que llaman a la API
├── app/(auth)   login y registro
├── app/dashboard
│   ├── page.tsx            rutas
│   ├── rutas/[routeId]     salidas de una ruta
│   ├── viajes/[tripId]     mapa de asientos y compra
│   ├── boletos             mis boletos
│   ├── perfil              verificación de identidad
│   └── admin               rutas, salidas y documentos
├── components/  ActionForm y Logo
└── helpers/     apiFetch, AuthHeaders, formatos de fecha y dinero
```
