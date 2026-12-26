// Crea <id>/index.html por proyecto: da la vista previa al compartir y lleva a la página del proyecto.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const { PROYECTOS, SITIO } = new Function(readFileSync('proyectos.js', 'utf8') + ';return { PROYECTOS, SITIO }')();
for (const p of PROYECTOS) {
  mkdirSync(p.id, { recursive: true });
  writeFileSync(`${p.id}/index.html`, `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.nombre}, de Jaeden</title>
<meta name="description" content="${p.lema}: ${p.texto.split(/\.(?:\s|$)/)[0]}">
<meta property="og:title" content="${p.nombre}">
<meta property="og:description" content="${p.lema}: ${p.texto.split(/\.(?:\s|$)/)[0]}">
<meta property="og:image" content="${SITIO}/img/tarjetas/${p.id}.jpg">
<meta property="og:url" content="${SITIO}/${p.id}/">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=../#${p.id}">
</head>
<body><a href="../#${p.id}">Ver ${p.nombre}</a></body>
</html>
`);
}
