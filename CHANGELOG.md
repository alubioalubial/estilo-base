# Cambios

Versionado semántico: renombrar o quitar una ficha, una clase o una prop es una versión mayor;
añadir es menor; corregir sin cambiar la API es un parche.

## 0.1.2

- `dist/` se carga en Node sin empaquetador (pruebas, SSR): las importaciones relativas llevan la
  extensión `.js` y el build usa `NodeNext`; test que lo comprueba.
- `.sheet__actions-end` salta de línea si «Cancelar» y el principal no caben junto a las acciones
  secundarias, y la casilla dentro de `.filter-bar` no lleva el margen inferior de las etiquetas.

## 0.1.1

- Estilos base corregidos para que una app que los adopta no cambie de aspecto: títulos sin altura
  de línea propia y `h2` en negrita con margen de `--sp-4`, `h3` solo en negrita, fichas y avisos
  sin sombra, barra de acciones de la ficha sin saltar de línea, etiqueta sin altura de línea
  propia, `.btn` en `inline-block` (y `.btn--icon` centrado), casilla sin margen ni peso propio y
  `.notice` en una línea sin margen.

## 0.1.0

- Primera versión: fichas (`tokens.css`), estilos base (`base.css`), componentes de React
  opcionales y `contrastRatio`/`assertContrast`.
