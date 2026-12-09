const API_URL = "http://localhost:3000/api";

const PRODUCTOS_MENU = [
    {
        id: 1,
        nombre: "Sándwich",
        categoria: "Comida",
        precio: 20.00,
        imagen: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
        desc: "Sándwich recién preparado con pan suave, jamón o pavo, queso y verduras."
    },
    {
        id: 2,
        nombre: "Agua Fresca",
        categoria: "Bebidas",
        precio: 15.00,
        imagen: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        desc: "Elige tu sabor del día bien frío.",
        opciones: ["Horchata", "Jamaica", "Limón", "Avena", "Manzana"]
    },
    {
        id: 3,
        nombre: "Hot Cakes",
        categoria: "Desayunos",
        precio: 25.00,
        imagen: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
        desc: "Orden esponjosa con mantequilla, miel y fruta de temporada."
    },
    {
        id: 4,
        nombre: "Papas",
        categoria: "Snacks",
        precio: 18.00,
        imagen: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
        desc: "Papas crujientes doradas al momento con sal o aderezo."
    },
    {
        id: 5,
        nombre: "Café",
        categoria: "Bebidas",
        precio: 22.00,
        imagen: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
        desc: "Café caliente recién hecho; selecciona tu estilo.",
        opciones: ["Café Americano", "Cappuchino", "Mocca", "Latté", "Espresso", "Frappé"]
    },
    {
        id: 6,
        nombre: "Chilaquiles con Pollo",
        categoria: "Desayunos",
        precio: 45.00,
        imagen: "https://consalyazucar.com/cdn/recipes/chilaquile.jpg",
        desc: "Totopos crujientes en salsa verde o roja con crema, queso y pollo.",
        opciones: ["Salsa Verde", "Salsa Roja"]
    },
    {
        id: 7,
        nombre: "Torta de Milanesa",
        categoria: "Comida",
        precio: 42.00,
        imagen: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=600&q=80",
        desc: "Telera artesanal con milanesa, frijoles, aguacate y jitomate."
    },
    {
        id: 8,
        nombre: "Gelatina",
        categoria: "Postres",
        precio: 14.00,
        imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80",
        desc: "Postre frío ligero y dulce para acompañar tu comida.",
        opciones: ["Fresa", "Mosaico", "vainilla", "Chocolate", "Rompope"]
    },
    {
        id: 9,
        nombre: "Quesadillas",
        categoria: "Comida",
        precio: 28.00,
        imagen: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=600&q=80",
        desc: "Tortilla recién hecha con queso fundido y guiso a elegir.",
        opciones: ["Queso", "Champiñones", "Tingas de Pollo", "Asada", "Pastor"]
    },
    {
        id: 10,
        nombre: "Enchiladas",
        categoria: "Comida",
        precio: 44.00,
        imagen: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=600&q=80",
        desc: "Bañadas en salsa con queso, crema y cebolla.",
        opciones: ["Enchiladas Verdes", "Enchiladas Rojas", "Enchiladas de molé"]
    },
    {
        id: 11,
        nombre: "Licuado de Fruta",
        categoria: "Bebidas",
        precio: 24.00,
        imagen: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80",
        desc: "Preparado con leche fría y fruta natural.",
        opciones: ["Plátano", "Fresa", "Chocolate", "Arandanos", "Vainilla", "Macha", "plato y fresa", "Frutos rojos"]
    },
    {
        id: 12,
        nombre: "Nachos con Queso",
        categoria: "Snacks",
        precio: 26.00,
        imagen: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=600&q=80",
        desc: "Totopos con queso nacho caliente y jalapeños opcionales."
    }
];

const VENTAS_INICIALES = [
    { folio: "CAF-1001", cliente: "Carlos Mendoza", detalle: "Sándwich, Café (Capuchino)", metodo: "Tarjeta Débito / Crédito", total: 42.00, estado: "Entregado" },
    { folio: "CAF-1002", cliente: "María Fernanda Ruiz", detalle: "Hot Cakes, Agua Fresca (Jamaica)", metodo: "Transferencia Bancaria", total: 40.00, estado: "Entregado" },
    { folio: "CAF-1003", cliente: "Luis Ángel Torres", detalle: "Papas, Agua Fresca (Horchata)", metodo: "Efectivo en Caja", total: 33.00, estado: "En preparación" }
];

