let serie = 1;
let repeticion = 0;

let limite = 12;
let limiteSeries = 5;

let terminado = false;

function establecer() {

    let rep = Number(document.getElementById("limiteRep").value);
    let ser = Number(document.getElementById("limiteSeries").value);

    if (!Number.isInteger(rep) || rep <= 0 ||
        !Number.isInteger(ser) || ser <= 0) {

        alert("Ingresa valores mayores que cero");
        return;
    }

    limite = rep;
    limiteSeries = ser;

    reiniciar();

    document.getElementById("limites").textContent =
        "Máximo " + limite + " repeticiones y " +
        limiteSeries + " series";
}

function incrementar() {

    if (terminado) return;

    repeticion++;

    if (repeticion > limite) {

        repeticion = 1;
        serie++;
    }

    if (serie > limiteSeries) {

        serie = limiteSeries;
        repeticion = limite;
        terminado = true;

        document.getElementById("mensaje").textContent =
            "¡Ejercicio terminado!";
    }

    actualizar();
}

function actualizar() {

    document.getElementById("serie").textContent = serie;
    document.getElementById("repeticion").textContent = repeticion;
}

function reiniciar() {

    serie = 1;
    repeticion = 0;
    terminado = false;

    document.getElementById("mensaje").textContent = "";

    actualizar();
}
