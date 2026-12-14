# simcii-web-test

## Variables de entorno

Configura esta variable en Vercel antes de desplegar:

- `MAPBOX_TOKEN`: token público de Mapbox usado para renderizar el mapa.

El token ya no está hardcodeado en los archivos del sitio. En producción el cliente lo obtiene desde `/api/config`, que lee `process.env.MAPBOX_TOKEN` en Vercel.

El formulario (`/api/contact`) envía con Amazon SES desde `no-reply@accionet.cl` (dominio verificado, us-east-1). Sin `CONTACT_TO_EMAIL` va a cristian, juanandres y juanpablo @accionet.net; mientras se prueba, `CONTACT_TO_EMAIL` en Vercel (Production y Preview) lo deja sólo en cristian@accionet.net. No hay llaves guardadas: la función asume el rol IAM `simcii-web-contacto-ses` con el token OIDC de Vercel. El remitente se cambia con `CONTACT_FROM_EMAIL`.

## Diseño

El sitio usa la marca «Testigo» (Dirección B). Detalle de diseño y cómo regenerar el mapa 3D (Blender), el video de fondo (Remotion) y la imagen para redes en `DESIGN.md`.

## Medición (Google Tag Manager + GA4)

Todas las páginas cargan el contenedor `GTM-PC4VTKB6` (cuenta Accionet) y `assets/medicion.js`. El contenedor manda los datos a la propiedad GA4 «SIMCII · simcii.ai» (`G-F1PJV0T09L`). Cada página declara su `page_type` (`home`, `solucion`, `industria`, `guia`) en el fragmento de GTM.

Eventos que llegan al `dataLayer`:

| Evento | Parámetros | Origen |
| --- | --- | --- |
| `generate_lead` (evento clave) | `form_id`, `industria`, `lecturas`, `sitios`, `estaciones`, `dolor` | `guia.js` (demo guiada, igual en todas las páginas) |
| `demo_inicio`, `demo_paso`, `demo_error` | `form_id`, `paso_numero`, `paso_nombre`, `error_tipo` | `guia.js` |
| `cta_demo_click` | `cta_ubicacion`, `cta_texto` | `medicion.js` |
| `contacto_email_click` (evento clave) | `cta_ubicacion` | `medicion.js` |
| `select_content` | `content_type`, `content_id`, `cta_ubicacion` | `medicion.js` (enlaces a soluciones, industrias y guías) |
| `faq_abrir` | `faq_pregunta` | `medicion.js` |
| `mapa_interaccion` | `mapa_tipo`, `mapa_elemento` | `site.js` |
| `web_vitals` | `metric_name`, `metric_value`, `metric_rating`, `metric_id` | `medicion.js` |

Nunca se manda el correo, nombre ni teléfono del formulario. La definición del contenedor está en `tools/gtm/contenedor-simcii.json`: para cambiar etiquetas, edítalo, impórtalo en GTM (Administrador → Importar contenedor → Sobrescribir) y publica. Cada parámetro tiene su dimensión personalizada en GA4.

Consentimiento: el fragmento de GTM declara publicidad denegada y analítica concedida por defecto, y aplica la decisión guardada en `localStorage` (`simcii-cookies`: `si` concede todo, `no` deniega también la analítica). El aviso de cookies y el enlace «Cookies» del pie para cambiar la decisión los crea `assets/medicion.js`.
