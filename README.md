# Benjamín Morales (@RyuDakai) — Portfolio

Portafolio profesional de Ingeniería en Informática y Desarrollo Full-Stack con arquitectura **Obsidian Copper × Broadside 3D**, construido con **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js (Custom GLSL Shaders)**, **GSAP + ScrollTrigger**, **Lenis** y **Framer Motion**.

## Arquitectura & Experiencias

- **Doble Motor 3D WebGL en Three.js**: Topografía GLSL en cobre `#FE5000` a pantalla completa con ondas sísmicas al clic + escultura orgánica 3D de cobre líquido (ruido Simplex 3D + iluminación Fresnel) flotando en el Hero con controles `CALM / KINETIC` y `PULSO`.
- **Tipografía Editorial de Precisión**: `Bricolage Grotesque` + acentos cursiva `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono` (cero emojis, 100% iconografía vectorial con `lucide-react` y SVGs propios).
- **Manifiesto Broadside (`#FE5000`)**: Banda declarativa con trama diagonal arquitectónica a 45°, **Fadelist interactivo** y cinta tipográfica con *scroll-scrub*.
- **Craft Lab (3 Micro-Demos de Ingeniería)**:
  - Trazador QR interactivo de etapas basado en **CobreWash (Proyecto de Título)**.
  - Validador masivo en vivo de lote **5,000+ registros CSV** basado en **NuamTax**.
  - Simulador de colisión y bloqueo de concurrencia **PGlite** basado en **CADO Odontología (`cadocalama.cl`)**.
- **Reel Horizontal Pinneado en GSAP (`#projects`)**: Galería horizontal para **01 CobreWash (`PROYECTO DE TÍTULO`)**, `02 CADO`, `03 NuamTax` y `04 ACG`, con conmutador `Vista Real / Diagrama Vivo` y drawer arquitectónico con Lightbox.
- **Grafo SVG de Trazabilidad (`#architecture`)**, **Paleta de Comandos (`Ctrl+K`)**, **Regla Lateral de Actos** y **Contacto Protegido (`/api/contact`)** sin correos públicos expuestos.

## Variables de Entorno Opcionales (Contacto)

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TARGET_EMAIL=tu-correo-privado@dominio.com
RESEND_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
# Alternativa genérica por webhook:
# CONTACT_WEBHOOK_URL=https://...
```

## Desarrollo Local

```bash
npm install
npm run dev
npm run build
```
