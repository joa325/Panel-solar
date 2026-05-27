// =======================================
// LÓGICA DEL SIMULADOR DE PANELES
// =======================================
function calcularPaneles() {
    const consumoMensual = document.getElementById('consumo').value;
    const campoResultado = document.getElementById('resultado-simulacion');

    if (consumoMensual === "" || consumoMensual <= 0) {
        campoResultado.style.color = "red";
        campoResultado.innerText = "Por favor, introduce un número de consumo mensual válido (mayor a 0).";
        return;
    }

    const kwhPorPanel = 50; 
    let numeroPaneles = Math.ceil(consumoMensual / kwhPorPanel);

    if (numeroPaneles < 2) numeroPaneles = 2;

    campoResultado.style.color = "#2e7d32"; 
    campoResultado.innerHTML = `💡 Solución estimada: Necesitarías aproximadamente <strong>${numeroPaneles} paneles solares</strong> de 400W para cubrir tu consumo de ${consumoMensual} kWh al mes.`;
}

// =======================================
// LÓGICA DE LA VENTANA EMERGENTE (MODAL)
// =======================================
const popup = document.getElementById('mi-popup');
const btnAbrir = document.getElementById('btn-abrir-popup');
const btnCerrar = document.getElementById('btn-cerrar-popup');

// Al hacer clic en el botón "Saber más sobre Tecnología Solar"
btnAbrir.addEventListener('click', () => {
    // 1. Esto mostrará el mensaje de alerta en la pantalla
    alert("¡Hola! Estás por descubrir cómo funciona la tecnología solar fotovoltaica.");
    
    // 2. Esto abrirá la ventana con la información detallada que ya tenías armada
    popup.style.display = 'flex'; 
});

// Cerrar la ventana emergente al pulsar la (X)
btnCerrar.addEventListener('click', () => {
    popup.style.display = 'none';
});

// Cerrar la ventana emergente automáticamente si el usuario hace clic fuera de la caja blanca
window.addEventListener('click', (evento) => {
    if (evento.target === popup) {
        popup.style.display = 'none';
    }
});