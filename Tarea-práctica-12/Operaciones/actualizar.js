const { leerProductos, guardarProductos } = require('../gestorJSON');
const { codigoRepetido, precioValido } = require('./validar');

async function actualizar(preguntar) {
  const productos = leerProductos();

  if (productos.length === 0) {
    console.log('No hay productos para actualizar.');
    return;
  }

  const buscado = (await preguntar('Código del producto a actualizar: ')).trim().toLowerCase();
  const indice = productos.findIndex(p => p.codigo.toLowerCase() === buscado);

  if (indice === -1) {
    console.log('No se encontró ningún producto con ese código.');
    return;
  }

  const actual = productos[indice];
  console.log('Deje el campo vacío y presione Enter para conservar el valor actual.');

  const nuevoCodigo = (await preguntar(`Código (${actual.codigo}): `)).trim() || actual.codigo;
  if (codigoRepetido(productos, nuevoCodigo, indice)) {
    console.log('Error: ese código ya pertenece a otro producto. Operación cancelada.');
    return;
  }

  const nombre = (await preguntar(`Nombre (${actual.nombre}): `)).trim() || actual.nombre;
  const categoria = (await preguntar(`Categoría (${actual.categoria}): `)).trim() || actual.categoria;
  const precioTexto = (await preguntar(`Precio (${actual.precio}): `)).trim();

  let precio = actual.precio;
  if (precioTexto !== '') {
    if (!precioValido(precioTexto)) {
      console.log('El precio debe ser un número mayor o igual a 0. Operación cancelada.');
      return;
    }
    precio = Number(precioTexto);
  }

  productos[indice] = { codigo: nuevoCodigo, nombre, categoria, precio };
  guardarProductos(productos);
  console.log('Producto actualizado correctamente.');
}

module.exports = actualizar;
