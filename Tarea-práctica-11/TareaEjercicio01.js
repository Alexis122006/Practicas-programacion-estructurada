// Tarea 1: Acumulación con reduce
// Cree un arreglo con las notas de un estudiante (por ejemplo: 8, 7, 9, 6, 10). 
// Utilice el método reduce para calcular el promedio de las notas. 
// Muestre el resultado en consola con 2 decimales.

// Inicializamos el arreglo con las 5 calificaciones obtenidas por el alumno
const calificacionesAlumno = [9, 8, 7, 10, 9];

// Definimos una función de orden superior que recibe un callback y retorna una nueva función
const construirCalculadorMedia = (funcionSuma) => {
    
    // Función interna que recibirá el listado de calificaciones para procesarlo
    return (listaCalificaciones) => {
        
        // Aplicamos reduce iniciando el acumulador en 0 para obtener la suma de todas las notas
        const totalPuntos = listaCalificaciones.reduce(funcionSuma, 0);
        
        // Dividimos el total acumulado entre la cantidad de elementos para hallar la media
        const notaMedia = totalPuntos / listaCalificaciones.length;
        
        return notaMedia;
    };
};

// Callback encargado exclusivamente de ir sumando cada nota al acumulador
const acumularCalificaciones = (totalParcial, calificacionActual) => totalParcial + calificacionActual;

// Generamos nuestra función calculadora pasándole el callback de suma
const obtenerMediaAlumno = construirCalculadorMedia(acumularCalificaciones);

// Ejecutamos la función con el arreglo de calificaciones del estudiante
const resultadoPromedio = obtenerMediaAlumno(calificacionesAlumno);

// Mostramos el resultado final formateado a dos decimales
console.log("=== Promedio del Estudiante ===");
console.log("La calificación promedio obtenida es: " + resultadoPromedio.toFixed(2));