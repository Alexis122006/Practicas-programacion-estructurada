const { leerProductos, guardarProductos } = require('../gestorJSON');

async function eliminar(preguntar) {
  const productos = leerProductos();

  if (productos.length === 0) {
    console.log('No hay productos para eliminar.');
    return;
  }

  const buscado = (await preguntar('Código del producto a eliminar: ')).trim().toLowerCase();
  const indice = productos.findIndex(p => p.codigo.toLowerCase() === buscado);

  if (indice === -1) {
    console.log('No se encontró ningún producto con ese código.');
    return;
  }

  const confirmar = (await preguntar(`¿Eliminar "${productos[indice].nombre}"? (s/n): `)).trim().toLowerCase();
  if (confirmar !== 's') {
    console.log('Eliminación cancelada.');
    return;
  }

  productos.splice(indice, 1);
  guardarProductos(productos);
  console.log('Producto eliminado correctamente.');
}

module.exports = eliminar;
