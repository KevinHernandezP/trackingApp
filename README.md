# Technical Test - React Application

Aplicación web desarrollada con React + TypeScript enfocada en:

- Arquitectura escalable
- Reutilización de componentes
- Personalización dinámica por URL
- Tracking de eventos con `dataLayer`
- Buenas prácticas de frontend

---

# 🚀 Tecnologías

- React
- TypeScript
- Vite
- TailwindCSS
- React Router DOM
- Vitest
- React Testing Library

---

# 🏗️ Arquitectura

El proyecto fue estructurado utilizando una arquitectura basada en features y separación de responsabilidades.

## Estructura principal

```txt
src/
├── analytics/
├── app/
├── features/
├── shared/
├── themes/
└── pages/
Principales decisiones técnicas
Componentes reutilizables y desacoplados
Lógica separada mediante hooks y services
Sistema de themes dinámicos basado en URL params
Tracking centralizado mediante un Analytics Service
Código tipado utilizando TypeScript
🎨 Personalización dinámica

La aplicación permite modificar visualmente la experiencia utilizando parámetros en la URL.

Ejemplos
/?num=1
/?num=2
/?num=3

Dependiendo del parámetro:

Cambian colores
Cambian textos
Cambia branding/logo
Cambia estilo visual

La lógica interna de los componentes permanece intacta.

📊 Tracking y Analytics

Se implementó un sistema de tracking simulando Google Tag Manager utilizando window.dataLayer.

Eventos registrados
Captura de nombre
{
  event: 'name_input',
  method: 'manual'
}
Visualización del nombre
{
  event: 'name_displayed'
}
Cambio de theme
{
  event: 'theme_loaded',
  num: 2
}
🧪 Testing

Se implementaron pruebas unitarias e integración utilizando:

Vitest
React Testing Library

Cobertura principal:

Analytics Service
Input components
Modal component
User flow
▶️ Instalación
npm install
▶️ Ejecutar proyecto
npm run dev
🧪 Ejecutar tests
npm run test
🌐 Deploy

Aplicación desplegada en Vercel.

📌 Consideraciones

La aplicación fue desarrollada priorizando:

Escalabilidad
Mantenibilidad
Reutilización
Clean Code
Separación de responsabilidades