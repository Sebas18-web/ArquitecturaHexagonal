document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Mostrar estado de carga
    submitButton.disabled = true;
    submitButton.textContent = 'Iniciando sesión...';
    
    const formData = new FormData(this);
    const loginData = {
        email: formData.get('email'),
        password: formData.get('password')
    };

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });

        const data = await response.json();

        if (response.ok) {
            // Guardar token en localStorage
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Mostrar mensaje de éxito sin redirigir
            showMessage('¡Inicio de sesión exitoso!', 'success');
            
            // Limpiar formulario
            this.reset();
            
        } else {
            showMessage('Error: ' + data.message, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error de conexión con el servidor', 'error');
    } finally {
        // Restaurar botón
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});

// Función para mostrar mensajes
function showMessage(message, type) {
    // Eliminar mensajes anteriores
    const existingMessage = document.getElementById('loginMessage');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Crear nuevo mensaje
    const messageDiv = document.createElement('div');
    messageDiv.id = 'loginMessage';
    messageDiv.textContent = message;
    messageDiv.style.padding = '10px';
    messageDiv.style.margin = '10px 0';
    messageDiv.style.borderRadius = '4px';
    messageDiv.style.textAlign = 'center';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
    } else {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
    }
    
    // Insertar después del formulario
    const form = document.getElementById('loginForm');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto-eliminarse después de 5 segundos
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 5000);
}

// Verificar si ya está logueado - SOLUCIÓN AL PROBLEMA
document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('authToken');
    
    // OPCIONAL: Si quieres mostrar que ya está logueado pero permitir navegación
    if (token) {
        const user = JSON.parse(localStorage.getItem('user'));
        showMessage(`Ya has iniciado sesión como ${user.name}`, 'success');
        
        // Opcional: agregar botón de cerrar sesión
        addLogoutButton();
    }
});

// Función para agregar botón de cerrar sesión (opcional)
function addLogoutButton() {
    // Eliminar botón anterior si existe
    const existingButton = document.getElementById('logoutButton');
    if (existingButton) {
        existingButton.remove();
    }
    
    const logoutButton = document.createElement('button');
    logoutButton.id = 'logoutButton';
    logoutButton.textContent = 'Cerrar Sesión';
    logoutButton.style.marginTop = '10px';
    logoutButton.style.padding = '10px';
    logoutButton.style.backgroundColor = '#dc3545';
    logoutButton.style.color = 'white';
    logoutButton.style.border = 'none';
    logoutButton.style.borderRadius = '4px';
    logoutButton.style.cursor = 'pointer';
    
    logoutButton.addEventListener('click', function() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        alert('Sesión cerrada');
        location.reload();
    });
    
    // Agregar botón después del formulario
    const form = document.getElementById('loginForm');
    form.parentNode.appendChild(logoutButton);
}