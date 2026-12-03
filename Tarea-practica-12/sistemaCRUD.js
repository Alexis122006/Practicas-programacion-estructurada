const readline = require('readline');
const insertar = require('./Operaciones/insertar');
const mostrar = require('./Operaciones/mostrar');
const actualizar = require('./Operaciones/actualizar');
const eliminar = require('./Operaciones/eliminar');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function preguntar(texto) {
  return new Promise(resolve => rl.question(texto, resolve));
}

async function main() {
  let salir = false;

  while (!salir) {
    console.log('\n===== CRUD DE PRODUCTOS =====');
    console.log('1. Insertar');
    console.log('2. Mostrar');
    console.log('3. Actualizar');
    console.log('4. Eliminar');
    console.log('5. Salir');

    const opcion = (await preguntar('Elija una opción: ')).trim();

    switch (opcion) {
      case '1':
        await insertar(preguntar);
        break;
      case '2':
        mostrar();
        break;
      case '3':
        await actualizar(preguntar);
        break;
      case '4':
        await eliminar(preguntar);
        break;
      case '5':
        console.log('Hasta luego.');
        salir = true;
        break;
      default:
        console.log('Opción no válida. Elija un número del 1 al 5.');
    }
  }

  rl.close();
}

main();
