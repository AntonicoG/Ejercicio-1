# Reflexión final: desarrollo con IA en TaskFlow
Y, mi reflexión final del desarrollo con IA.

## 1. Comparativa con IA vs sin IA

* **Velocidad de desarrollo:**
  * **Sin IA:** escribir desde cero la lógica de `LocalStorage`, filtros, estadísticas, *drag and drop* y clases de Tailwind requiere más búsquedas en documentación y pruebas manuales.
  * **Con IA:** acelera mucho el prototipado, la generación de funciones repetitivas o de búsqueda/normalización y la detección rápida de fallos de lógica.
* **Comprensión y aprendizaje:**
  * **Sin IA:** obliga a leer documentación oficial y depurar línea a línea, lo que consolida mucho los fundamentos.
  * **Con IA:** ayuda a entender conceptos complejos con ejemplos adaptados a TaskFlow, siempre que no te limites a copiar sin leer qué hace cada línea.
* **Calidad y depuración:**
  * **Sin IA:** menos riesgo de meter código que no dominas, pero más fácil pasar por alto casos borde (como `Array.isArray(data)` en `LocalStorage` o índices con filtros activos).
  * **Con IA:** detecta fallos sutiles y propone validaciones o refactorizaciones, aunque requiere revisar que las sugerencias encajen con tu HTML, IDs y requisitos reales.

## 2. Cursor vs GitHub Copilot

| Aspecto | Cursor | GitHub Copilot |
| **Tipo de herramienta** | Editor independiente (basado en VS Code) con IA integrada de forma nativa en todo el flujo. | Extensión que se añade a tu editor habitual (como VS Code) y se integra de forma nativa con GitHub. |
| **Edición multiarchivo y agentes** | Muy fluido para cambios coordinados entre varios archivos (`index.html` y `app.js`) y tareas en modo agente. | Ha ampliado mucho su chat, edición multiarchivo y flujo integrado con GitHub (*issues*, *pull requests* y repositorios). |
| **Autocompletado** | Predicción contextual muy ágil que anticipa ediciones siguientes y cambios relacionados en el proyecto. | Autocompletado rápido y familiar dentro del editor, muy cómodo para escritura continua y apoyo en el día a día. |
| **Experiencia en TaskFlow** | Ideal para refactorizar, añadir funcionalidades de golpe en HTML/JS y trabajar con contexto del proyecto. | Muy cómodo si quieres mantener tu entorno de VS Code y apoyarte en autocompletado y chat sin cambiar de editor. |

## 3. Riesgos y beneficios

* **Beneficios:**
  * Mayor rapidez al crear funciones, probar ideas y documentar código (como comentarios JSDoc o pruebas de casos).
  * Apoyo constante para detectar errores, mejorar validaciones y explorar alternativas de diseño o lógica.
  * Facilita avanzar en proyectos prácticos combinando teoría y aplicación real.
* **Riesgos:**
  * **Dependencia o "copiar y pegar" sin entender:** si aceptas cambios sin revisarlos, cuesta depurar cuando algo falla o defender el código en clase/entrevistas.
  * **Alucinaciones o desajustes de contexto:** puede inventar IDs, métodos o suposiciones sobre tu HTML que no existen en tu proyecto.
  * **Seguridad y privacidad:** no conviene pegar claves, tokens, datos sensibles ni código confidencial en herramientas externas sin revisar las políticas de privacidad y configuración del plan.

  Así que, en resumen, es una gran ayuda, pero no hay que abusar. Es de gran utilidad
  para apoyarse y consultar, encontrar errores...pero no para que haga todo el trabajo,
  sobre todo por la seguridad, y la dependencia que puede generar.