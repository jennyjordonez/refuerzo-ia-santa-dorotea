# Refuerzo con IA - U.E. Santa Dorotea

Herramienta de refuerzo pedagógico con inteligencia artificial para estudiantes.

**Desarrollado por: MSc Jenny Ordoñez**

---

## 📋 Instrucciones para desplegar en Netlify

### Paso 1: Crear un repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión (crea una cuenta si no tienes)
2. Click en el `+` arriba a la derecha → "New repository"
3. Nombre: `refuerzo-ia-santa-dorotea` (o el que prefieras)
4. Selecciona "Public" (importante, para que Netlify pueda acceder)
5. Click en "Create repository"

### Paso 2: Subir esta carpeta a GitHub

Abre tu terminal (Command Prompt en Windows, Terminal en Mac/Linux) en la carpeta `refuerzo-ia-netlify/`:

```bash
git init
git add .
git commit -m "Versión inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/refuerzo-ia-santa-dorotea.git
git push -u origin main
```

(Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub)

### Paso 3: Conectar con Netlify

1. Ve a [netlify.com](https://netlify.com) e inicia sesión (o crea una cuenta gratis)
2. Click en "Add new site" → "Import an existing project"
3. Selecciona GitHub y autoriza a Netlify
4. Busca tu repositorio `refuerzo-ia-santa-dorotea`
5. En "Build settings":
   - **Base directory**: (dejar vacío)
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click en "Deploy site"

¡Listo! En 1-2 minutos Netlify compilará todo y te dará una URL como:
`https://refuerzo-ia-santa-dorotea.netlify.app`

---

## 🔑 Importante: Cambiar la API a Gemini (próximo paso)

Esta versión usa Claude API, que requiere una llave. Para desplegar de verdad sin exponer tu llave, necesitamos cambiar a **Gemini API gratis** y una función serverless.

Jenny te guiará en ese cambio cuando esté lista para el despliegue final.

---

## 📱 Usar la app

1. Abre el enlace de Netlify en tu navegador
2. **Como docente:** ingresa tu código (ej. SD-2ATD)
3. **Como estudiante:** espera a que tu docente comparta el código del parcial

---

## 📞 Soporte

Si algo falla durante el despliegue, reporta:
- El error exacto que ves
- El paso en el que se queda (GitHub, Netlify, etc.)

¡Cualquier cosa, avísame!
