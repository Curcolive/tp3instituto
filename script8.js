class Proveedor {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }
}

class Articulo {
    constructor(nombre, precio, proveedorObjeto) {
        this.nombre = nombre;
        this.precio = precio;
        this.proveedor = proveedorObjeto;
    }

    telefono() {
        return `Proveedor: ${this.proveedor.nombre}, Teléfono: ${this.proveedor.telefono}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const resultadoDiv = document.getElementById('resultado');

    const proveedorDeHerramientas = new Proveedor(
        'Ferretería "El Tornillo Feliz"',
        'ventas@tornillofeliz.com',
        '555-8765'
    );

    const articuloDestornillador = new Articulo(
        'Destornillador de estrella',
        850,
        proveedorDeHerramientas
    );

    const infoProveedor = articuloDestornillador.telefono();

    resultadoDiv.innerHTML = `
        <pre>
-- DATOS DEL ARTÍCULO CREADO --
Nombre: ${articuloDestornillador.nombre}
Precio: $${articuloDestornillador.precio}

-- DATOS DEL PROVEEDOR (almacenado DENTRO del artículo) --
Nombre: ${articuloDestornillador.proveedor.nombre}
Email:  ${articuloDestornillador.proveedor.email}

-- RESULTADO DEL MÉTODO .telefono() --
${infoProveedor}
        </pre>
    `;
});