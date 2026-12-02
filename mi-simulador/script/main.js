class Tecnologia {
    constructor(id, nombre, categoria, multiplicadorXP) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.multiplicadorXP = multiplicadorXP;
        this.horasAcumuladas = 0;
        this.puntosXP = 0;
        this.dominada = false;
    }

    registrarEstudio(horas) {
        if (isNaN(horas) || horas <= 0) return 0;

        const xpGanada = horas * this.multiplicadorXP;
        this.horasAcumuladas += horas;
        this.puntosXP += xpGanada;

        if (this.horasAcumuladas >= 10) {
            this.dominada = true;
        }

        return xpGanada;
    }

    obtenerResumen() {
        const estado = this.dominada ? "Dominada ✅" : "En progreso";
        return `[ID:${this.id}] ${this.nombre} (${this.categoria}) | x${this.multiplicadorXP} XP | ${this.horasAcumuladas}h | ${this.puntosXP} pts | ${estado}`;
    }
}
const techHtml = new Tecnologia(1, "HTML", "Frontend", 1);
const techCss = new Tecnologia(2, "CSS", "Frontend", 1);
const techJs = new Tecnologia(3, "JavaScript", "Lenguaje", 2);
const techReact = new Tecnologia(4, "React", "Framework", 3);
const techGit = new Tecnologia(5, "Git", "Herramientas", 2);

const tecnologiasEstudio = [techHtml, techCss, techJs, techReact, techGit];
const historialSesiones = [];

const estadoUsuario = {
    nombre: "Estudiante",
    sesiones: 0
};
function buscarTecnologia(lista, criterio) {
    const limpio = criterio.trim().toLowerCase();
    const idBuscado = parseInt(limpio);

    return lista.find(
        (tech) => tech.nombre.toLowerCase() === limpio || tech.id === idBuscado
    ) || null;
}
function existeTecnologia(lista, nombre) {
    const limpio = nombre.trim().toLowerCase();
    return lista.some((tech) => tech.nombre.toLowerCase() === limpio);
}
function filtrarPorCategoria(lista, categoria) {
    if (categoria === "Todas") return lista;
    return lista.filter((tech) => tech.categoria === categoria);
}

function filtrarDominadas(lista) {
    return lista.filter((tech) => tech.dominada === true);
}
function generarReporteProgreso(lista) {
    return lista.map((tech) => {
        const porcentajeMeta = Math.min(100, Math.round((tech.horasAcumuladas / 10) * 100));
        return `${tech.nombre} [${tech.categoria}]: ${tech.horasAcumuladas}h / 10h (${porcentajeMeta}% meta) — ${tech.puntosXP} XP`;
    });
}
function calcularTotalesGlobales(lista) {
    return lista.reduce(
        (acumulador, tech) => {
            acumulador.horas += tech.horasAcumuladas;
            acumulador.xp += tech.puntosXP;
            return acumulador;
        },
        { horas: 0, xp: 0 }
    );
}
function obtenerRankingPorXP(lista) {
    return [...lista].sort((a, b) => b.puntosXP - a.puntosXP);
}
function verificarOrdenSuperiorEnConsola() {
    console.log("=== PRE-ENTREGA 6: PRUEBA DE FUNCIONES DE ORDEN SUPERIOR ===");
    const encontrada = buscarTecnologia(tecnologiasEstudio, "React");
    console.log("1. find('React'):", encontrada);
    const soloFrontend = filtrarPorCategoria(tecnologiasEstudio, "Frontend");
    console.log("2. filter(categoria === 'Frontend'):", soloFrontend);
    const reporteInicial = generarReporteProgreso(tecnologiasEstudio);
    console.log("3. map(reporte de progreso):", reporteInicial);

    const totales = calcularTotalesGlobales(tecnologiasEstudio);
    console.log("4. reduce(totales iniciales):", totales);
    console.log("============================================================\n");
}
const validarHoras = (horas) => !isNaN(horas) && horas > 0;

function obtenerSiguienteId(lista) {
    if (lista.length === 0) return 1;
    return Math.max(...lista.map((tech) => tech.id)) + 1;
}

function mostrarFeedback(mensaje) {
    document.getElementById("mensaje-feedback").textContent = mensaje;
}
function renderizarTecnologias(listaAMostrar = tecnologiasEstudio) {
    const ulTecnologias = document.getElementById("lista-tecnologias");
    const selectIndice = document.getElementById("select-indice");

    ulTecnologias.innerHTML = "";
    selectIndice.innerHTML = "";

    if (listaAMostrar.length === 0) {
        const liVacio = document.createElement("li");
        liVacio.textContent = "No hay tecnologías que coincidan con el filtro aplicado.";
        ulTecnologias.appendChild(liVacio);
    } else {
        listaAMostrar.forEach((tech) => {
            const li = document.createElement("li");
            const marcaDominada = tech.dominada ? " ⭐" : "";
            li.textContent = `#${tech.id} ${tech.nombre} [${tech.categoria}] — ${tech.horasAcumuladas}h | ${tech.puntosXP} XP${marcaDominada}`;
            ulTecnologias.appendChild(li);
        });
    }
    tecnologiasEstudio.forEach((tech, indice) => {
        const option = document.createElement("option");
        option.value = indice;
        option.textContent = `Índice ${indice}: ${tech.nombre} (${tech.categoria})`;
        selectIndice.appendChild(option);
    });
}

