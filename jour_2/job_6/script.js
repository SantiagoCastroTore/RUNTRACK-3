// Función que maneja el teclado
function handleKey(event) {
    // Creamos un arreglo con las flechas que nos interesan
    const flechas = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

    // Verificamos si la tecla presionada es una de las flechas, include para tomar todos los valores de la tabla. 

    if (flechas.includes(event.code)) {
        // Si se presionó la tecla
        if (event.type === 'keydown') {
            console.log(`Presionaste: ${event.code}`);
            document.body.style.backgroundColor = 'blue'; // cambia fondo a azul
        } 
        // Si se soltó la tecla
        else if (event.type === 'keyup') {
            console.log(`Soltaste: ${event.code}`);
            document.body.style.backgroundColor = ''; // vuelve al color original
        }
    }
}

// Escuchar eventos de presionar y soltar teclas
document.addEventListener('keydown', handleKey);
document.addEventListener('keyup', handleKey);
