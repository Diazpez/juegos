# Juegos de Aviacionline

Colección de juegos publicada en **juegos.aviacionline.com** con Cloudflare Pages (un solo proyecto para todos los juegos).

## Estructura
```
public/
  index.html               portada con la lista de juegos
  shared/                  recursos comunes (fuente arcade y su licencia)
  vuelta-por-america/      Vuelta por América (Phaser 4)
  _headers                 caché larga para música, Phaser y recursos comunes
functions/
  api/titulares.js         titulares de aviacionline.com para los juegos (/api/titulares?lang=es|en)
wrangler.toml
```

## Publicar
1. Subir este repositorio a GitHub como `Diazpez/juegos`.
2. En Cloudflare: Workers & Pages → Create → Pages → Connect to Git → `Diazpez/juegos`.
   - Framework preset: None · Build command: (vacío) · Build output directory: `public`
3. Custom domains → `juegos.aviacionline.com`.
4. Cada push a `main` publica todo.

Alternativa sin GitHub: `npx wrangler pages deploy` desde esta carpeta.

## Antes de publicar
- GA4: completar `<meta name="vpa-ga4" content="">` con el ID de medición del sitio (G-...) en `public/index.html` y en el `index.html` de cada juego.
- Probar `https://juegos.aviacionline.com/api/titulares`: debe devolver una lista de notas.

## Sumar un juego nuevo
1. Crear `public/<nombre-del-juego>/` con su `index.html` y archivos (rutas relativas).
2. Agregar su tarjeta en `public/index.html`.
3. Usar un prefijo propio en `localStorage` (Vuelta por América usa `aviacionline_vpa_…`): todos los juegos comparten el mismo dominio.
4. Para titulares, pedir `/api/titulares?lang=es`.
