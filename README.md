<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/assets-for-opendex/lgoo-opendex-white.svg">
    <source media="(prefers-color-scheme: light)" srcset="./public/assets-for-opendex/logo-opendex-black.svg">
    <img src="./public/assets-for-opendex/logo-opendex-bicolors.svg" width="112" height="112" alt="Opendex">
  </picture>

  <h1>Opendex Website</h1>

  <p>
    Sitio corporativo de Opendex para comunicar su identidad, práctica,
    investigación, dirección tecnológica y trabajo a largo plazo.
  </p>
</div>

---

## Descripción

Este repositorio contiene la experiencia web pública de Opendex. Su propósito es presentar qué hace la organización, los problemas en los que trabaja, las tecnologías que desarrolla y la dirección de sus futuros despliegues.

La aplicación está construida como una SPA con una entrada explícita de Modern.js. React gestiona la interfaz, TypeScript define los contratos del código y Rspack realiza el empaquetado a través de Modern.js App Tools.

> Este sitio representa la identidad corporativa de Opendex. La oferta de productos y servicios se gestiona de forma independiente en OWS.

## Stack tecnológico

| Área | Tecnología | Uso en el proyecto |
| --- | --- | --- |
| Framework | Modern.js 3 | Desarrollo, configuración y ciclo de build |
| UI | React 19 | Composición de páginas y componentes |
| Lenguaje | TypeScript 5 | Tipado y mantenibilidad |
| Bundler | Rspack | Empaquetado mediante `@modern-js/app-tools` |
| Estilos | Tailwind CSS 3 | Sistema de estilos y diseño responsive |
| Componentes | Radix UI | Primitivas accesibles para interfaces |
| Animación | Motion y Framer Motion | Microinteracciones y transiciones |
| Iconografía | Lucide React y Fluent UI Icons | Iconos de interfaz |
| Formularios | React Hook Form y Zod | Formularios y validación estructurada |
| Runtime | Bun | Instalación y ejecución de scripts |

## Requisitos

