const iniciar = () => {
    // PRUEBA UNITARIA
    // console.log("Prueba unitaria: creación de 10 inputs con ciclo WHILE");
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";
    let i = 1;
    while (i <= 10) {
        contenedor.innerHTML += `
        <input id="suma${i}" placeholder="Ingrese el número ${i}">
        `;
        i++;
    }
}

const calcularSuma = () => {
    let suma = 0;
    let i = 1;

    while (i <= 10) {
        suma += Number(document.getElementById(`suma${i}`).value);
        i++;
    }
    // PRUEBA UNITARIA
    // console.log("Resultado obtenido de la suma:", suma);
    document.getElementById("resultado").innerText =
        "La suma total es: " + suma;
}