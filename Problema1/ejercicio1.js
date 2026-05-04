const OP = ["+", "-", "*", "/"];

function Ejercicio1(s) {
    let parIzqCounter = 0;
    let parDerCounter = 0;
    let buffer = ""; // Acumulador para números u operandos

    // Función interna para clasificar y limpiar el buffer
    function clasificarBuffer() {
        if (buffer === "") return;

        // Regla NUMERO: Solo dígitos y opcionalmente un punto
        if (/^\d+(\.\d+)?$/.test(buffer)) {
            console.log("NUMERO " + buffer);
        }
        // Regla OPERANDO: No inicia con número, sin espacios (letras/números)
        else if (/^[a-zA-Z][a-zA-Z0-9]*$/.test(buffer)) {
            console.log("OPERANDO " + buffer);
        }
        // Si no cumple ninguna, es un error de formato
        else {
            console.log("ERROR " + buffer);
        }
        buffer = ""; // Limpiar tras procesar
    }

    for (let c of s) {
        // Si es un espacio, procesamos lo que llevamos en el buffer
        if (c === " ") {
            clasificarBuffer();
            continue;
        }

        // Si es operador o paréntesis, primero procesamos el buffer y luego el carácter
        if (OP.includes(c) || c === "(" || c === ")") {
            clasificarBuffer();

            if (OP.includes(c)) {
                console.log("OPERADOR " + c);
            } else if (c === "(") {
                parIzqCounter++;
                console.log("PAREN_IZQ " + c);
            } else if (c === ")") {
                parDerCounter++;
                console.log("PAREN_DER " + c);
            }
            continue;
        }

        // Si es parte de un número, letra o punto, lo acumulamos
        buffer += c;
    }

    // Procesar el último contenido del buffer si quedó algo
    clasificarBuffer();

    // Resultado final de balanceo
    console.log(evaluateParentesis(parIzqCounter, parDerCounter));
}

function evaluateParentesis(x, y) {
    return (x === y) ? "PARÉNTESIS BALANCEADOS" : "PARÉNTESIS NO BALANCEADOS";
}

// Pruebas
console.log("--- Prueba 1 ---");
Ejercicio1("12+ 3 * (4)");

console.log("\n--- Prueba 2 (con Operandos) ---");
Ejercicio1("VALOR + 10.5 / (A)");