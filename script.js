
const estadoSistema = document.getElementById("estadoSistema");
const nivelVibracion = document.getElementById("nivelVibracion");
const barraNivel = document.getElementById("barraNivel");
const descripcionNivel = document.getElementById("descripcionNivel");
const sensor1 = document.getElementById("sensor1");
const sensor2 = document.getElementById("sensor2");
const ultimoEvento = document.getElementById("ultimoEvento");

function actualizarPanel(datos) {
    const nivel = Math.max(0, Math.min(9, Number(datos.nivel) || 0));
    const s1 = Number(datos.sensor1) === 1;
    const s2 = Number(datos.sensor2) === 1;

    nivelVibracion.textContent = nivel;
    barraNivel.style.width = (nivel / 9 * 100) + "%";

    sensor1.textContent = s1 ? "VIBRACIÓN DETECTADA" : "INACTIVO";
    sensor2.textContent = s2 ? "VIBRACIÓN DETECTADA" : "INACTIVO";

    sensor1.style.color = s1 ? "#f87171" : "#4ade80";
    sensor2.style.color = s2 ? "#f87171" : "#4ade80";

    sensor1.parentElement.style.borderColor = s1 ? "#ef4444" : "#22c55e";
    sensor2.parentElement.style.borderColor = s2 ? "#ef4444" : "#22c55e";

    if (nivel === 0) {
        estadoSistema.textContent = "SISTEMA EN ESTADO NORMAL";
        estadoSistema.style.background = "#123d32";
        estadoSistema.style.color = "#4ade80";
        descripcionNivel.textContent = "Sin vibraciones detectadas";
        barraNivel.style.background = "#22c55e";
        nivelVibracion.style.color = "#4ade80";
    } else if (nivel <= 3) {
        estadoSistema.textContent = "VIBRACIÓN LEVE";
        estadoSistema.style.background = "#3b3517";
        estadoSistema.style.color = "#facc15";
        descripcionNivel.textContent = "Actividad de baja intensidad";
        barraNivel.style.background = "#eab308";
        nivelVibracion.style.color = "#facc15";
    } else if (nivel <= 6) {
        estadoSistema.textContent = "VIBRACIÓN MODERADA";
        estadoSistema.style.background = "#49301a";
        estadoSistema.style.color = "#fb923c";
        descripcionNivel.textContent = "Actividad de intensidad moderada";
        barraNivel.style.background = "#f97316";
        nivelVibracion.style.color = "#fb923c";
    } else {
        estadoSistema.textContent = "ALERTA DE VIBRACIÓN ALTA";
        estadoSistema.style.background = "#491d27";
        estadoSistema.style.color = "#f87171";
        descripcionNivel.textContent = "Nivel experimental elevado";
        barraNivel.style.background = "#ef4444";
        nivelVibracion.style.color = "#f87171";
    }

    if (s1 || s2 || nivel > 0) {
        ultimoEvento.textContent =
            "Actividad detectada: " + new Date().toLocaleTimeString();
    }
}


const ESP32_URL = "http://192.168.4.1";

async function conectarESP32() {
    try {
        const respuesta = await fetch(`${ESP32_URL}/estado`);
        
        if (!respuesta.ok) {
            throw new Error("No se pudo consultar el ESP32");
        }

        const datos = await respuesta.json();

        actualizarPanel({
            sensor1: datos.sensor1,
            sensor2: datos.sensor2,
            nivel: datos.nivel
        });

    } catch (error) {
        estadoSistema.textContent = "ESPERANDO CONEXIÓN CON ESP32";
        estadoSistema.style.background = "#3b3517";
        estadoSistema.style.color = "#facc15";
    }
}

setInterval(conectarESP32, 1000);
