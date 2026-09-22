# Pedidos360 — Frontend (Angular)

Proyecto Angular mínimo, listo para que sigas la guía de MSAL desde aquí.

## 1. Requisitos

- Node.js instalado (v18 o superior recomendado).
- No necesitas tener Angular CLI instalado globalmente: `npm install` se encarga de todo.

## 2. Primera vez: instalar dependencias

Abre una terminal **dentro de esta carpeta** (donde está `package.json`) y ejecuta:

```bash
npm install
```

Esto va a descargar Angular y todo lo necesario. Puede tardar 1-3 minutos la primera vez.

## 3. Ejecutar el proyecto

```bash
npm start
```

Esto es equivalente a `ng serve`. Abre tu navegador en:

```
http://localhost:4200
```

Si ves el mensaje "Pedidos360 - Si ves esto, tu proyecto Angular está corriendo correctamente.",
todo quedó bien instalado.

## 4. Siguiente paso: agregar MSAL

Este proyecto todavía **no tiene MSAL instalado**. Ese es el siguiente paso de tu guía:

```bash
npm install @azure/msal-browser @azure/msal-angular
```

Después de instalarlo, vamos a completar juntos:
- `src/environments/environment.ts` (con tu clientId, tenantId, etc. — ya dejé comentarios ahí
  indicando qué va)
- La factory de MSAL y su registro en `src/app/app.config.ts` (también dejé comentarios ahí)
- Los botones de login/logout en `app.component.ts`

## 5. Estructura actual del proyecto

```
src/
├── index.html
├── main.ts                  # arranque de la app
├── styles.css
├── environments/
│   └── environment.ts       # aquí van tus datos de Entra ID (pendiente)
└── app/
    ├── app.component.ts     # componente raíz
    ├── app.component.html
    ├── app.config.ts        # providers globales (aquí se registrará MSAL)
    └── app.routes.ts        # rutas (vacío por ahora)
```