let catalogoActivo = [...PRODUCTOS_MENU];

document.addEventListener("DOMContentLoaded", () => {
    inicializarChatbot();
    inicializarProductos();
    inicializarPagos();
    inicializarVentas();
    inicializarEnvios();
    inicializarRecibido();
});

/* --- 1. ASISTENTE FLOTANTE --- */
function inicializarChatbot() {
    const chatToggle = document.getElementById("chat-toggle");
    const chatWidget = document.getElementById("chat-widget");
    const chatClose = document.getElementById("chat-close");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");

    if (!chatToggle || !chatWidget) return;

    chatToggle.addEventListener("click", () => {
        chatWidget.classList.toggle("hidden");
        if (!chatWidget.classList.contains("hidden")) chatInput.focus();
    });

    chatClose.addEventListener("click", () => {
        chatWidget.classList.add("hidden");
    });

    const obtenerRespuesta = (texto) => {
        const msg = texto.toLowerCase();
        if (msg.includes("menu") || msg.includes("menú") || msg.includes("producto")) {
            return { categoria: "menu", texto: "Consulta todos nuestros alimentos, bebidas y sabores en la pestaña 'Productos'." };
        }
        if (msg.includes("pago") || msg.includes("pagar") || msg.includes("tarjeta") || msg.includes("efectivo")) {
            return { categoria: "pagos", texto: "Aceptamos efectivo, transferencia y tarjeta en la sección 'Métodos de pago'." };
        }
        if (msg.includes("envio") || msg.includes("envío") || msg.includes("entrega")) {
            return { categoria: "envios", texto: "Puedes programar entrega en salón o barra desde la pestaña 'Envíos'." };
        }
        if (msg.includes("ticket") || msg.includes("recibo") || msg.includes("folio")) {
            return { categoria: "ticket", texto: "Tu comprobante se genera al confirmar tu pago y puedes verlo en 'Recibido'." };
        }
        return { categoria: "general", texto: "Escribe una palabra clave: menú, pagos, envíos o ticket." };
    };

    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const texto = chatInput.value.trim();
        if (!texto) return;

        const userDiv = document.createElement("div");
        userDiv.className = "msg user";
        userDiv.textContent = texto;
        chatMessages.appendChild(userDiv);
        chatInput.value = "";

        const respuesta = obtenerRespuesta(texto);

        fetch(`${API_URL}/mensajes_chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                mensaje_usuario: texto,
                respuesta_bot: respuesta.texto,
                categoria_consulta: respuesta.categoria
            })
        }).catch(() => {});

        setTimeout(() => {
            const botDiv = document.createElement("div");
            botDiv.className = "msg bot";
            botDiv.textContent = respuesta.texto;
            chatMessages.appendChild(botDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 300);
    });
}

/* --- 2. PRODUCTOS CON OPCIONES Y CARRITO --- */
function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("cafeteria_carrito")) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("cafeteria_carrito", JSON.stringify(carrito));
}

async function inicializarProductos() {
    const contenedor = document.getElementById("catalogo-productos");
    if (!contenedor) return;

    try {
        const res = await fetch(`${API_URL}/productos`);
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                catalogoActivo = data.map(p => ({ ...p, id: p.id_producto || p.id || p._id }));
            }
        }
    } catch (err) {
        // Usa PRODUCTOS_MENU si aún no arrancas el servidor
    }

    contenedor.innerHTML = catalogoActivo.map(prod => {
        const selectorHtml = Array.isArray(prod.opciones) && prod.opciones.length > 0
            ? `
                <div class="form-group" style="margin-bottom: 10px;">
                    <select id="opcion-prod-${prod.id}" aria-label="Elegir opción de ${prod.nombre}">
                        ${prod.opciones.map(op => `<option value="${op}">${op}</option>`).join("")}
                    </select>
                </div>
            `
            : "";

        return `
            <article class="card product-card">
                <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img" loading="lazy">
                <div class="product-body">
                    <div>
                        <span class="product-tag">${prod.categoria}</span>
                        <h3>${prod.nombre}</h3>
                        <p>${prod.desc}</p>
                    </div>
                    <div>
                        <div class="product-price">$${Number(prod.precio).toFixed(2)}</div>
                        ${selectorHtml}
                        <button type="button" class="btn-primary" style="width: 100%;" onclick="agregarAlCarrito('${prod.id}')">
                            Agregar +
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    renderizarCarrito();

    const btnVaciar = document.getElementById("btn-vaciar-carrito");
    if (btnVaciar) {
        btnVaciar.addEventListener("click", () => {
            guardarCarrito([]);
            renderizarCarrito();
        });
    }
}

window.agregarAlCarrito = function(id) {
    const producto = catalogoActivo.find(p => String(p.id) === String(id));
    if (!producto) return;

    const selectEl = document.getElementById(`opcion-prod-${id}`);
    const opcionElegida = selectEl ? selectEl.value : null;
    const nombreMostrar = opcionElegida ? `${producto.nombre} (${opcionElegida})` : producto.nombre;
    const claveUnica = opcionElegida ? `${producto.id}-${opcionElegida}` : `${producto.id}`;

    const carrito = obtenerCarrito();
    carrito.push({
        id: producto.id,
        clave: claveUnica,
        nombre: nombreMostrar,
        opcion: opcionElegida,
        precio: Number(producto.precio)
    });

    guardarCarrito(carrito);
    renderizarCarrito();
};

function renderizarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalEl = document.getElementById("total-carrito");
    if (!lista || !totalEl) return;

    const carrito = obtenerCarrito();
    if (carrito.length === 0) {
        lista.innerHTML = `<p style="color: var(--text-muted);">Tu carrito está vacío.</p>`;
        totalEl.textContent = "$0.00";
        return;
    }

    let total = 0;
    lista.innerHTML = carrito.map(item => {
        total += Number(item.precio) || 0;
        return `<div class="ticket-row"><span>${item.nombre}</span><span>$${Number(item.precio).toFixed(2)}</span></div>`;
    }).join("");

    totalEl.textContent = `$${total.toFixed(2)}`;
}

