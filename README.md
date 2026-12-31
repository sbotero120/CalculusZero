# Deriva · aprende cálculo diferencial

Plataforma de estudio progresiva en español: comienza en aritmética, recorre álgebra, funciones, límites y derivadas, y termina con aplicaciones y repaso acumulativo. El plan organiza 84 sesiones en nueve etapas y guarda el avance en el navegador.

## Iniciar en desarrollo

Requiere Node.js 20 o posterior.

```powershell
npm install
npm run dev
```

Abre la dirección local que muestra Vite en la terminal, normalmente `http://localhost:5173`.

## Publicar en GitHub Pages

El repositorio publica automáticamente la aplicación al hacer push a `main`. El sitio estará disponible en [https://sbotero120.github.io/CalculusZero/](https://sbotero120.github.io/CalculusZero/). El flujo de GitHub Actions construye `dist/` y lo publica; la primera vez habilita Pages para el repositorio.

Para publicar cambios:

```powershell
git add .
git commit -m "Describe tus cambios"
git push origin main
```

Puedes revisar el progreso en la pestaña **Actions** del repositorio. Si GitHub no permite habilitar Pages automáticamente, entra en **Settings → Pages** y selecciona **GitHub Actions** como origen; después vuelve a ejecutar el flujo.

## Contenido y hábitos

- Cada sesión propone 40 minutos de teoría, 50 de práctica y 30 de corrección/reflexión.
- Al iniciar una sesión o el día de estudio comienza el cronómetro de la meta diaria (2 horas por defecto); se puede pausar y reanudar, y al terminar muestra un aviso para descansar.
- Para avanzar hay que responder 10 ejercicios, lograr al menos 8 correctos, corregir los errores y guardar una reflexión.
- El calendario permite escoger días, horas de estudio y una hora de recordatorio; la racha respeta los días de descanso configurados.
- El cuaderno guarda texto y dibujos, incluye botones de símbolos matemáticos y una calculadora con funciones trigonométricas, radianes/grados, factoriales, porcentajes y constantes.
- Cada tema incluye un enlace directo a un video recomendado; puedes marcarlo como visto y el seguimiento se conserva en el navegador.
- Los recordatorios del navegador requieren permiso y que la aplicación siga abierta a la hora indicada.
- El avance y las preferencias se guardan localmente en el navegador; no se necesita una cuenta ni un servidor.

## Comprobaciones

```powershell
npm test
npm run build
```