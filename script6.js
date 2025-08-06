class Ficha {
    constructor(nombre) {
        this.nombre = nombre;
        this.sesiones = [];
        this.numsesiones = 0;
    }

    anotar(kilometros) {
        this.sesiones.push(kilometros);
        this.numsesiones++;
    }

    media() {
        if (this.numsesiones === 0) {
            return 0;
        }
        const totalKms = this.sesiones.reduce((total, km) => total + km, 0);
        return totalKms / this.numsesiones;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const resultadoDiv = document.getElementById('resultado');
    let outputHTML = "";

    const fichaDeportista = new Ficha('Elena');
    outputHTML += `<p>Ficha creada para <strong>${fichaDeportista.nombre}</strong>.</p>`;

    fichaDeportista.anotar(10);
    outputHTML += `<p>Anotando sesión de 10 km...</p>`;

    fichaDeportista.anotar(5.5);
    outputHTML += `<p>Anotando sesión de 5.5 km...</p>`;

    fichaDeportista.anotar(12);
    outputHTML += `<p>Anotando sesión de 12 km...</p>`;
    
    outputHTML += `<p>Sesiones registradas: ${fichaDeportista.sesiones.join(', ')}</p>`;
    outputHTML += `<p>Total de sesiones: ${fichaDeportista.numsesiones}</p>`;

    const mediaCalculada = fichaDeportista.media();
    outputHTML += `<p>La media de kilómetros por sesión es: <strong>${mediaCalculada.toFixed(2)} km</strong>.</p>`;

    resultadoDiv.innerHTML = outputHTML;
});