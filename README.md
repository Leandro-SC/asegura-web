# Asegura - Sitio Web Corporativo

Sitio web corporativo de seguridad empresarial, desarrollado con tecnologías modernas y optimizado para producción.

## 🚀 Características

- **Diseño Mobile First** - Optimizado para dispositivos móviles desde el CSS base
- **Arquitectura SEO Avanzada** - Meta tags, Schema.org, URLs semánticas
- **Core Web Vitals Optimizado** - LCP, CLS, INP optimizados
- **Diseño UX/CRO** - Principios de conversión B2B aplicados
- **Copias de Seguridad** - Contenido profesional en español

## 🛠️ Tecnologías

- **HTML5** - Semántico y accesible
- **SCSS** - Modular y escalable
- **JavaScript ES6+** - Vanilla sin dependencias
- **Gulp** - Automatización de tareas

## 📁 Estructura del Proyecto

```
asegura-web/
├── src/
│   ├── html/
│   │   ├── partials/
│   │   │   ├── header.html
│   │   │   ├── footer.html
│   │   │   └── cta.html
│   │   ├── index.html
│   │   ├── servicios.html
│   │   ├── nosotros.html
│   │   ├── especialidades.html
│   │   ├── contacto.html
│   │   └── privacidad.html
│   ├── scss/
│   │   ├── base/
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   ├── _normalize.scss
│   │   │   └── _globales.scss
│   │   ├── layout/
│   │   │   ├── _header.scss
│   │   │   ├── _footer.scss
│   │   │   ├── _navigation.scss
│   │   │   └── _grid.scss
│   │   ├── components/
│   │   │   ├── _buttons.scss
│   │   │   ├── _cards.scss
│   │   │   ├── _forms.scss
│   │   │   ├── _cta.scss
│   │   │   └── _services.scss
│   │   ├── pages/
│   │   │   ├── _home.scss
│   │   │   ├── _servicios.scss
│   │   │   ├── _nosotros.scss
│   │   │   ├── _especialidades.scss
│   │   │   └── _contacto.scss
│   │   └── app.scss
│   ├── js/
│   │   ├── modules/
│   │   │   └── main.js
│   │   └── main.js
│   └── images/
│       └── placeholders/
├── build/
├── gulpfile.js
├── package.json
└── README.md
```

## 🔧 Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias:**
```bash
npm install
```

3. **Ejecutar en desarrollo:**
```bash
npm start
```
Esto iniciara el servidor local y watched los cambios.

4. **Build para producción:**
```bash
npm run build
```

## 📄 Páginas del Sitio

- **Home** (`index.html`) - Página principal con hero, servicios, estadísticas
- **Nosotros** (`nosotros.html`) - Información corporativa, equipo, valores
- **Servicios** (`servicios.html`) - Catálogo de servicios de seguridad
- **Especialidades SST** (`especialidades.html`) - Especialidad en seguridad y salud ocupacional
- **Contacto** (`contacto.html`) - Formulario de contacto e información
- **Privacidad** (`privacidad.html`) - Política de privacidad

## 🎨 Personalización

### Variables SCSS
Editar `src/scss/base/_variables.scss` para cambiar:
- Colores principales
- Tipografía
- Espaciados
- Breakpoints

### Contenido
Editar los archivos HTML en `src/html/` para modificar el contenido.

## 📱 Responsive

El sitio utiliza breakpoints mobile-first:
- **Teléfono**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1279px
- **Desktop XL**: 1280px+

## 🔒 SEO

El sitio incluye:
- Meta tags optimizados
- Open Graph para redes sociales
- Schema.org LocalBusiness
- URLs semánticas
- Semantic HTML5

## 📝 Licencia

© 2024 Asegura - Seguridad Empresarial Perú. Todos los derechos reservados.

---

Desarrollado siguiendo las mejores prácticas de desarrollo web corporativo.

