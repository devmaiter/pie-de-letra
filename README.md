# Pie de Letra

Juego diario para aprender vocabulario en inglés: lees la pista, ves la primera letra y escribes la palabra.

**Jugar:** https://devmaiter.github.io/pie-de-letra/

## Qué tiene

- **Reto del día:** 20 palabras en 4 minutos. **Ronda rápida:** 90 segundos, y cada acierto suma 3. **Mis falladas:** solo lo que se te escapa.
- 222 palabras de nivel A2 y B1 en 9 temas, con traducción y pronunciación.
- Repaso espaciado: lo que fallas vuelve pronto; lo que aciertas, a los 1, 3, 7, 14 y 30 días.
- Resumen de la semana, que se puede copiar.

El avance se guarda solo en tu navegador, sin cuenta. Para pasarlo a otro equipo: **Semana → Guardar respaldo** y, allá, **Cargar respaldo**.

## Teclas

`← →` elegir · `Enter` empezar · `Tab` pista · `↓` otra letra · `Esc` saltar

## Desarrollo

Todo está en `index.html`, sin dependencias ni compilación: se abre en el navegador. Lo que se une a `main` queda publicado en GitHub Pages.

Las palabras están en `RAW`, una por línea y por tema: `palabra|otra forma;pista;traducción;nivel` (2 = A2, 3 = B1).

```bash
node --test pruebas/juego.test.mjs
```

Las pruebas revisan que ninguna palabra esté incompleta o repetida y que la pista no diga la respuesta. Corren solas en cada cambio.
