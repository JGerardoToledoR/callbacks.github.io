function validarNumero(numero, exito, error) {
    const num = parseInt(numero);
    
    if (isNaN(num)) {
        error('Por favor ingresa un número válido');
        return false;
    }
    
    if (num < 0 || num > 25) {
        error('El número debe estar entre 0 y 25');
        return false;
    }
    
    exito(num);
    return true;
}

function generarTabla(numero, callback) {
    const tabla = [];
    for (let i = 1; i <= 10; i++) {
        tabla.push(`${numero} x ${i} = ${numero * i}`);
    }
    callback(tabla);
}

function mostrarResultados(tabla) {
    const resultadoDiv = document.getElementById('resultado');
    
    if (tabla.length === 0) {
        resultadoDiv.innerHTML = 'No hay resultados';
        return;
    }
    
    let html = '<h3>Resultados:</h3>';
    tabla.forEach(item => {
        html += `<div>${item}</div>`;
    });
    
    resultadoDiv.innerHTML = html;
}

function mostrarError(mensaje) {
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.textContent = mensaje;
    
    setTimeout(() => {
        errorMsg.textContent = '';
    }, 3000);
}

function calcularTabla() {
    const numero = document.getElementById('numero').value;
    
    validarNumero(
        numero,
        function(numeroValido) {
            generarTabla(numeroValido, mostrarResultados);
        },
        function(mensajeError) {
            mostrarError(mensajeError);
            document.getElementById('resultado').innerHTML = '';
        }
    );
}

document.getElementById('numero').addEventListener('input', function() {
    const valor = this.value;
    
    if (valor === '') {
        document.getElementById('errorMsg').textContent = '';
        return;
    }
    
    validarNumero(
        valor,
        function() {
            document.getElementById('errorMsg').textContent = '';
        },
        mostrarError
    );
});