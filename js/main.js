// Archivo central para la lógica compartida de la aplicación.
// Incluye la configuración de Firebase, la autenticación y la gestión del tema.

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, doc, query, where, updateDoc, deleteDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// --- Variables Globales y Inicialización de Firebase ---
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

// Inicializamos los servicios de Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
let userId = null;
let routinesRef = null;
let isAuthReady = false;

// Ocultamos el contenido principal hasta que la autenticación esté lista para evitar parpadeos
const mainContainer = document.querySelector('.form-container, .list-container, .hero-section');
if (mainContainer) {
    mainContainer.style.display = 'none';
}

/**
 * Muestra un mensaje en una caja modal personalizada.
 * Reemplaza las funciones alert().
 * @param {string} message - El mensaje a mostrar.
 * @param {string} title - El título de la caja.
 */
window.showMessage = (message, title = "Información") => {
    let box = document.querySelector('.message-box');
    if (!box) {
        box = document.createElement('div');
        box.className = 'message-box';
        document.body.appendChild(box);
    }
    box.innerHTML = `
        <h3>${title}</h3>
        <p>${message}</p>
        <button class="close-btn">Cerrar</button>
    `;
    box.querySelector('.close-btn').onclick = () => {
        box.remove();
    };
    box.style.display = 'block';
};

// --- Lógica Central de la Aplicación ---
const mainLogic = () => {
    // Manejo del tema Claro/Oscuro. Esta lógica es global para todas las páginas.
    const themeButton = document.getElementById('theme-btn');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');

    // Inicializar el tema al cargar la página
    if (savedTheme) {
        body.classList.add(savedTheme);
    } else {
        body.classList.add('dark-mode');
    }
    
    // Configurar el texto del botón al cargar la página
    if (themeButton) {
        if (body.classList.contains('dark-mode')) {
            themeButton.textContent = 'Modo Claro';
        } else {
            themeButton.textContent = 'Modo Oscuro';
        }
    }

    if (themeButton) {
        themeButton.addEventListener('click', () => {
            if (body.classList.contains('dark-mode')) {
                body.classList.replace('dark-mode', 'light-mode');
                localStorage.setItem('theme', 'light-mode');
                themeButton.textContent = 'Modo Oscuro';
            } else {
                body.classList.replace('light-mode', 'dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                themeButton.textContent = 'Modo Claro';
            }
        });
    }

    // Lógica específica para la página de creación de rutinas.
    const path = window.location.pathname.split('/').pop();

    if (path === 'crear-rutina.html') {
        const form = document.getElementById('create-routine-form');
        const actividadesContainer = document.getElementById('actividades-container');
        const addActividadBtn = document.getElementById('add-actividad-btn');

        if (addActividadBtn) {
            addActividadBtn.addEventListener('click', () => {
                const actividadItem = document.createElement('div');
                actividadItem.className = 'actividad-item';
                actividadItem.innerHTML = `
                    <div class="actividad-header">
                        <label>Nueva Actividad</label>
                        <input type="text" class="actividad-title" placeholder="Ej: Leer un libro">
                    </div>
                    <div class="actividad-hours">
                        <label>Desde:</label>
                        <input type="time" class="actividad-start-time">
                        <label>Hasta:</label>
                        <input type="time" class="actividad-end-time">
                    </div>
                    <label>Días:</label>
                    <div class="checkbox-group">
                        <label><input type="checkbox" value="Lunes"> Lun</label>
                        <label><input type="checkbox" value="Martes"> Mar</label>
                        <label><input type="checkbox" value="Miércoles"> Mié</label>
                        <label><input type="checkbox" value="Jueves"> Jue</label>
                        <label><input type="checkbox" value="Viernes"> Vie</label>
                        <label><input type="checkbox" value="Sábado"> Sáb</label>
                        <label><input type="checkbox" value="Domingo"> Dom</label>
                    </div>
                    <label>Descripción:</label>
                    <textarea class="actividad-description" placeholder="Añade una descripción"></textarea>
                    <button type="button" class="btn delete-btn remove-actividad-btn">Eliminar Actividad</button>
                `;
                actividadesContainer.appendChild(actividadItem);
            });
        }

        if (actividadesContainer) {
            actividadesContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove-actividad-btn')) {
                    e.target.closest('.actividad-item').remove();
                }
            });
        }

        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (!isAuthReady) {
                    showMessage("Error: El usuario no está autenticado. Por favor, recargue la página.");
                    return;
                }
                const routineTitle = document.getElementById('routine-title').value;
                const routineCategory = document.getElementById('routine-category').value;
                const routineDescription = document.getElementById('routine-description').value;
                const actividades = [];
                const actividadItems = actividadesContainer.querySelectorAll('.actividad-item');
                actividadItems.forEach(item => {
                    const title = item.querySelector('.actividad-title').value;
                    const startTime = item.querySelector('.actividad-start-time').value;
                    const endTime = item.querySelector('.actividad-end-time').value;
                    const description = item.querySelector('.actividad-description').value;
                    const days = Array.from(item.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
                    if (title) {
                        actividades.push({ title, startTime, endTime, days, description });
                    }
                });
                if (!routineTitle || actividades.length === 0) {
                    showMessage("Por favor, rellena al menos el título de la rutina y añade una actividad.");
                    return;
                }
                try {
                    await addDoc(routinesRef, {
                        title: routineTitle,
                        category: routineCategory,
                        description: routineDescription,
                        actividades: actividades,
                        createdAt: new Date()
                    });
                    form.reset();
                    actividadesContainer.innerHTML = '';
                    showMessage("¡Rutina creada con éxito!");
                } catch (e) {
                    console.error("Error al añadir el documento: ", e);
                    showMessage("Hubo un error al crear la rutina.");
                }
            });
        }
    }
};

// Esperamos a que el DOM esté completamente cargado para iniciar la lógica
document.addEventListener('DOMContentLoaded', async () => {
    // Autenticación de Firebase: usamos el token proporcionado o iniciamos sesión de forma anónima
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            userId = user.uid;
            routinesRef = collection(db, `artifacts/${appId}/users/${userId}/rutinas`);
            isAuthReady = true;
            console.log("Usuario autenticado con UID:", userId);
            
            const userIdElement = document.getElementById('user-id');
            if (userIdElement) {
                userIdElement.textContent = `ID de Usuario: ${userId}`;
            }
            
            const mainContainer = document.querySelector('.form-container, .list-container, .hero-section');
            if (mainContainer) {
                mainContainer.style.display = 'flex';
            }
            mainLogic();
        } else {
            console.log("No user signed in. Signing in anonymously...");
            try {
                if (initialAuthToken) {
                    await signInWithCustomToken(auth, initialAuthToken);
                } else {
                    await signInAnonymously(auth);
                }
            } catch (error) {
                console.error("Error al autenticar:", error);
                window.showMessage("Error al autenticar. Por favor, recargue la página.");
            }
        }
    });
});