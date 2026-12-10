function registrarPedido() {

    try {
        let cliente = document.getElementById("cliente").value;
        let producto = document.getElementById("producto").value;
        let cantidad = Number(document.getElementById("cantidad").value);
        let precio = Number(document.getElementById("precio").value);

         if (cliente === "" || producto === "" ||
            document.getElementById("cantidad").value === "" ||
            document.getElementById("precio").value === "") {

            throw new Error("Todos los campos son obligatorios.");

        } else if (cantidad <= 0 || precio <= 0 ||
                !Number.isFinite(cantidad) ||
                !Number.isFinite(precio)) {

            throw new Error("La cantidad y el precio deben ser mayores que cero.");

        } else {

            const subtotal = cantidad * precio;
            const igv = subtotal * 0.18;
            const total = subtotal + igv;

                let descuento = 0;
                if (total > 200) {
                    descuento = total * 0.10;
                } else {
                    descuento = 0;
                }
                const totalFinal = total - descuento;
                const pedido = {
                    cliente: cliente,
                    producto: producto,
                    cantidad: cantidad,
                    precioUnitario: precio,
                    subtotal: subtotal.toFixed(2),
                    igv: igv.toFixed(2),
                    total: total.toFixed(2),
                    descuento: descuento.toFixed(2),
                    totalFinal: totalFinal.toFixed(2)
                };
                document.getElementById("resultado").innerHTML = `
                    <h3>Pedido Registrado</h3>
                    <p><strong>Cliente:</strong> ${pedido.cliente}</p>
                    <p><strong>Producto:</strong> ${pedido.producto}</p>
                    <p><strong>Cantidad:</strong> ${pedido.cantidad}</p>
                    <hr>
                    <p>Subtotal: S/ ${pedido.subtotal}</p>
                    <p>IGV (18%): S/ ${pedido.igv}</p>
                    <p>Total: S/ ${pedido.total}</p>
                    <p>Descuento (10%): S/ ${pedido.descuento}</p>
                    <h3>Total a pagar: S/ ${pedido.totalFinal}</h3>
                `;
                console.log("PEDIDO REGISTRADO:");
                console.log(JSON.stringify(pedido, null, 4));
            }
        } catch (error) {
            document.getElementById("resultado").innerHTML =
                `<p style="color:red;">Error: ${error.message}</p>`;
            console.error("Error al registrar pedido:", error.message);
        }
    }
    document.getElementById("formulario").addEventListener("submit", function(event) {
        event.preventDefault();
        registrarPedido();
    });