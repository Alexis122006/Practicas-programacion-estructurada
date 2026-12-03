const fs = require('fs');
const path = require('path');

const ARCHIVO = path.join(__dirname, 'productos.json');

// Lee el archivo. Si no existe, lo crea con un arreglo vacío.
function leerProductos() {
  if (!fs.existsSync(ARCHIVO)) {
    fs.writeFileSync(ARCHIVO, '[]', 'utf8');
    return [];
  }
  try {
    const contenido = fs.readFileSync(ARCHIVO, 'utf8');
    return contenido.trim() === '' ? [] : JSON.parse(contenido);
  } catch (error) {
    console.log('El archivo productos.json está dañado o mal formado.');
    return [];
  }
}

function guardarProductos(productos) {
  fs.writeFileSync(ARCHIVO, JSON.stringify(productos, null, 2), 'utf8');
}

module.exports = { leerProductos, guardarProductos };
