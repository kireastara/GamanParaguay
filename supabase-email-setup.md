# Respuesta automática de proyectos por correo

El sitio usa la tabla `public."base de datos proyectos paraguay"` y solo incluye fichas con `approved = true`. El contenido se compara con el interés y los detalles de la consulta; se envían hasta tres coincidencias aprobadas. La tabla está vacía al momento de preparar esta integración: mientras no cargues fichas aprobadas, el cliente recibirá un acuse de recibo y se le indicará que un asesor revisará opciones, sin inventar proyectos.

## 1. Preparar Gmail y Google OAuth

El correo se envía mediante la Gmail API desde una Supabase Edge Function. No se usa el SMTP de Supabase Auth, que está destinado a correos de autenticación.

1. En Google Cloud Console, crea o selecciona un proyecto, habilita **Gmail API** y configura OAuth consent screen.
2. Crea un OAuth Client ID y autoriza la cuenta remitente con el scope `https://www.googleapis.com/auth/gmail.send`. Puedes usar OAuth 2.0 Playground con tus propias credenciales de cliente para obtener el refresh token; solicita acceso sin conexión (`access_type=offline`).
3. Obtén un refresh token OAuth de larga duración para esa cuenta. No lo compartas en el chat ni lo incluyas en el sitio.
4. Configura los secretos en Supabase/Edge Functions. Ejemplo usando Supabase CLI:

   ```powershell
   supabase secrets set GMAIL_CLIENT_ID="..."
   supabase secrets set GMAIL_CLIENT_SECRET="..."
   supabase secrets set GMAIL_REFRESH_TOKEN="..."
   supabase secrets set GMAIL_SENDER_EMAIL="cuenta-remitente@gmail.com"
   supabase secrets set LEAD_WEBHOOK_SECRET="un-secreto-largo-y-aleatorio"
   ```

   Usa exactamente el mismo valor de `LEAD_WEBHOOK_SECRET` en el encabezado del webhook. Mantén estas credenciales exclusivamente como secretos de servidor.
   Si la pantalla de consentimiento OAuth permanece en modo de prueba, Google puede revocar el refresh token después de siete días; publica la app OAuth o configura un flujo de producción antes de depender de la automatización.

## 2. Crear la cola de correo y desplegar la función

1. Ejecuta [`supabase-email-setup.sql`](./supabase-email-setup.sql) en Supabase **SQL Editor**.
2. Desde la raíz del proyecto, con Supabase CLI vinculado al proyecto:

   ```powershell
   supabase functions deploy send-lead-response
   ```

   El archivo [`supabase/config.toml`](./supabase/config.toml) desactiva la verificación JWT de la puerta de entrada porque la llamada proviene de un Database Webhook. La función valida su propio encabezado `Authorization: Bearer ...` usando el secreto largo.

## 3. Conectar la inserción de leads

En Supabase **Database → Webhooks**, crea un webhook:

- Tabla: `public.leads`
- Evento: `INSERT`
- Método: `POST`
- URL: `https://aweexqpbcnjgocttvjfa.supabase.co/functions/v1/send-lead-response`
- Encabezado personalizado:
  - `Authorization` → `Bearer <el mismo LEAD_WEBHOOK_SECRET>`
- Tipo de contenido: `application/json`

El webhook manda el registro insertado a la función. La función busca el lead por su ID en servidor, consulta las fichas aprobadas, envía el email y registra el resultado en `lead_email_outbox`.

## 4. Cargar y aprobar proyectos

Importa fichas desde **Table Editor → base de datos proyectos paraguay**. Rellena:

- `category`: categoría legible, por ejemplo `Residencial`, `Alquiler` o `Comercial`.
- `title`: nombre del proyecto.
- `content`: descripción precisa, presupuesto/precios si están confirmados, zona, etapa y condiciones.
- `source_url`: enlace público de referencia (opcional).
- `approved`: déjalo `false` hasta que el equipo revise el contenido; cámbialo a `true` para incluirlo en respuestas.
- `updated_at`: fecha de última verificación.

El envío no calcula ni promete rentabilidad. La coincidencia es textual por interés y detalles; no se filtra por presupuesto porque la tabla de conocimiento no tiene un campo de precio estructurado. Añade el rango y su fecha en `content` para que el asesor pueda validarlo.

## 5. Probar y operar

Envía una consulta real con consentimiento desde el formulario y comprueba:

- **Edge Functions → Logs** para el resultado del envío.
- La fila de `lead_email_outbox`: `sent` o `failed`.
- La recepción del correo (revisa spam/promociones).

La función es idempotente para webhooks repetidos mientras la fila esté `sending` o `sent`. Si un envío falla, revisa la causa y restablece solo esa fila para reintentar:

```sql
update public.lead_email_outbox
set status = 'pending', last_error = null, updated_at = now()
where lead_id = 'UUID-DEL-LEAD' and status = 'failed';
```

Luego vuelve a disparar el Database Webhook para ese lead usando la opción de prueba/reenvío disponible en Supabase. Evita reintentar un mensaje ya enviado para no duplicar correos.

Las tablas de conocimiento y leads contienen información operativa y datos personales: limita el acceso a administradores, conserva RLS y evita incluir secretos en el frontend o repositorio.
