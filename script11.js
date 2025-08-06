function creaDiv() {
    const nuevoDiv = document.createElement('div');
    nuevoDiv.innerHTML = 'Javascript permite crear páginas dinámicas.';
    
    nuevoDiv.style.backgroundColor = 'red';
    nuevoDiv.style.color = 'white';
    nuevoDiv.style.textAlign = 'center';
    
    nuevoDiv.style.padding = '20px';
    nuevoDiv.style.marginTop = '15px';

    const contenedor = document.getElementById('contenedor');
    contenedor.appendChild(nuevoDiv);
}