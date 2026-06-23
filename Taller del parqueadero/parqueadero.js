// Tarifas
const TARIFA_AUTO = 125;
const TARIFA_MOTO = 95;
const DESCUENTO_PICO_Y_PLACA = 0.25; // 25%
const HORA_APERTURA = 5;   // 5:00 am
const HORA_CIERRE = 24;    // 12:00 pm (medianoche)

// Almacenamiento temporal del valor final
let valorFinal = 0;

// Función principal
function procesar() {
    limpiarMensajes();

    // Obtener valores
    const tipo = document.getElementById("tipoVehiculo").value;
    const placa = document.getElementById("placa").value.trim().toUpperCase();
    const ingresoStr = document.getElementById("ingreso").value;
    const salidaStr = document.getElementById("salida").value;

    // Validaciones básicas
    if (!tipo) return mostrarError("Seleccione el tipo de vehículo.");
    if (!placa) return mostrarError("Ingrese la placa del vehículo.");
    if (!ingresoStr || !salidaStr) return mostrarError("Ingrese fecha y hora de ingreso y salida.");

    const ingreso = new Date(ingresoStr);
    const salida = new Date(salidaStr);

    if (isNaN(ingreso.getTime()) || isNaN(salida.getTime()))
        return mostrarError("Formato de fecha y hora inválido.");

    if (salida <= ingreso)
        return mostrarError("La hora de salida debe ser posterior a la de ingreso.");

    // Validar horario del parqueadero
    if (!estaEnHorario(ingreso) || !estaEnHorario(salida))
        return mostrarError("El parqueadero funciona de 5:00 am a 12:00 pm.");

    // Calcular tiempo en minutos y horas
    const minutosTotales = Math.floor((salida - ingreso) / (1000 * 60));
    const horasTotales = (minutosTotales / 60).toFixed(2);

    // Calcular valor base
    let valorBase = tipo === "automovil" ? minutosTotales * TARIFA_AUTO : minutosTotales * TARIFA_MOTO;

    // Aplicar descuento si aplica pico y placa
    if (tipo === "automovil" && tienePicoYPlaca(placa, ingreso)) {
        valorBase = valorBase * (1 - DESCUENTO_PICO_Y_PLACA);
    }

    // Ajuste a múltiplo de 50 a favor del parqueadero
    valorFinal = Math.floor(valorBase / 50) * 50;

    // Mostrar resultados
    document.getElementById("resultado").innerHTML = `
        <h4>Resumen:</h4>
        <p>Tiempo parqueado: ${minutosTotales} min (${horasTotales} h)</p>
        <p>Valor base: $${valorBase.toLocaleString()}</p>
        <p><strong>Valor a cobrar: $${valorFinal.toLocaleString()}</strong></p>
    `;

    document.getElementById("pagoSeccion").style.display = "block";

    const registro = {
        fecha: ingreso.toLocaleDateString(),
        tipoVehiculo: tipo,
        placa: placa,
        tiempoHoras: parseFloat(horasTotales),
        valorPagar: valorFinal
    };
    console.log("Registro guardado:", JSON.stringify(registro, null, 2));
    descargarJSON(registro);
}

function estaEnHorario(fecha) {
    const hora = fecha.getHours();
    return hora >= HORA_APERTURA && hora < HORA_CIERRE;
}

function tienePicoYPlaca(placa, fecha) {
    const ultimoDigito = parseInt(placa.slice(-1));

    const reglas = {
        1: [1, 2],  //Lunes: dígitos 1 y 2
        2: [3, 4], // Martes: 3 y 4
        3: [5, 6], // Miércoles: 5 y 6
        4: [7, 8], // Jueves: 7 y 8
        5: [9, 0]  // Viernes: 9 y 0
    };

    return reglas[diaSemana]?.includes(ultimoDigito) || false;
}

function calcularCambio() {
    const montoPagado = parseInt(document.getElementById("montoPagado").value);
    if (isNaN(montoPagado) || montoPagado < valorFinal) {
        return mostrarError("El monto entregado es insuficiente o inválido.");
    }

    let cambio = montoPagado - valorFinal;
    const denominaciones = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50];
    const desglose = {};

    for (const valor of denominaciones) {
        if (cambio >= valor) {
            desglose[valor] = Math.floor(cambio / valor);
            cambio = cambio % valor;
        }
    }

    let textoDesglose = `<p>Cambio total: $${(montoPagado - valorFinal).toLocaleString()}</p><ul>`;
    for (const [valor, cantidad] of Object.entries(desglose)) {
        textoDesglose += `<li>${cantidad} ${valor >= 1000 ? "billete(s)" : "moneda(s)"} de $${parseInt(valor).toLocaleString()}</li>`;
    }
    textoDesglose += "</ul>";

    document.getElementById("cambio").innerHTML = textoDesglose;
}

function descargarJSON(datos) {
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `registro_${datos.placa}_${Date.now()}.json`;
    enlace.click();
    URL.revokeObjectURL(url);
}

function limpiarMensajes() {
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("cambio").innerHTML = "";
    document.getElementById("pagoSeccion").style.display = "none";
}

function mostrarError(mensaje) {
    document.getElementById("resultado").innerHTML = `<p class="error">${mensaje}</p>`;
}