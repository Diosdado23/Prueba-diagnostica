/* 
  Ejercicio 3: Conjetura de Collatz
  Regla: q >= 100p para aplicar la demostración.
  Si n es par -> n = n / 2
  Si n es impar -> n = 3n + 1
*/

function calcularCollatz(p, q) {
    // Validación de la regla académica establecida en la prueba
    if (q < 100 * p) {
        console.log("Error: No se cumple la regla q >= 100p (" + q + " no es mayor o igual a " + (100 * p) + ")");
        return;
    }

    console.log("Iniciando demostración desde n=" + p + " hasta n=" + q + "...");
    console.log("---------------------------------------------------------");

    // Recorremos el intervalo [p, q]
    for (let n = p; n <= q; n++) {
        let numeroActual = n;
        let secuencia = [numeroActual]; // Guardamos la serie para mostrarla al final

        // La conjetura dice que siempre llegaremos a 1
        while (numeroActual > 1) {
            if (numeroActual % 2 === 0) {
                // Es par
                numeroActual = numeroActual / 2;
            } else {
                // Es impar
                numeroActual = (3 * numeroActual) + 1;
            }
            secuencia.push(numeroActual);
        }

        // Imprimimos el camino recorrido para este número
        console.log("n = " + n + ": " + secuencia.join(" -> "));
    }

    console.log("---------------------------------------------------------");
    console.log("Demostrado para el intervalo [" + p + ", " + q + "].");
}

// --- Pruebas del script ---

// Ejemplo pequeño del enunciado (6 a 8)
// Nota: Este ejemplo no cumple q >= 100p, pero lo usamos para validar la lógica.
console.log("Prueba con ejemplo del PDF:");
// Para probar la lógica sin la restricción de 100p, comentar el 'if' de arriba.
calcularCollatz(6, 8);

console.log("\nPrueba que cumple la regla (p=1, q=100):");
calcularCollatz(1, 100);