- [Bun](https://bun.sh/) `1.3.14` o una versión compatible con el archivo de bloqueo.
- Node.js `22.x`, según la restricción declarada en `package.json`.
- Un navegador moderno con soporte para JavaScript, CSS Grid y Flexbox.

## Inicio rápido

Instala las dependencias desde la raíz del repositorio:

```bash
bun install
```

Inicia el entorno local de desarrollo:

```bash
bun run dev
```

Modern.js publica normalmente el entorno local en:

```text
http://localhost:8080
```

El puerto definitivo siempre debe confirmarse en la salida del comando, ya que puede cambiar si está ocupado.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `bun run dev` | Inicia Modern.js en modo desarrollo |
| `bun run build` | Genera el bundle optimizado para producción |
| `bun run serve` | Sirve localmente la salida de producción |
| `bun run start` | Alias de `modern serve` |
| `bun run typecheck` | Ejecuta TypeScript sin emitir archivos |
| `bun run genkit:dev` | Inicia el entorno local de Genkit |
| `bun run genkit:watch` | Inicia Genkit y observa cambios en sus flujos |

## Arquitectura

```text
opendex-site/
├── public/
│   └── assets-for-opendex/   # Identidad visual, imágenes y recursos públicos
├── src/
│   ├── components/           # Componentes de UI, layout, secciones y proveedores
│   ├── pages/                # Composición de páginas principales
│   ├── routes/               # Layout y páginas utilizadas por la aplicación activa
│   ├── styles/               # Estilos globales, fuentes y tokens visuales
│   ├── ai/                   # Configuración y flujos de Genkit
│   ├── App.tsx               # Resolución de rutas del cliente
│   └── entry.tsx             # Entrada React configurada en Modern.js
├── modern.config.ts          # Entrada, servidor y ajustes de Rspack
├── tailwind.config.ts        # Tokens y extensiones de Tailwind CSS
├── tsconfig.json             # Configuración de TypeScript y alias `@/*`
└── package.json              # Dependencias, requisitos y scripts
```

### Flujo de renderizado

```text
src/entry.tsx
  -> src/App.tsx
    -> src/routes/layout.tsx
      -> Header + página activa + Footer
```

La aplicación usa renderizado del lado del cliente (`ssr: false`). La entrada predeterminada de Modern.js está deshabilitada y se reemplaza por `src/entry.tsx`, declarada como `main` en `modern.config.ts`.

### Rutas activas

| Ruta | Vista |
| --- | --- |
| `/` | Página principal |
| `/es` | Página principal |
| `/en` | Página principal |
| `/developers` | Página para desarrolladores |
| `/pricing` | Página de precios |
| Cualquier otra ruta | Página 404 |

La resolución actual de rutas se realiza en el cliente desde `src/App.tsx`. Al desplegar, el servidor o CDN debe devolver el documento principal para rutas conocidas y permitir que la aplicación resuelva la vista correspondiente.

## Configuración relevante

### Alias de importación

El alias `@/*` apunta a `src/*` tanto en Modern.js como en TypeScript:

```ts
import { Header } from "@/components/layout/header/header";
```

### Recursos públicos

Los recursos de marca se encuentran en `public/assets-for-opendex/`. Al agregar imágenes nuevas:

- Usa nombres descriptivos y estables.
- Prefiere SVG para logotipos e iconografía de marca.
- Usa formatos optimizados como WebP para imágenes rasterizadas.
- Incluye texto alternativo cuando la imagen comunique información.
- Evita duplicar recursos equivalentes.

### Caché de Rspack

La caché persistente está deshabilitada explícitamente en `modern.config.ts`. Esta decisión evita el error de sistema de archivos que anteriormente impedía guardar la caché de Rspack:

```text
Rspack persistent cache save failed: Rspack FS Error: IO error
```

Deshabilitarla no cambia el resultado funcional del bundle, pero puede aumentar el tiempo de compilaciones posteriores. Antes de volver a habilitarla deben verificarse la ruta de caché, los permisos de escritura y el comportamiento del entorno de ejecución.

## Variables de entorno

La web corporativa no requiere variables de entorno para su interfaz principal. Los flujos opcionales de Genkit sí utilizan una credencial del proveedor:

```env
GOOGLE_GENAI_API_KEY=
```

Esta variable debe configurarse únicamente en un entorno local seguro o en el gestor de secretos de la plataforma de despliegue.

Nunca se deben:

- Guardar credenciales reales en el repositorio.
- Exponer esta variable en código ejecutado por el navegador.
- Registrar tokens, prompts sensibles o respuestas privadas en logs públicos.
- Compartir archivos `.env` mediante Git.

## Criterios de desarrollo

- Mantener los cambios pequeños, enfocados y revisables.
- Reutilizar componentes existentes antes de introducir nuevas abstracciones.
- Conservar HTML semántico, navegación por teclado y estados de foco visibles.
- Evitar `any`, `@ts-ignore` y aserciones que oculten errores de tipos.
- No introducir dependencias sin evaluar tamaño, mantenimiento y seguridad.
- Optimizar imágenes y evitar efectos que degraden la carga inicial.
- Mantener separado el contenido corporativo de la oferta comercial de OWS.

## Seguridad

Aunque este repositorio contiene principalmente una interfaz pública, debe tratarse como software de producción:

- Todo dato remoto debe considerarse no confiable y validarse antes de utilizarse.
- No deben insertarse cadenas no confiables como HTML.
- Los enlaces externos deben revisarse y usar atributos seguros cuando abran otra pestaña.
- Los servicios de terceros deben cargarse de forma deliberada y documentada.
- Las credenciales de Genkit deben permanecer exclusivamente del lado del servidor o del entorno de desarrollo.
- Los cambios relacionados con identidad, sesiones, permisos o datos personales requieren una revisión de seguridad específica.

## Validación antes de entregar cambios

Ejecuta solamente las comprobaciones necesarias para el alcance de tu cambio:

```bash
bun run typecheck
bun run build
```

Para una revisión visual, inicia el entorno local y comprueba al menos:

- Navegación en escritorio y móvil.
- Rutas `/`, `/es`, `/en`, `/developers` y `/pricing`.
- Estados hover y focus mediante teclado.
- Contraste, desbordamientos y legibilidad.
- Carga correcta de imágenes, fuentes y recursos públicos.
- Comportamiento de la página 404.

## Resolución de problemas

### Modern.js no encuentra una entrada válida

Confirma que `src/entry.tsx` exista y que `modern.config.ts` conserve la entrada explícita:

```ts
source: {
  disableDefaultEntries: true,
  entries: {
    main: "./src/entry.tsx",
  },
  mainEntryName: "main",
}
```

### El comando `modern` no existe globalmente

No es necesario instalar Modern.js de forma global. Usa los scripts del proyecto para ejecutar el binario local:

```bash
bun run dev
```

### La aplicación muestra una página vacía

Revisa la consola del navegador y confirma que exista el contenedor `#root`. `src/entry.tsx` detiene la inicialización con un error explícito cuando ese elemento no está disponible.

## Licencia

Copyright © 2025 Opendex Cloud Mexico. Todos los derechos reservados.

Este repositorio utiliza una licencia propietaria. Su uso, reproducción, modificación, distribución o divulgación está restringido a lo permitido expresamente en [LICENSE.txt](./LICENSE.txt). El código no debe publicarse ni compartirse fuera de las personas y entidades autorizadas por Opendex Cloud Mexico.
