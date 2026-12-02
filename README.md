# CL Hair Studio ✦ Villa Luro

Sitio web oficial y landing page interactiva de **CL Hair Studio** (`@clhairstudio.ba`), estudio capilar privado liderado por **Candela Luján Lestido** en Villa Luro, Ciudad Autónoma de Buenos Aires.

Especializado en **Alisado con células madres 100% libre de formol**, **Botox capilar restaurador**, **Cortes con asesoramiento personalizado** y **Peinados para eventos**, con un enfoque de salud capilar sin daños ni vapores tóxicos.

---

## ✦ Identidad Visual & Diseño

- **Paleta de Colores Oficial:**
  - Crema Base: `#FCF5EB`
  - Arena Cálido: `#EFE1C9`
  - Naranja Neón / Acento: `#D95B16` / `#FF7A2F`
  - Terracota: `#B36339`
  - Verde Oliva: `#6B6B32`
  - Fondo Oscuro Cálido: `#1E1B16`
- **Recursos Identitarios:**
  - Trazado de luz LED de neón orgánico inspirado en la pared real del estudio (acento cálido con doble filamento y glow difuminado).
  - Comparadores interactivos táctiles de **Antes y Después** para Alisado, Botox y Corte.
  - Catálogo de productos en estudio con selector de aromas/variantes y enlaces directos a Instagram DM.
  - Marco tipo arco y retratos fotográficos auténticos de Candela y del salón.
  - Navegación responsive fluida con drawer móvil optimizado.

---

## ✦ Stack Tecnológico

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server:** [Vite](https://vitejs.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS Custom Properties
- **Íconos:** SVGs vectoriales inline livianos (cero librerías externas de íconos)
- **Optimización de Assets:** Imágenes en formato WebP optimizadas con compresión de alta fidelidad.

---

## ✦ Estructura del Proyecto

```text
CL Hair Studio/
├── public/                 # Archivos estáticos públicos (hero.webp para Open Graph y Schema.org)
├── src/
│   ├── assets/
│   │   ├── brand/          # Logotipos oficiales (cl-logo.png, cl-logo-light.png)
│   │   ├── productos/      # 8 productos en WebP con fondo transparente
│   │   └── studio/         # Hero, retrato de Cande, antes/después y servicios
│   ├── App.tsx             # Componente raíz con toda la narrativa y lógica UI
│   ├── index.css           # Sistema de diseño, tokens, tipografías y media queries
│   └── main.tsx            # Punto de entrada de la aplicación
├── index.html              # HTML con meta tags Open Graph, Twitter y Schema.org HairSalon
├── package.json            # Scripts y dependencias del proyecto
├── tsconfig.json           # Configuración de TypeScript
└── vite.config.ts          # Configuración de Vite
```

---

## ✦ Instalación y Desarrollo Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/martuugreco1104/CLHairStudio.git
   cd CLHairStudio
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:8443/`.

4. **Compilar para producción:**
   ```bash
   npm run build
   ```
   Genera los archivos listos para producción en la carpeta `dist/`.

5. **Previsualizar la compilación:**
   ```bash
   npm run preview
   ```

---

## ✦ Deploy en Netlify / Vercel

### Configuración para Netlify:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18+ o 20+

---

## ✦ Contacto y Ubicación

- **Instagram Oficial:** [@clhairstudio.ba](https://www.instagram.com/clhairstudio.ba/)
- **Ubicación:** Villa Luro, CABA (zona Av. Juan B. Justo y Av. Lope de Vega).
- **Atención:** Turnos personalizados y privados coordinados exclusivamente vía Instagram DM.
