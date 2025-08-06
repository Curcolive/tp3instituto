// DEFINICIÓN DE LA CLASE FACTURA
class Factura {
    constructor(idCliente, total) {
        this.idCliente = idCliente;
        this.total = total;
        this.estado = 'pendiente';
    }

    cobrar() {
        this.estado = 'pagada';
    }

    imprimir(listaClientes) {
        const cliente = listaClientes[this.idCliente];
        return `<pre>
    Cliente: ${cliente.nombre}
    Total:   $${this.total}
    Estado:  ${this.estado}
        </pre>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {

    const resultadoDiv = document.getElementById('resultado');
    const clientes = [
        { nombre: "Juan Pérez", email: "juan@mail.com", telefono: "111" },
        { nombre: "Ana Gómez", email: "ana@mail.com", telefono: "222" },
    ];
    const facturaDeAna = new Factura(1, 5000);

    let estadoInicial = facturaDeAna.imprimir(clientes);

    facturaDeAna.cobrar();

    let estadoFinal = facturaDeAna.imprimir(clientes);

    resultadoDiv.innerHTML = `
        <h2>Factura ANTES de cobrar:</h2>
        ${estadoInicial}
        
        <h2>Factura DESPUÉS de cobrar:</h2>
        ${estadoFinal}
    `;
});