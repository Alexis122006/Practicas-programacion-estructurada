//SISTEMA DE CALIFICACION CON BONIFICACION
//Solicite al usuario su nombre, su calificación final (0-100) y si entregó todos los trabajos (si/no).

//Si la calificación es >= 90 y entregó todos los trabajos, su nota final se incrementa en 5 puntos (sin pasar de 100).
/*Si la calificación es >= 70 pero < 90, y entregó todos los trabajos, su nota se incrementa en 3 puntos.
Si la calificación es < 70, no hay bonificación.
Muestre: nombre, calificación original, bonificación aplicada y calificación final.*/

import readline from 'readline';

const system = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

system.question('Ingrese su nombre: ', (nombre) => {
    system.question('Ingrese su calificación final (0-100): ', (calificacion) => {
        system.question('¿Entregó todos los trabajos? (si/no): ', (entregados) => {
            let calificacionFinal = parseFloat(calificacion);
            let trabajosEntregados = entregados.toLowerCase();
            let bonificacion = 0;
            
            if (calificacion >= 90 && entregados === "si"){
                bonificacion = 5
            } else if (calificacion >=70 && calificacion <= 90 && entregados === "si"){
                bonificacion = 3
            }
            console.log(`Estudiante: ${nombre} \nCalificacion: ${calificacion} \nBonificacion a aplicar: ${bonificacion} \nCalificacion final: ${calificacion + bonificacion}`)
            system.close();
        })
    })
})