# Proyecto DinoGame-JAG

## Concepto del juego

El proyecto consiste en un videojuego tipo **“Dino Game”**, inspirado en el clásico juego del navegador Google Chrome.  
El jugador controla un dinosaurio que debe **saltar sobre los obstáculos** que se aproximan desde la derecha.  
El objetivo es **sobrevivir el mayor tiempo posible**, acumulando puntos mientras el juego se acelera progresivamente.

---

## 🧠 Prompt inicial con justificación

**Prompt inicial usado:**

> Quiero que generes un **videojuego web tipo “Dino Game” de Google Chrome**, completamente desarrollado con **HTML, CSS y JavaScript puro**, sin librerías externas.  
>
> ###  Requerimientos:
> - El juego debe incluir:
>   - Un personaje (dino) que pueda **saltar** al presionar la tecla **Espacio** o al hacer clic.  
>   - Obstáculos que se muevan desde la derecha hacia la izquierda (por ejemplo, cactus o rocas).  
>   - Un **contador de puntuación** que aumente con el tiempo mientras el jugador esté vivo.  
>   - Detección de **colisiones**: si el dino toca un obstáculo, el juego termina y muestra “Game Over”.  
>   - Un botón para **reiniciar** el juego sin recargar la página.  
> - El entorno debe tener un **fondo claro**, el suelo con una línea o color diferente, y animaciones suaves.  
> - El diseño debe mantenerse simple, tipo pixel-art o figuras básicas (puedes usar `div` o imágenes si prefieres).  
>
> ###  Recursos:
> - Guarda el sonido de salto y de colisión dentro de una carpeta llamada **`/recursos`**, en formato `.mp3`.  
> - El salto debe reproducir un sonido corto (`jump.mp3`), y el Game Over otro (`crash.mp3`).  
>
> ###  Estructura del proyecto:
> - `index.html` → estructura general del juego.  
> - `style.css` → estilos visuales y animaciones.  
> - `script.js` → lógica completa del juego.  
> - Carpeta `/recursos` → sonidos e imágenes si se usan.  
>
> ###  Extras:
> - Usa animaciones con CSS o `requestAnimationFrame` para el movimiento.  
> - Incluye comentarios explicativos en español dentro del código.  
> - Asegúrate de que funcione correctamente en navegadores modernos.  
>
> Finalmente, entrega todo el código listo para ejecutar en un solo proyecto.

---

##  Resultado del primer intento

La IA generó correctamente un juego funcional:  
- El personaje saltaba.  
- Había obstáculos que se movían.  
- El contador de puntuación aumentaba.  
- La detección de colisiones funcionaba.

**Problema detectado:**  
El salto del dinosaurio era **demasiado corto en altura y distancia**, haciendo imposible sobrepasar los obstáculos.  
El jugador colisionaba incluso al ejecutar el salto con el tiempo perfecto.

---

##  Iteración 2 — Ajustar la altura del salto

**Prompt usado:**

> “Aumenta la altura del salto del dinosaurio en el juego.  
> Ajusta la animación para que el personaje pueda superar los obstáculos de forma fluida, sin atravesarlos ni quedarse corto.  
> Mantén la sensación de gravedad realista, pero incrementa la velocidad o altura del salto.  
> Además, asegúrate de que el salto no pueda repetirse mientras el personaje esté en el aire.”

**Resultado:**  
- El salto aumentó su altura correctamente.  
- Sin embargo, **la distancia horizontal (ancho del salto)** seguía siendo corta.  
- El jugador saltaba más alto, pero aún caía antes de pasar completamente sobre el obstáculo.

**Conclusión:**  
Era necesario extender **la duración o el ancho del salto**, no solo la altura.

---

##  Iteración 3 — Aumentar la distancia del salto

**Prompt usado:**

> “Auméntale más distancia, ya que lo que hiciste fue que saltara más alto, pero no agregaste un poco más de distancia o ancho al salto.”

**Resultado:**  
- Ahora el dinosaurio **supera correctamente los obstáculos**.  
- La animación del salto se siente más natural y el movimiento parabólico está mejor equilibrado.  
- **El problema nuevo:** la **velocidad del juego era constante** y no aumentaba con el tiempo.  
  Esto hacía que el juego se volviera monótono y sin progresión de dificultad.

---

##  Iteración 4 — Agregar dificultad progresiva

**Prompt usado:**

> “Agrega dificultad progresiva al juego Dino.  
> Aumenta gradualmente la velocidad de los obstáculos a medida que aumenta la puntuación o el tiempo.  
> Asegúrate de que la animación siga siendo fluida y que los nuevos obstáculos se generen correctamente sin romper la detección de colisiones.  
> Mantén el salto con la misma altura y distancia actual.”

**Resultado esperado y obtenido:**  
- La **velocidad de los obstáculos aumentó gradualmente** con el puntaje.  
- El juego ahora es más desafiante y se asemeja más al comportamiento del Dino original.  
- Las colisiones se mantuvieron precisas y la animación no se vio afectada.  
- La jugabilidad se volvió más dinámica y adictiva.

---

##  Resumen técnico de mejoras aplicadas

| Versión | Cambios principales | Resultado |
|----------|---------------------|------------|
| **v1.0** | Juego base generado con IA | Funcional, pero salto insuficiente |
| **v1.1** | Mayor altura del salto | Salta más alto, pero cae demasiado rápido |
| **v1.2** | Aumento de distancia del salto | Movimiento más fluido y realista |
| **v1.3** | Incremento de velocidad progresiva | Dificultad escalable y experiencia mejorada |

---

##  Conclusiones sobre el flujo de trabajo

El flujo iterativo de prompting permitió ir **ajustando la física del salto y la jugabilidad de forma progresiva**, guiando al modelo hacia un resultado más realista y divertido.  

Las mejoras no se basaron solo en estética, sino en mecánicas clave:  
- balance entre **altura, distancia y velocidad**,  
- **limitación del salto doble**,  
- y **dificultad dinámica** basada en puntuación.

El uso de prompts cortos y específicos (como *“auméntale más distancia”*) fue más eficaz que un único prompt extenso, demostrando la utilidad del **prompt chaining** (encadenar instrucciones sucesivas).

---

## ✅ Resultado final del juego

- El Objeto salta con altura y distancia suficientes.  
- Los obstáculos se mueven y aumentan su velocidad con el tiempo.  
- La detección de colisiones funciona correctamente.  
- Se reproducen sonidos desde `/recursos` (`jump.mp3` y `crash.mp3`).  
- La puntuación sube progresivamente.  
- El juego es totalmente funcional y ejecutable en navegador.

**Extras implementados:**
- Botón de “Reiniciar” sin recargar la página.  
- Fondo claro con línea de suelo azul.  
- Física sencilla, estable y comentada en español.

---
