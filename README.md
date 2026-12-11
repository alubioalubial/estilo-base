# estilo-base

Fichas de diseño y estilos base para aplicaciones web, en dos capas:

1. **CSS** (`tokens.css` y `base.css`): sirve con cualquier tecnología. Las fichas se nombran por su
   papel (`--color-primary`, `--sp-4`, `--radius`…), nunca por su valor.
2. **Componentes de React** (opcional): pintan el marcado y las clases de la capa 1. No llevan textos
   propios: toda etiqueta llega como prop.

Sin dependencias en ejecución; `react` ≥ 19 solo si se usa la capa 2.

## Instalación

Por etiqueta de git (sin registro ni credenciales):

```sh
npm install git+https://github.com/alubioalubial/estilo-base.git#v0.1.0
```

```css
@import 'estilo-base/tokens.css';
@import 'estilo-base/base.css';
/* La marca de la app: */
:root {
  --color-primary: #2f6f4f;
  --font-family: system-ui, sans-serif;
}
```

Las reglas del paquete van en las capas `ui.tokens` y `ui.base`, así que los estilos propios de la
app (sin capa) siempre ganan.

## Desarrollo

```sh
npm install
npm test            # contraste, fichas y componentes
npm run build       # dist/ (se versiona: es lo que instalan las apps)
npm run example     # ejemplo con otra marca
```

La guía de uso está en [docs/guia.md](docs/guia.md). Cambios y versiones en
[CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT.
