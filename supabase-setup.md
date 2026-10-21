# Configurar el panel de consultas

El formulario público y el panel de administración usan Supabase para compartir consultas entre dispositivos. No guardes la clave `service_role` en archivos del sitio: el navegador solo debe usar la clave pública (`anon`/publishable) y las políticas RLS de este proyecto.

## Preparación

1. Crea un proyecto de Supabase y abre **SQL Editor**.
2. Ejecuta el contenido de [`supabase-schema.sql`](./supabase-schema.sql).
3. En **Authentication → Users**, crea una cuenta para cada persona administradora y confirma su correo.
4. Copia el UUID del usuario y autorízalo en el SQL Editor:

   ```sql
   insert into public.lead_admins (user_id)
   values ('UUID-DEL-USUARIO-AUTORIZADO');
   ```

5. Copia la Project URL y la clave pública (anon/publishable) desde la configuración de API del proyecto y pégalas en `supabase-config.js`:

   ```js
   window.SURCAPITAL_SUPABASE = {
     url: "https://TU-PROYECTO.supabase.co",
     anonKey: "TU-CLAVE-PUBLICA"
   };
   ```

6. Publica los archivos del sitio bajo el mismo dominio y con HTTPS. El formulario y el panel necesitan un origen web; no se debe operar desde `file://`.
7. Abre `admin.html`, inicia sesión con una cuenta autorizada y verifica el panel con una consulta de prueba.
8. Para configurar el correo automático basado en proyectos aprobados, sigue [`supabase-email-setup.md`](./supabase-email-setup.md).

## Acceso y privacidad

- RLS permite que visitantes anónimos creen consultas nuevas; no pueden leerlas.
- Solo los UUID incluidos en `lead_admins` pueden leer o actualizar las consultas. El panel verifica ese permiso además del inicio de sesión.
- No se incluye una cuenta administrativa predeterminada. Cada operador debe tener su propio usuario y autorización.
- La clave pública de Supabase no es una contraseña; la seguridad de los datos depende de mantener RLS activo y las autorizaciones correctas. Nunca publiques la clave `service_role`.
- El CSV exportado contiene datos personales. Guárdalo y compártelo únicamente con personas autorizadas.
- Configura en Supabase una política de retención y copias de seguridad acorde con las obligaciones de privacidad aplicables.
