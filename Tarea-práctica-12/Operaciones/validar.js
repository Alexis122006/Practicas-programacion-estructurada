// Revisa si un código ya está en uso, sin importar mayúsculas o minúsculas.
// indiceIgnorado sirve al actualizar, para no compararse contra sí mismo.
function codigoRepetido(productos, codigo, indiceIgnorado = -1) {
  const buscado = codigo.trim().toLowerCase();
  return productos.some(
    (p, i) => i !== indiceIgnorado && p.codigo.toLowerCase() === buscado
  );
}

function precioValido(texto) {
  const n = Number(texto);
  return texto.trim() !== '' && !isNaN(n) && n >= 0;
}

module.exports = { codigoRepetido, precioValido };
