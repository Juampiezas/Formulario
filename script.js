// DATOS GLOBALES
const formData = {
    datosPersonales: {},
    familiares: [],
    condiciones: [],
    internamientos: []
};

let currentPage = 1;

// CAMBIO DE PÁGINAS
function showPage(page) {
    // Ocultar todas
    document.querySelectorAll(".form-page").forEach(p => p.classList.remove("active"));

    // Mostrar la deseada
    document.getElementById("page" + page).classList.add("active");

    // Actualizar los visuales del paso
    document.querySelectorAll(".step-circle").forEach(c => {
        c.classList.remove("active");
        if (parseInt(c.dataset.step) === page) {
            c.classList.add("active");
        }
    });

    // Barra de progreso
    const fill = document.getElementById("progressFill");
    fill.style.width = ((page - 1) / 3) * 100 + "%";

    currentPage = page;
}

function nextPage() {
    if (currentPage < 4) {
        showPage(currentPage + 1);
    }
}

function previousPage() {
    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
}

// TOAST
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;

    toast.className = "toast " + type;
    toast.style.opacity = 1;

    setTimeout(() => {
        toast.style.opacity = 0;
    }, 2000);
}
// VALIDACIONES
function validateField(input, minLength = 2) {
    const formGroup = input.parentElement;

    if (input.value.trim().length < minLength) {
        formGroup.classList.add("error");
        return false;
    } else {
        formGroup.classList.remove("error");
        return true;
    }
}

// PÁGINA 1 – DATOS PERSONALES

function handleDatosPersonalesSubmit(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre");
    const apellidos = document.getElementById("apellidos");
    const edad = document.getElementById("edad");
    const telefono = document.getElementById("telefono");
    const email = document.getElementById("email");
    const direccion = document.getElementById("direccion");

    const valid =
        validateField(nombre) &
        validateField(apellidos) &
        validateField(edad, 1) &
        validateField(telefono, 8) &
        validateField(email, 5) &
        validateField(direccion, 5);

    if (!valid) {
        showToast("Complete correctamente los campos obligatorios", "error");
        return;
    }

    formData.datosPersonales = {
        nombre: nombre.value,
        apellidos: apellidos.value,
        edad: edad.value,
        telefono: telefono.value,
        email: email.value,
        direccion: direccion.value
    };

    showToast("Datos personales guardados");
    nextPage();
}
// PÁGINA 2 – FAMILIARES
function handleFamiliarSubmit(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombreFamiliar").value.trim();
    const parentesco = document.getElementById("parentesco").value.trim();
    const edad = document.getElementById("edadFamiliar").value.trim();

    if (nombre === "" || parentesco === "" || edad === "") {
        showToast("Complete todos los campos del familiar", "error");
        return;
    }

    formData.familiares.push({
        id: Date.now(),
        nombre,
        parentesco,
        edad
    });

    document.getElementById("formFamiliar").reset();

    showToast("Familiar agregado");
    renderFamiliaresTable();
}

function renderFamiliaresTable() {
    const container = document.getElementById("familiaresTableContainer");

    if (formData.familiares.length === 0) {
        container.innerHTML = `<div class="empty-state">No hay familiares agregados</div>`;
        return;
    }

    let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Parentesco</th>
                        <th>Edad</th>
                    </tr>
                </thead>
                <tbody>
    `;

    formData.familiares.forEach(f => {
        html += `
            <tr>
                <td>${f.nombre}</td>
                <td>${f.parentesco}</td>
                <td>${f.edad}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}

// PÁGINA 3 – CONDICIONES
function handleCondicionSubmit(e) {
    e.preventDefault();

    const enfermedad = document.getElementById("enfermedad").value.trim();
    const tiempo = document.getElementById("tiempoCondicion").value.trim();
    const detalle = document.getElementById("detalleCondicion").value.trim();

    if (enfermedad === "") {
        showToast("Ingrese una enfermedad", "error");
        return;
    }

    formData.condiciones.push({
        id: Date.now(),
        enfermedad,
        tiempo,
        detalle
    });

    document.getElementById("formCondicion").reset();
    showToast("Condición agregada");
    renderCondicionesTable();
}

function nextPageCondiciones() {
    nextPage();
}

function renderCondicionesTable() {
    const container = document.getElementById("condicionesTableContainer");

    if (formData.condiciones.length === 0) {
        container.innerHTML = `<div class="empty-state">No hay condiciones agregadas</div>`;
        return;
    }

    let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Enfermedad</th>
                        <th>Duración</th>
                        <th>Detalle</th>
                    </tr>
                </thead>
                <tbody>
    `;

    formData.condiciones.forEach(c => {
        html += `
            <tr>
                <td>${c.enfermedad}</td>
                <td>${c.tiempo}</td>
                <td>${c.detalle}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}
// PÁGINA 4 – INTERNAMIENTOS
function handleInternamientoSubmit(e) {
    e.preventDefault();

    const fecha = document.getElementById("fechaInternamiento").value;
    const centro = document.getElementById("centroMedico").value.trim();
    const diagnostico = document.getElementById("diagnostico").value.trim();

    if (fecha === "" || centro === "") {
        showToast("Complete los datos del internamiento", "error");
        return;
    }

    formData.internamientos.push({
        id: Date.now(),
        fecha,
        centro,
        diagnostico
    });

    document.getElementById("formInternamiento").reset();
    showToast("Internamiento agregado");
    renderInternamientosTable();
}

function renderInternamientosTable() {
    const container = document.getElementById("internamientosTableContainer");

    if (formData.internamientos.length === 0) {
        container.innerHTML = `<div class="empty-state">No hay internamientos registrados</div>`;
        return;
    }

    let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Fecha</th>
                        <th>Centro Médico</th>
                        <th>Diagnóstico</th>
                    </tr>
                </thead>
                <tbody>
    `;

    formData.internamientos.forEach(i => {
        html += `
            <tr>
                <td>${i.fecha}</td>
                <td>${i.centro}</td>
                <td>${i.diagnostico}</td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = html;
}

function finalizarFormulario() {
    // Convertir datos a JSON
    const jsonData = JSON.stringify(formData, null, 4);

    // Crear un archivo descargable
    const blob = new Blob([jsonData], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    // Crear enlace de descarga
    const a = document.createElement("a");
    a.href = url;
    a.download = "registro_medico.json";

    // Forzar la descarga
    document.body.appendChild(a);
    a.click();

    // Limpiar objeto URL
    URL.revokeObjectURL(url);

    showToast("Archivo JSON generado y descargado", "success");
}
// CONECTAR FORMULARIOS
document.getElementById("formDatosPersonales")
    .addEventListener("submit", handleDatosPersonalesSubmit);

document.getElementById("formFamiliar")
    .addEventListener("submit", handleFamiliarSubmit);

document.getElementById("formCondicion")
    .addEventListener("submit", handleCondicionSubmit);

document.getElementById("formInternamiento")
    .addEventListener("submit", handleInternamientoSubmit);

// Mostrar página inicial
showPage(1);
