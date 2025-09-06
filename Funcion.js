function init() {
    // Variables
    var resultado = document.getElementById("resultado");
    var reset = document.getElementById('reset');
    var suma = document.getElementById('suma');
    var resta = document.getElementById('resta');
    var multiplicacion = document.getElementById('multiplicacion');
    var division = document.getElementById('division');
    var igual = document.getElementById('igual');
    var uno = document.getElementById('uno');
    var dos = document.getElementById('dos');
    var tres = document.getElementById('tres');
    var cuatro = document.getElementById('cuatro');
    var cinco = document.getElementById('cinco');
    var seis = document.getElementById('seis');
    var siete = document.getElementById('siete');
    var ocho = document.getElementById('ocho');
    var nueve = document.getElementById('nueve');
    var cero = document.getElementById('cero');

    var valor1 = "";
    var valor2 = "";
    var operacion = "";

    // Eventos para los números
    uno.onclick = function() {
        resultado.value = resultado.value + "1";
    }

    dos.onclick = function() {
        resultado.value = resultado.value + "2";
    }

    tres.onclick = function() {
        resultado.value = resultado.value + "3";
    }

    cuatro.onclick = function() {
        resultado.value = resultado.value + "4";
    }

    cinco.onclick = function() {
        resultado.value = resultado.value + "5";
    }

    seis.onclick = function() {
        resultado.value = resultado.value + "6";
    }

    siete.onclick = function() {
        resultado.value = resultado.value + "7";
    }

    ocho.onclick = function() {
        resultado.value = resultado.value + "8";
    }

    nueve.onclick = function() {
        resultado.value = resultado.value + "9";
    }

    cero.onclick = function() {
        resultado.value = resultado.value + "0";
    }

    // Operaciones
    suma.onclick = function() {
        valor1 = resultado.value;
        operacion = "+";
        resultado.value = "";
    }

    resta.onclick = function() {
        valor1 = resultado.value;
        operacion = "-";
        resultado.value = "";
    }

    multiplicacion.onclick = function() {
        valor1 = resultado.value;
        operacion = "*";
        resultado.value = "";
    }

    division.onclick = function() {
        valor1 = resultado.value;
        operacion = "/";
        resultado.value = "";
    }

    // Igual: calcula el resultado
    igual.onclick = function() {
        valor2 = resultado.value;
        if (operacion === "+") {
            resultado.value = parseFloat(valor1) + parseFloat(valor2);
        } else if (operacion === "-") {
            resultado.value = parseFloat(valor1) - parseFloat(valor2);
        } else if (operacion === "*") {
            resultado.value = parseFloat(valor1) * parseFloat(valor2);
        } else if (operacion === "/") {
            resultado.value = parseFloat(valor1) / parseFloat(valor2);
        }
    }

    // Resetear
    reset.onclick = function() {
        valor1 = "";
        valor2 = "";
        operacion = "";
        resultado.value = "";
    }
}

// Inicializa la calculadora
init();