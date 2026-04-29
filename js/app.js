

function calcularpromedio() {
    // 1. Buscamos los elementos DENTRO de la función
    const input1 = document.getElementById("notauno");
    const input2 = document.getElementById("notados");
    const input3 = document.getElementById("notatres");
    const resultado = document.getElementById("resultado");

    // 2. Sacamos el valor y lo convertimos a número
    let n1 = parseFloat(input1.value);
    let n2 = parseFloat(input2.value);
    let n3 = parseFloat(input3.value);

    // 3. Calculamos el promedio
    let promedio = (n1 + n2 + n3) / 3;

    // 4. Lo escribimos en el HTML
    resultado.innerText = promedio.toFixed(2);
}