/* --- 3. MÉTODOS DE PAGO --- */
function obtenerVentasLocal() {
    const raw = localStorage.getItem("cafeteria_ventas");
    if (raw === null) {
        localStorage.setItem("cafeteria_ventas", JSON.stringify(VENTAS_INICIALES));
        return [...VENTAS_INICIALES];
    }
    return JSON.parse(raw);
}

function guardarVentasLocal(ventas) {
    localStorage.setItem("cafeteria_ventas", JSON.stringify(ventas));
}

function inicializarPagos() {
    const formPago = document.getElementById("form-pago");
    if (!formPago) return;

    const carrito = obtenerCarrito();
    const total = carrito.reduce((acc, item) => acc + (Number(item.precio) || 0), 0);
    document.getElementById("pago-monto-total").textContent = `$${total.toFixed(2)}`;
    document.getElementById("pago-resumen-items").textContent = carrito.length > 0
        ? `${carrito.length} producto(s): ${carrito.map(i => i.nombre).join(", ")}`
        : "No hay productos en tu carrito (puedes agregar desde Productos).";

    const selectMetodo = document.getElementById("pago-metodo");
    const infoDetalle = document.getElementById("info-metodo-detalle");

    selectMetodo.addEventListener("change", () => {
        const val = selectMetodo.value;
        if (val === "Transferencia Bancaria") {
            infoDetalle.innerHTML = "<strong>CLABE:</strong> 0121 8001 5489 2301 45<br><strong>Beneficiario:</strong> Cafetería Escolar Oficial";
        } else if (val === "Tarjeta Débito / Crédito") {
            infoDetalle.textContent = "Pago procesado de forma segura mediante terminal digital escolar.";
        } else {
            infoDetalle.textContent = "Presenta tu folio en caja al momento de recoger tus alimentos.";
        }
    });

    formPago.addEventListener("submit", async (e) => {
        e.preventDefault();
        const cliente = document.getElementById("pago-cliente").value.trim();
        const metodo = selectMetodo.value;
        const folio = "CAF-" + Math.floor(1004 + Math.random() * 8995);
        const detalle = carrito.length > 0 ? carrito.map(i => i.nombre).join(", ") : "Combo del Día";
        const montoFinal = total > 0 ? total : 45.00;

        const nuevoPedido = {
            folio,
            cliente,
            detalle,
            items: carrito,
            metodo,
            total: montoFinal,
            estado: "Pagado - Pendiente de entrega",
            fecha: new Date().toLocaleString("es-MX")
        };

        try {
            const res = await fetch(`${API_URL}/ventas`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(nuevoPedido)
            });
            if (res.ok) {
                const guardado = await res.json();
                guardado.fecha = new Date().toLocaleString("es-MX");
                localStorage.setItem("cafeteria_ultimo_ticket", JSON.stringify(guardado));
                guardarCarrito([]);
                window.location.href = "recibido.html";
                return;
            }
        } catch (err) {}

        const ventas = obtenerVentasLocal();
        ventas.unshift(nuevoPedido);
        guardarVentasLocal(ventas);
        localStorage.setItem("cafeteria_ultimo_ticket", JSON.stringify(nuevoPedido));
        guardarCarrito([]);
        window.location.href = "recibido.html";
    });
}

