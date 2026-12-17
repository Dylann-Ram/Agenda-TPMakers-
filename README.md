# Agenda Maker

Mini app de la Red de Liceos SOFOFA: el estudiante inicia sesión con Google, la app
reconoce su liceo por el dominio del correo y le muestra el botón para agendar con el
maker de su makerspace. La reserva ocurre en Google Calendar. La app no tiene base de
datos ni guarda datos personales: la sesión vive solo en una cookie cifrada.

## Desarrollo local

```bash
cp .env.example .env.local   # y completa los valores
pnpm install
pnpm dev                     # http://localhost:3000
```

## Agregar o cambiar un liceo

Los liceos y sus links de agenda están en `config/liceos.ts`. Para cambiar un link,
edita ese archivo y despliega. Los logos van en `public/logos/`.

## Despliegue (AWS Amplify)

El build está en `amplify.yml` y los encabezados de caché en `customHttp.yml`. Lo que
no vive en el repo y hay que configurar a mano en la consola:

1. **Variables de entorno** (las de `.env.example`): `AUTH_SECRET` propio de cada
   entorno, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_URL` y
   `AUTH_TRUST_HOST=true`. Cambiar una variable exige redesplegar.
2. **Hospedaje → Caché y encabezados**: activar "Guardar las cookies en la clave de
   caché".
3. **Dominio personalizado**: `agenda.tpmakers.cl`.
4. **Google Cloud** (proyecto `red-makerspace`, cliente `reservas-maker`): la URI de
   redirección `https://agenda.tpmakers.cl/api/auth/callback/google`.

La app solo pide los permisos `openid`, `email` y `profile`. No agregues otros: el
proyecto de Google está en modo "Prueba" y lo comparte con TP Makers, y con permisos
básicos Google deja entrar a cualquier cuenta. Con cualquier otro permiso, solo los
usuarios de prueba podrían iniciar sesión, en las dos apps.