function renderizarEstadisticas() {
    const totales = calcularTotalesGlobales(tecnologiasEstudio);
    const dominadas = filtrarDominadas(tecnologiasEstudio);

    document.getElementById("stat-sesiones").textContent = estadoUsuario.sesiones;
    document.getElementById("stat-horas").textContent = `${totales.horas} hrs`;
    document.getElementById("stat-xp").textContent = `${totales.xp} pts`;
    document.getElementById("stat-dominadas").textContent = `${dominadas.length} / ${tecnologiasEstudio.length}`;
}

function renderizarReporteMap() {
    const ulReporte = document.getElementById("lista-reporte-map");
    ulReporte.innerHTML = "";

    const lineasReporte = generarReporteProgreso(tecnologiasEstudio);
    console.log("Reporte transformado con map():", lineasReporte);

    lineasReporte.forEach((linea) => {
        const li = document.createElement("li");
        li.textContent = linea;
        ulReporte.appendChild(li);
    });
}

function renderizarHistorial() {
    const ulHistorial = document.getElementById("lista-historial");
    ulHistorial.innerHTML = "";

    historialSesiones.forEach((registro) => {
        const li = document.createElement("li");
        li.textContent = registro;
        ulHistorial.appendChild(li);
    });
}
function actualizarNombreUsuario() {
    const inputNombre = document.getElementById("input-nombre");
    const nombreLimpio = inputNombre.value.trim();

    if (nombreLimpio !== "") {
        estadoUsuario.nombre = nombreLimpio;
        document.getElementById("saludo-usuario").textContent = `Hola, ${estadoUsuario.nombre}`;
        inputNombre.value = "";
    }
}

function agregarTecnologia() {
    const inputTech = document.getElementById("input-tech");
    const selectCat = document.getElementById("select-categoria-nueva");

    const nombre = inputTech.value.trim();
    const categoria = selectCat.value;

    if (nombre === "") {
        mostrarFeedback(" Escribe el nombre de una tecnología para agregar.");
        return;
    }
    if (existeTecnologia(tecnologiasEstudio, nombre)) {
        mostrarFeedback(` "${nombre}" ya existe en tu catálogo (validado con some()).`);
        return;
    }

    const nuevoId = obtenerSiguienteId(tecnologiasEstudio);
    const nuevaInstancia = new Tecnologia(nuevoId, nombre, categoria, 2);
    tecnologiasEstudio.push(nuevaInstancia);

    console.log("Nueva instancia agregada:", nuevaInstancia);
    mostrarFeedback(` Se instanció "${nuevaInstancia.nombre}" (${categoria}).`);

    inputTech.value = "";
    document.getElementById("filtro-categoria").value = "Todas";
    renderizarTecnologias();
    renderizarEstadisticas();
    renderizarReporteMap();
}

function eliminarUltimaTecnologia() {
    if (tecnologiasEstudio.length === 0) {
        mostrarFeedback(" No hay elementos para eliminar.");
        return;
    }

    const eliminada = tecnologiasEstudio.pop();
    mostrarFeedback(` Se eliminó "${eliminada.nombre}".`);
    renderizarTecnologias();
    renderizarEstadisticas();
    renderizarReporteMap();
}

function buscarTecnologiaDOM() {
    const inputBuscar = document.getElementById("input-buscar");
    const termino = inputBuscar.value.trim();

    if (termino === "") {
        mostrarFeedback(" Ingresa un nombre o ID para buscar con find().");
        return;
    }

    const encontrada = buscarTecnologia(tecnologiasEstudio, termino);
    console.log(`Resultado de find("${termino}"):`, encontrada);

    if (encontrada) {
        mostrarFeedback(` find() encontró: ${encontrada.obtenerResumen()}`);
        renderizarTecnologias([encontrada]);
    } else {
        mostrarFeedback(` find() no encontró coincidencias para "${termino}".`);
    }
}

function manejarFiltroCategoria(evento) {
    const categoriaSeleccionada = evento.target.value;
    const filtradas = filtrarPorCategoria(tecnologiasEstudio, categoriaSeleccionada);

    console.log(`Resultado de filter("${categoriaSeleccionada}"):`, filtradas);
    mostrarFeedback(` Mostrando ${filtradas.length} tecnología(s) en categoría "${categoriaSeleccionada}".`);
    renderizarTecnologias(filtradas);
}

