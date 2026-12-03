// Sistema de Inventario

// 1. Arreglo de objetos con los productos de la tienda
const inventario = [
  { nombre: "Laptop", precio: 800, stock: 5 },
  { nombre: "Mouse", precio: 25, stock: 20 },
  { nombre: "Teclado", precio: 45, stock: 10 }
];

// 2. Vende un producto si hay stock suficiente
function venderProducto(inventario, nombre, cantidad) {
  let resultado = "Producto no encontrado";

  inventario.forEach(producto => {
    if (producto.nombre === nombre) {
      if (producto.stock >= cantidad) {
        producto.stock = producto.stock - cantidad;
        resultado = "Venta exitosa";
      } else {
        resultado = "Stock insuficiente";
      }
    }
  });
  return resultado;
}

// 3. Sube el precio de todos los productos un 10% (inflación)
function aplicarInflacion(inventario) {
  inventario.forEach(producto => {
    producto.precio = producto.precio + producto.precio * 0.1;
  });
}

// Pruebas
console.log(venderProducto(inventario, "Laptop", 2));   // Venta exitosa
console.log(venderProducto(inventario, "Mouse", 25));   // Stock insuficiente
console.log(venderProducto(inventario, "Teclado", 4));  // Venta exitosa

aplicarInflacion(inventario);

// 4. Inventario actualizado
console.log("\nInventario actualizado:");
console.log(inventario);