function resolverPunto1() {
    const precioProducto = 300;
    const porcentajeIva = 21;
    const montoIva = (precioProducto * porcentajeIva) / 100;
    const precioTotal = precioProducto + montoIva;
    const divResultado = document.getElementById('resultadoPunto1');
    divResultado.innerHTML = `
        <p>El precio del producto es: $${precioProducto}</p>
        <p>El monto del IVA (21%) es: $${montoIva}</p>
        <p>El precio total a pagar es: <strong>$${precioTotal}</strong></p>
    `;
}

// Punto 2: Calcular Área y Perímetro de un Cuadrado
function resolverPunto2() {
    const ladoCuadrado = 10;
    const areaCuadrado = ladoCuadrado * ladoCuadrado;
    const perimetroCuadrado = ladoCuadrado * 4;
    const divResultado = document.getElementById('resultadoPunto2');
    divResultado.innerHTML = `
        <p>El lado del cuadrado es: ${ladoCuadrado}</p>
        <p>El área del cuadrado es: <strong>${areaCuadrado}</strong></p>
        <p>El perímetro del cuadrado es: <strong>${perimetroCuadrado}</strong></p>
    `;
}

// Punto 3: Saludo Interactivo
function resolverPunto3() {
    const nombreUsuario = prompt("Escribe tu nombre");
    const divResultado = document.getElementById('resultadoPunto3');
    if (nombreUsuario && nombreUsuario.trim() !== "") {
        divResultado.innerHTML = `<p><strong>Hola ${nombreUsuario}</strong></p>`;
    } else {
        divResultado.innerHTML = `<p>No se ha ingresado ningún nombre.</p>`;
    }
}

// Punto 4: Promedio de Tres Números
function resolverPunto4() {
    const input1 = prompt("Ingresa el primer número entero:");
    const input2 = prompt("Ingresa el segundo número entero:");
    const input3 = prompt("Ingresa el tercer número entero:");
    const num1 = parseInt(input1);
    const num2 = parseInt(input2);
    const num3 = parseInt(input3);
    const divResultado = document.getElementById('resultadoPunto4');
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        divResultado.innerHTML = `<p>Error: Debes ingresar tres números enteros válidos.</p>`;
    } else {
        const promedio = (num1 + num2 + num3) / 3;
        divResultado.innerHTML = `
            <p>Los números ingresados son: ${num1}, ${num2} y ${num3}.</p>
            <p>El promedio es: <strong>${promedio.toFixed(1)}</strong></p>
        `;
    }
}

// Punto 5: Consumo de Combustible
function resolverPunto5() {
    const inputLitros = prompt("Ingresa el número de litros de nafta consumidos:");
    const inputKms = prompt("Ingresa el número de kilómetros recorridos:");
    const litros = parseFloat(inputLitros);
    const kilometros = parseFloat(inputKms);
    const divResultado = document.getElementById('resultadoPunto5');
    if (isNaN(litros) || isNaN(kilometros)) {
        divResultado.innerHTML = `<p>Error: Debes ingresar valores numéricos válidos.</p>`;
    } else if (kilometros <= 0) {
        divResultado.innerHTML = `<p>Error: Los kilómetros recorridos deben ser un número positivo.</p>`;
    } else {
        const consumoPorKm = litros / kilometros;
        divResultado.innerHTML = `
            <p>Litros consumidos: ${litros} L</p>
            <p>Kilómetros recorridos: ${kilometros} km</p>
            <p>El consumo de combustible es: <strong>${consumoPorKm.toFixed(1)} litros </strong> por kilómetro.</p>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnPunto1').addEventListener('click', resolverPunto1);
    document.getElementById('btnPunto2').addEventListener('click', resolverPunto2);
    document.getElementById('btnPunto3').addEventListener('click', resolverPunto3);
    document.getElementById('btnPunto4').addEventListener('click', resolverPunto4);
    document.getElementById('btnPunto5').addEventListener('click', resolverPunto5);
});