const { leerProductos, guardarProductos } = require('../gestorJSON');
const { codigoRepetido, precioValido } = require('./validar');

async function insertar(preguntar) {
  const productos = leerProductos();

  const codigo = (await preguntar('Código: ')).trim();
  if (codigo === '') {
    console.log('El código no puede estar vacío. Operación cancelada.');
    return;
  }
  if (codigoRepetido(productos, codigo)) {
    console.log('Error: ya existe un producto con ese código. Operación cancelada.');
    return;
  }

  const nombre = (await preguntar('Nombre: ')).trim();
  const categoria = (await preguntar('Categoría: ')).trim();
  const precioTexto = await preguntar('Precio: ');

  if (nombre === '' || categoria === '') {
    console.log('Nombre y categoría son obligatorios. Operación cancelada.');
    return;
  }
  if (!precioValido(precioTexto)) {
    console.log('El precio debe ser un número mayor o igual a 0. Operación cancelada.');
    return;
  }

  productos.push({ codigo, nombre, categoria, precio: Number(precioTexto) });
  guardarProductos(productos);
  console.log('Producto guardado correctamente.');
}

module.exports = insertar;
