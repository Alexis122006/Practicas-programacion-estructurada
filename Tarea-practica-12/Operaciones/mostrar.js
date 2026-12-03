const { leerProductos } = require('../gestorJSON');

function mostrar() {
  const productos = leerProductos();

  if (productos.length === 0) {
    console.log('No hay productos registrados.');
    return;
  }

  console.log('\n--- LISTA DE PRODUCTOS ---');
  productos.forEach((p, i) => {
    console.log(`${i + 1}. [${p.codigo}] ${p.nombre} | ${p.categoria} | $${p.precio}`);
  });
}

module.exports = mostrar;