/* --- 4. VENTAS (MARCAR ENTREGADO Y BORRAR REGISTROS) --- */
function inicializarVentas() {
    const tbody = document.getElementById("tabla-ventas");
    if (!tbody) return;

    const btnBorrarTodo = document.getElementById("btn-borrar-todo-ventas");
    if (btnBorrarTodo) {
        btnBorrarTodo.addEventListener("click", async () => {
            if (confirm("¿Seguro que deseas borrar todo el historial de ventas?")) {
                try {
                    await fetch(`${API_URL}/ventas`, { method: "DELETE" });
                } catch (err) {}
                guardarVentasLocal([]);
                renderizarVentas();
            }
        });
    }

    renderizarVentas();
}

async function renderizarVentas() {
    const tbody = document.getElementById("tabla-ventas");
    if (!tbody) return;

    let ventas = [];
    let usarApi = false;

    try {
        const res = await fetch(`${API_URL}/ventas`);
        if (res.ok) {
            ventas = await res.json();
            usarApi = true;
        }
    } catch (err) {}

    if (!usarApi) {
        ventas = obtenerVentasLocal();
    }

    let sumaTotal = 0;
    let entregadosCount = 0;

    if (ventas.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">No hay ventas registradas.</td></tr>`;
    } else {
        tbody.innerHTML = ventas.map((v, idx) => {
            sumaTotal += Number(v.total) || 0;
            const yaEntregado = v.estado.toLowerCase().includes("entregado");
            if (yaEntregado) entregadosCount++;

            const badgeClass = yaEntregado ? "status-ok" : "status-pending";
            const refId = usarApi && v._id ? `'${v._id}'` : idx;
            const btnEntregar = yaEntregado
                ? `<span style="font-size: 0.78rem; color: var(--success); font-weight: 600;">✓ Entregado</span>`
                : `<button type="button" class="btn-success" onclick="marcarEntregado(${refId})">Marcar Entregado</button>`;

            return `
                <tr>
                    <td><strong>${v.folio}</strong></td>
                    <td>${v.cliente}</td>
                    <td>${v.detalle}</td>
                    <td>${v.metodo}</td>
                    <td>$${Number(v.total).toFixed(2)}</td>
                    <td><span class="status-pill ${badgeClass}">${v.estado}</span></td>
                    <td>
                        <div class="actions-cell">
                            ${btnEntregar}
                            <button type="button" class="btn-danger-sm" onclick="eliminarVenta(${refId})">Borrar</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");
    }

    const elTotal = document.getElementById("stat-total-ventas");
    const elPedidos = document.getElementById("stat-total-pedidos");
    const elEntregados = document.getElementById("stat-total-entregados");

    if (elTotal) elTotal.textContent = `$${sumaTotal.toFixed(2)}`;
    if (elPedidos) elPedidos.textContent = ventas.length;
    if (elEntregados) elEntregados.textContent = entregadosCount;
}

window.marcarEntregado = async function(ref) {
    if (typeof ref === "string") {
        await fetch(`${API_URL}/ventas/${ref}/entregado`, { method: "PATCH" }).catch(() => {});
    } else {
        const ventas = obtenerVentasLocal();
        if (!ventas[ref]) return;
        ventas[ref].estado = "Entregado";
        guardarVentasLocal(ventas);
    }
    renderizarVentas();
};

window.eliminarVenta = async function(ref) {
    if (typeof ref === "string") {
        await fetch(`${API_URL}/ventas/${ref}`, { method: "DELETE" }).catch(() => {});
    } else {
        const ventas = obtenerVentasLocal();
        if (!ventas[ref]) return;
        ventas.splice(ref, 1);
        guardarVentasLocal(ventas);
    }
    renderizarVentas();
};

/* --- 5. ENVÍOS --- */
function inicializarEnvios() {
    const formEnvio = document.getElementById("form-envio");
    const estadoBox = document.getElementById("estado-envio-box");
    if (!formEnvio || !estadoBox) return;

    const pintarEnvio = (envio) => {
        if (!envio) return;
        estadoBox.innerHTML = `
            <div class="ticket-row"><strong>Destinatario:</strong> <span>${envio.nombre}</span></div>
            <div class="ticket-row"><strong>Punto de Entrega:</strong> <span>${envio.lugar}</span></div>
            <div class="ticket-row"><strong>Hora Programada:</strong> <span>${envio.hora} hrs</span></div>
            <div style="margin-top: 12px;"><span class="status-pill status-pending">${envio.estado || "En ruta / Preparando entrega"}</span></div>
        `;
    };

    (async () => {
        try {
            const res = await fetch(`${API_URL}/envios/ultimo`);
            if (res.ok) {
                const ultimo = await res.json();
                if (ultimo) {
                    pintarEnvio(ultimo);
                    return;
                }
            }
        } catch (err) {}
        pintarEnvio(JSON.parse(localStorage.getItem("cafeteria_envio")));
    })();

    formEnvio.addEventListener("submit", async (e) => {
        e.preventDefault();
        const ultimoTicket = JSON.parse(localStorage.getItem("cafeteria_ultimo_ticket"));
        const data = {
            folio: ultimoTicket ? ultimoTicket.folio : "CAF-" + Math.floor(1004 + Math.random() * 8995),
            nombre: document.getElementById("envio-nombre").value.trim(),
            lugar: document.getElementById("envio-lugar").value,
            hora: document.getElementById("envio-hora").value
        };
        localStorage.setItem("cafeteria_envio", JSON.stringify(data));
        await fetch(`${API_URL}/envios`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        }).catch(() => {});
        pintarEnvio(data);
    });
}

/* --- 6. RECIBIDO / TICKET --- */
function inicializarRecibido() {
    const contenedor = document.getElementById("ticket-contenido");
    const btnConfirmar = document.getElementById("btn-confirmar-recibido");
    if (!contenedor) return;

    const ticket = JSON.parse(localStorage.getItem("cafeteria_ultimo_ticket")) || {
        folio: "CAF-1001",
        cliente: "Carlos Mendoza",
        detalle: "Sándwich, Café (Capuchino)",
        metodo: "Tarjeta Débito / Crédito",
        total: 42.00,
        estado: "Pagado - Listo para entrega",
        fecha: new Date().toLocaleString("es-MX")
    };

    contenedor.innerHTML = `
        <div class="ticket-row"><strong>Folio:</strong> <span>${ticket.folio}</span></div>
        <div class="ticket-row"><strong>Fecha:</strong> <span>${ticket.fecha}</span></div>
        <div class="ticket-row"><strong>Cliente:</strong> <span>${ticket.cliente}</span></div>
        <div class="ticket-row"><strong>Método:</strong> <span>${ticket.metodo}</span></div>
        <div style="margin: 12px 0; padding: 10px 0; border-top: 1px dashed #cbd5e1; border-bottom: 1px dashed #cbd5e1;">
            <strong style="font-size: 0.85rem;">Detalle del pedido:</strong>
            <p style="font-size: 0.9rem; margin-top: 4px;">${ticket.detalle}</p>
        </div>
        <div class="ticket-row"><strong>Estado:</strong> <span id="ticket-estado-texto">${ticket.estado}</span></div>
        <div class="ticket-total"><span>Total Pagado:</span><span>$${Number(ticket.total).toFixed(2)}</span></div>
    `;

    btnConfirmar.addEventListener("click", async () => {
        if (ticket._id) {
            await fetch(`${API_URL}/ventas/${ticket._id}/entregado`, { method: "PATCH" }).catch(() => {});
        }
        ticket.estado = "Entregado y Recibido";
        localStorage.setItem("cafeteria_ultimo_ticket", JSON.stringify(ticket));
        document.getElementById("ticket-estado-texto").textContent = ticket.estado;
        btnConfirmar.textContent = "Pedido Confirmado ✓";
        btnConfirmar.style.backgroundColor = "var(--success)";
    });
}