function mostrarSoloDominadasDOM() {
    const dominadas = filtrarDominadas(tecnologiasEstudio);
    console.log("Resultado de filter(dominada === true):", dominadas);

    mostrarFeedback(` Mostrando ${dominadas.length} tecnología(s) dominada(s) (≥ 10 horas).`);
    renderizarTecnologias(dominadas);
}

function ordenarPorXPDOM() {
    const ranking = obtenerRankingPorXP(tecnologiasEstudio);
    console.log("Resultado de sort(XP descendente):", ranking);

    mostrarFeedback(" Catálogo ordenado de mayor a menor XP con sort().");
    renderizarTecnologias(ranking);
}

function restablecerVistaCatalogo() {
    document.getElementById("filtro-categoria").value = "Todas";
    document.getElementById("input-buscar").value = "";
    mostrarFeedback(" Mostrando catálogo completo.");
    renderizarTecnologias(tecnologiasEstudio);
}

function reemplazarTecnologiaDOM() {
    const selectIndice = document.getElementById("select-indice");
    const inputReemplazo = document.getElementById("input-reemplazo");

    const indice = parseInt(selectIndice.value);
    const nuevoNombre = inputReemplazo.value.trim() || "Node.js";

    if (isNaN(indice) || tecnologiasEstudio.length === 0) return;

    const anterior = tecnologiasEstudio[indice];
    const nuevaInstancia = new Tecnologia(anterior.id, nuevoNombre, anterior.categoria, anterior.multiplicadorXP);

    tecnologiasEstudio.splice(indice, 1, nuevaInstancia);
    mostrarFeedback(` Índice ${indice} reemplazado: "${anterior.nombre}" → "${nuevaInstancia.nombre}".`);

    inputReemplazo.value = "";
    renderizarTecnologias();
    renderizarEstadisticas();
    renderizarReporteMap();
}

function manejarRegistroSesion(evento) {
    evento.preventDefault();

    const inputTech = document.getElementById("input-sesion-tech");
    const inputHoras = document.getElementById("input-sesion-horas");

    const nombreIngresado = inputTech.value.trim();
    const horas = parseFloat(inputHoras.value);

    if (nombreIngresado === "" || !validarHoras(horas)) {
        mostrarFeedback(" Ingresa una tecnología válida y horas mayores a 0.");
        return;
    }
    let techObjeto = buscarTecnologia(tecnologiasEstudio, nombreIngresado);
    if (!techObjeto) {
        const nuevoId = obtenerSiguienteId(tecnologiasEstudio);
        techObjeto = new Tecnologia(nuevoId, nombreIngresado, "Personalizada", 2);
        tecnologiasEstudio.push(techObjeto);
    }

    const xpGanada = techObjeto.registrarEstudio(horas);
    estadoUsuario.sesiones++;

    const descripcion = `#${estadoUsuario.sesiones} - ${techObjeto.nombre.toUpperCase()} (${horas}h | +${xpGanada} XP | Total: ${techObjeto.horasAcumuladas}h)`;
    historialSesiones.push(descripcion);

    console.log("Sesión registrada en instancia:", techObjeto);
    mostrarFeedback(` ¡Sesión registrada en ${techObjeto.nombre}! Sumaste ${xpGanada} XP.`);

    document.getElementById("filtro-categoria").value = "Todas";
    renderizarTecnologias();
    renderizarEstadisticas();
    renderizarReporteMap();
    renderizarHistorial();

    inputTech.value = "";
    inputHoras.value = "";
}
function iniciarSimulador() {
    verificarOrdenSuperiorEnConsola();
    renderizarTecnologias();
    renderizarEstadisticas();
    renderizarReporteMap();

    document.getElementById("btn-guardar-nombre").addEventListener("click", actualizarNombreUsuario);
    document.getElementById("btn-agregar-final").addEventListener("click", agregarTecnologia);
    document.getElementById("btn-eliminar-ultima").addEventListener("click", eliminarUltimaTecnologia);
    document.getElementById("btn-buscar").addEventListener("click", buscarTecnologiaDOM);
    document.getElementById("filtro-categoria").addEventListener("change", manejarFiltroCategoria);
    document.getElementById("btn-filtrar-dominadas").addEventListener("click", mostrarSoloDominadasDOM);
    document.getElementById("btn-ordenar-xp").addEventListener("click", ordenarPorXPDOM);
    document.getElementById("btn-ver-todas").addEventListener("click", restablecerVistaCatalogo);
    document.getElementById("btn-actualizar").addEventListener("click", reemplazarTecnologiaDOM);
    document.getElementById("form-sesion").addEventListener("submit", manejarRegistroSesion);
}

iniciarSimulador();