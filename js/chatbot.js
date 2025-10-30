// ==========================================================
// === Lógica del Chatbot (Flujo Guiado por Botones - Estilo Chat) ===
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');
    const chatbotMessages = document.getElementById('chatbot-messages');

    if (!chatbotInput || !chatbotSendBtn || !chatbotMessages) {
        return; 
    }

    // El Bot ya no usa el input de texto para la navegación
    chatbotInput.placeholder = "Escribe aquí solo si el bot te lo pide.";

    // ==========================================================
    // === ESTADO Y LÓGICA DEL FLUJO (SIN CAMBIOS ESTRUCTURALES) ===
    // ==========================================================

    const mainMenuOptions = {
        'TIPO_RUTINAS': "Explorar Tipos de Rutina",
        'FUNCIONALIDAD': "Preguntar sobre la App (Crear, Editar, Recordatorios)",
        'ESTETICA': "Personalización y Diseño (Colores, Temas)",
        'AYUDA_GENERAL': "Soporte y Ayuda General (Login, Contacto)",
    };

    const mainFlow = {
        // --- 1. MENÚ PRINCIPAL ---
        'START': {
            // MENSAJE INICIAL MÁS CONVERSACIONAL Y DIRECTO
            message: "¡Hola! Soy **Dayly Bot**. Para ayudarte rápidamente, selecciona una opción principal:",
            options: mainMenuOptions
        },
        
        // --- 2. SUB-MENÚ: TIPOS DE RUTINAS ---
        'TIPO_RUTINAS': {
            message: "¿Sobre qué tipo de rutina te gustaría saber más o ir a su página?",
            options: {
                'RUTINA_MAÑANA': "Mañana / Noche 🌅",
                'RUTINA_ACTIVIDADES': "Estudio, Trabajo, Ejercicio, Limpieza 💪",
                'RUTINA_BIENESTAR': "Alimentación, Agua, Cuidado Personal 🍎",
                'RUTINA_MENTAL': "Descanso, Espiritual, Aprendizaje 🧠",
                'RUTINA_SOCIAL': "Familiar / Creativa 👨‍👩‍👧‍👦",
                'RUTINA_DIGITAL': "Digital / Finanzas 💸",
                'START': "⬅️ Volver al Menú Principal"
            }
        },

        // --- 2.1. NIVELES DE RUTINAS ESPECÍFICAS (con enlaces a HTML) ---
        'RUTINA_MAÑANA': {
            message: "Selecciona el momento del día que quieres organizar:",
            options: {
                'LINK_MATUTINA': { text: "Rutina Matutina 🌞", action: 'link', url: 'matutina.html' },
                'LINK_NOCTURNA': { text: "Rutina Nocturna 🌙", action: 'link', url: 'nocturna.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        'RUTINA_ACTIVIDADES': {
            message: "Perfecto, ¿cuál de estas actividades necesitas gestionar?",
            options: {
                'LINK_TRABAJO': { text: "Estudio o Trabajo 💼", action: 'link', url: 'trabajo.html' },
                'LINK_EJERCICIO': { text: "Ejercicio Físico 💪", action: 'link', url: 'ejercicio.html' },
                'LINK_LIMPIEZA': { text: "Limpieza del Hogar 🧹", action: 'link', url: 'limpieza.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        'RUTINA_BIENESTAR': {
            message: "¿Qué aspecto de tu bienestar quieres mejorar?",
            options: {
                'LINK_ALIMENTACION': { text: "Alimentación 🍎", action: 'link', url: 'alimentacion.html' },
                'LINK_AGUA': { text: "Tomar Agua 💧", action: 'link', url: 'agua.html' },
                'LINK_PERSONAL': { text: "Cuidado Personal 🧖", action: 'link', url: 'personal.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        'RUTINA_MENTAL': {
            message: "Enfoque mental y crecimiento interior. Selecciona el área:",
            options: {
                'LINK_DESCANSO': { text: "Descanso o Pausas ⏸️", action: 'link', url: 'descanso.html' },
                'LINK_ESPIRITUAL': { text: "Espiritual o Conexión Interior 🧘", action: 'link', url: 'espiritual.html' },
                'LINK_APRENDIZAJE': { text: "Aprendizaje Continuo 🧠", action: 'link', url: 'aprendizaje.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        'RUTINA_SOCIAL': {
            message: "¿Qué tipo de rutina social o creativa buscas?",
            options: {
                'LINK_FAMILIAR': { text: "Familiar o Convivencia 👨‍👩‍👧‍👦", action: 'link', url: 'familiar.html' },
                'LINK_CREATIVA': { text: "Creativa o Artística 🎨", action: 'link', url: 'creativa.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        'RUTINA_DIGITAL': {
            message: "Organiza tus recursos digitales y monetarios:",
            options: {
                'LINK_DIGITAL': { text: "Uso de Pantallas 📵", action: 'link', url: 'digital.html' },
                'LINK_FINANZAS': { text: "Ahorro o Finanzas 💸", action: 'link', url: 'finanzas.html' },
                'TIPO_RUTINAS': "⬅️ Volver a Tipos de Rutina"
            }
        },
        
        // --- 3. SUB-MENÚ: FUNCIONALIDAD ---
        'FUNCIONALIDAD': {
            message: "Selecciona el tema de la aplicación que te interesa:",
            options: {
                'CREAR_RUTINA_FAQ': "Creación y Configuración de Rutinas",
                'RECORDATORIOS_FAQ': "Recordatorios y Alertas",
                'CALENDARIO_FAQ': "Calendario y Sincronización",
                'BUSQUEDA_FAQ': "Búsqueda y Filtrado",
                'START': "⬅️ Volver al Menú Principal"
            }
        },
        'CREAR_RUTINA_FAQ': {
            message: "La creación es flexible. Puedes definir el nombre, los pasos, la **categoría** y la **frecuencia** (diaria, semanal, etc.).",
            options: {
                'FUNCIONALIDAD': "⬅️ Volver a Funcionalidades",
                'START': "🏠 Menú Principal"
            }
        },
        'RECORDATORIOS_FAQ': {
            message: "Dayly soporta recordatorios por **email** o **alertas internas**. Para notificaciones 'Push', revisa los permisos de tu navegador.",
            options: {
                'FUNCIONALIDAD': "⬅️ Volver a Funcionalidades",
                'START': "🏠 Menú Principal"
            }
        },
        'CALENDARIO_FAQ': {
            message: "El calendario te permite ver tu semana de un vistazo. La sincronización se realiza automáticamente en la nube (y localmente en modo offline).",
            options: {
                'FUNCIONALIDAD': "⬅️ Volver a Funcionalidades",
                'START': "🏠 Menú Principal"
            }
        },
        'BUSQUEDA_FAQ': {
            message: "Puedes usar la barra de búsqueda para filtrar rutinas por **nombre**, **categoría** o **estado**.",
            options: {
                'FUNCIONALIDAD': "⬅️ Volver a Funcionalidades",
                'START': "🏠 Menú Principal"
            }
        },
        
        // --- 4. SUB-MENÚ: ESTÉTICA Y DISEÑO ---
        'ESTETICA': {
            message: "¿Qué quieres personalizar?",
            options: {
                'COLORES_FAQ': "Temas y Colores Personalizados",
                'MODO_OSCURO_FAQ': "Modo Claro/Oscuro y Contraste",
                'DRAG_DROP_FAQ': "Reordenar Tareas (Drag & Drop)",
                'START': "⬅️ Volver al Menú Principal"
            }
        },
        'COLORES_FAQ': {
            message: "Puedes cambiar el color de acento principal (el morado) en la configuración de perfil. También puedes ajustar fuentes y espaciado.",
            options: {
                'ESTETICA': "⬅️ Volver a Estética",
                'START': "🏠 Menú Principal"
            }
        },
        'MODO_OSCURO_FAQ': {
            message: "El **Modo Oscuro** (el que ves ahora) y el **Modo Claro** se alternan con el botón en la barra de navegación. Esto mejora la accesibilidad visual.",
            options: {
                'ESTETICA': "⬅️ Volver a Estética",
                'START': "🏠 Menú Principal"
            }
        },
        'DRAG_DROP_FAQ': {
            message: "Sí, Dayly permite arrastrar y soltar (drag & drop) para reordenar los pasos de tus rutinas.",
            options: {
                'ESTETICA': "⬅️ Volver a Estética",
                'START': "🏠 Menú Principal"
            }
        },

        // --- 5. SUB-MENÚ: AYUDA GENERAL ---
        'AYUDA_GENERAL': {
            message: "¿Cuál es tu pregunta sobre el sistema o seguridad?",
            options: {
                'LOGIN_FAQ': "Problemas con Registro o Inicio de Sesión",
                'SEGURIDAD_FAQ': "Seguridad y Protección de Datos",
                'CONTACTO_FAQ': "Contactar a Soporte Humano",
                'START': "⬅️ Volver al Menú Principal"
            }
        },
        'LOGIN_FAQ': {
            message: "Puedes registrarte con **correo** o **Google**. Si olvidaste la contraseña, usa el enlace 'Olvidé mi contraseña' en la página de Login.",
            options: {
                'AYUDA_GENERAL': "⬅️ Volver a Ayuda General",
                'START': "🏠 Menú Principal"
            }
        },
        'SEGURIDAD_FAQ': {
            message: "Dayly usa **cifrado** para proteger tus contraseñas y asegurar tus datos de rutina en la nube.",
            options: {
                'AYUDA_GENERAL': "⬅️ Volver a Ayuda General",
                'START': "🏠 Menú Principal"
            }
        },
        'CONTACTO_FAQ': {
            message: "Para contactar a un agente de soporte, usa el enlace de **Contacto** en el pie de página. ¡Estamos listos para ayudarte!",
            options: {
                'AYUDA_GENERAL': "⬅️ Volver a Ayuda General",
                'START': "🏠 Menú Principal"
            }
        },
    };

    let currentStep = 'START';

    // (El resto de las funciones renderChatStep, handleOptionClick, appendMessage se mantienen igual)
    
    const renderChatStep = (stepKey) => {
        const step = mainFlow[stepKey];
        if (!step) {
            renderChatStep('START');
            return;
        }
        
        appendMessage('bot', step.message, false);

        const buttonContainer = document.createElement('div');
        buttonContainer.classList.add('chatbot-options-container');

        for (const key in step.options) {
            const option = step.options[key];
            const button = document.createElement('button');
            button.classList.add('chatbot-option-btn');

            let buttonText = typeof option === 'string' ? option : option.text;
            button.innerHTML = buttonText;

            button.addEventListener('click', () => handleOptionClick(key, option));
            buttonContainer.appendChild(button);
        }

        chatbotMessages.appendChild(buttonContainer);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        
        currentStep = stepKey;
    };

    const handleOptionClick = (nextStepKey, optionValue) => {
        const option = mainFlow[currentStep].options[nextStepKey];
        
        const containers = chatbotMessages.querySelectorAll('.chatbot-options-container');
        containers.forEach(container => container.remove());
        
        let userMessage = typeof optionValue === 'string' ? optionValue : optionValue.text;
        appendMessage('user', userMessage, true);

        if (typeof option === 'object' && option.action === 'link') {
            appendMessage('bot', `De acuerdo, te redirijo a la página de **${option.text.replace(/<.*?>/g, '')}**. ¡Mucha suerte!`);
            setTimeout(() => {
                window.location.href = option.url;
            }, 1500);
        } else {
            renderChatStep(nextStepKey);
        }
    };

    const appendMessage = (sender, text, isSelection) => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${sender}-message`);

        const textElement = document.createElement('div');
        textElement.classList.add('message-text');
        
        let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        textElement.innerHTML = formattedText;
        
        if (isSelection) {
             messageElement.classList.add('user-selection');
        }

        messageElement.appendChild(textElement);
        chatbotMessages.appendChild(messageElement);

        if (!isSelection) {
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
    };

    // Inicializar el chatbot
    renderChatStep('START');
    
    // Deshabilitar la entrada de texto
    chatbotInput.disabled = true;
    chatbotInput.value = '';
    chatbotSendBtn.disabled = true;
});