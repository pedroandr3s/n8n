// ===================================
// n8n Academy - Main Application
// Interactive learning platform
// ===================================

// ==================
// Navigation
// ==================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Active navigation highlighting
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));
});

// ==================
// Module Modal
// ==================

function openModule(moduleKey) {
    const module = modulesContent[moduleKey];
    if (!module) {
        showToast('error', 'Error', 'Módulo no encontrado');
        return;
    }

    const modal = document.getElementById('moduleModal');
    const content = document.getElementById('moduleContent');

    content.innerHTML = `
        <div class="module-header">
            <div class="module-icon ${module.icon}">
                ${getModuleIconSVG(moduleKey)}
            </div>
            <div class="module-header-content">
                <h2>${module.title}</h2>
                <p>${module.description}</p>
            </div>
        </div>
        <div class="module-body">
            ${module.content}
        </div>
        <div class="module-actions">
            <button class="btn-workflow" onclick="downloadWorkflow('${module.workflowKey}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Descargar Workflow JSON
            </button>
            <button class="btn-try" onclick="closeModal(); scrollToSection('playground');">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Probar en Playground
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('moduleModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

function getModuleIconSVG(moduleKey) {
    const icons = {
        webhook: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="2"/><path d="M24 14v10l7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="currentColor"/></svg>`,
        http: `<svg viewBox="0 0 48 48" fill="none"><path d="M8 24h32M24 8v32" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="8" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="24" r="16" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/></svg>`,
        sheets: `<svg viewBox="0 0 48 48" fill="none"><rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" stroke-width="2"/><path d="M8 18h32M8 28h32M18 8v32M28 8v32" stroke="currentColor" stroke-width="2"/></svg>`,
        drive: `<svg viewBox="0 0 48 48" fill="none"><path d="M16 8l16 0 8 14-8 14H16l-8-14 8-14z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 22h32M24 8v28" stroke="currentColor" stroke-width="2"/></svg>`,
        set: `<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="14" width="28" height="6" rx="2" stroke="currentColor" stroke-width="2"/><rect x="10" y="28" width="28" height="6" rx="2" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="17" r="2" fill="currentColor"/><circle cx="30" cy="31" r="2" fill="currentColor"/></svg>`,
        if: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 8v8M24 32v8M24 16l-12 8 12 8 12-8-12-8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 24H4M44 24h-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        code: `<svg viewBox="0 0 48 48" fill="none"><path d="M16 14l-8 10 8 10M32 14l8 10-8 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 10l-8 28" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        merge: `<svg viewBox="0 0 48 48" fill="none"><circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="36" r="6" stroke="currentColor" stroke-width="2"/><circle cx="36" cy="24" r="6" stroke="currentColor" stroke-width="2"/><path d="M18 12h6l6 12M18 36h6l6-12" stroke="currentColor" stroke-width="2"/></svg>`
    };
    return icons[moduleKey] || '';
}

// ==================
// Playground
// ==================

// Tab switching
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.editor-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabName}Tab`).classList.add('active');
        });
    });
});

function formatJSON() {
    const textarea = document.getElementById('jsonBody');
    try {
        const parsed = JSON.parse(textarea.value);
        textarea.value = JSON.stringify(parsed, null, 2);
        showToast('success', '¡Listo!', 'JSON formateado correctamente');
    } catch (e) {
        showToast('error', 'Error', 'JSON inválido: ' + e.message);
    }
}

function loadSampleData() {
    const samples = [
        {
            nombre: "Juan Pérez",
            email: "juan@ejemplo.com",
            mensaje: "Prueba desde n8n Academy",
            tipo: "consulta",
            timestamp: new Date().toISOString()
        },
        {
            nombre: "María García",
            email: "maria@test.com",
            mensaje: "Solicitud de información",
            tipo: "pedido",
            monto: 15000
        },
        {
            nombre: "Carlos López",
            email: "carlos@empresa.cl",
            mensaje: "Urgente: revisar cotización",
            tipo: "urgente",
            prioridad: "alta"
        }
    ];
    
    const randomSample = samples[Math.floor(Math.random() * samples.length)];
    document.getElementById('jsonBody').value = JSON.stringify(randomSample, null, 2);
    showToast('info', 'Datos cargados', 'Ejemplo de datos listo para enviar');
}

async function sendWebhook() {
    const webhookUrl = document.getElementById('webhookUrl').value.trim();
    const method = document.getElementById('httpMethod').value;
    const bodyText = document.getElementById('jsonBody').value;
    const headersText = document.getElementById('headersBody').value;
    
    // Validation
    if (!webhookUrl) {
        showToast('error', 'Error', 'Por favor ingresa la URL del webhook');
        return;
    }
    
    let body, headers;
    try {
        body = JSON.parse(bodyText);
    } catch (e) {
        showToast('error', 'Error', 'El Body JSON es inválido');
        return;
    }
    
    try {
        headers = JSON.parse(headersText);
    } catch (e) {
        showToast('error', 'Error', 'Los Headers JSON son inválidos');
        return;
    }
    
    // Update status
    const statusEl = document.getElementById('responseStatus');
    const responseBody = document.getElementById('responseBody');
    
    statusEl.textContent = 'Enviando...';
    statusEl.className = 'response-status pending';
    responseBody.innerHTML = '<span class="placeholder">Esperando respuesta...</span>';
    
    try {
        const startTime = Date.now();
        
        const fetchOptions = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            },
            mode: 'cors'
        };
        
        // Only add body for methods that support it
        if (['POST', 'PUT', 'PATCH'].includes(method)) {
            fetchOptions.body = JSON.stringify(body);
        }
        
        const response = await fetch(webhookUrl, fetchOptions);
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        let responseData;
        const contentType = response.headers.get('content-type');
        
        if (contentType && contentType.includes('application/json')) {
            responseData = await response.json();
        } else {
            responseData = await response.text();
        }
        
        // Update UI
        statusEl.textContent = `${response.status} ${response.statusText} (${duration}ms)`;
        statusEl.className = `response-status ${response.ok ? 'success' : 'error'}`;
        
        if (typeof responseData === 'object') {
            responseBody.textContent = JSON.stringify(responseData, null, 2);
        } else {
            responseBody.textContent = responseData;
        }
        
        showToast(
            response.ok ? 'success' : 'error',
            response.ok ? '¡Éxito!' : 'Error',
            `Respuesta ${response.status} en ${duration}ms`
        );
        
    } catch (error) {
        statusEl.textContent = 'Error CORS';
        statusEl.className = 'response-status error';
        
        const isCorsError = error.message.includes('CORS') || 
                           error.message.includes('Failed to fetch') ||
                           error.message.includes('NetworkError');
        
        if (isCorsError) {
            responseBody.innerHTML = `<span style="color: var(--accent-orange);">⚠️ Error de CORS detectado</span>

<strong>El webhook no tiene headers CORS configurados.</strong>

<span style="color: var(--accent-green);">✅ Soluciones:</span>

<strong>1. Importa el workflow con CORS:</strong>
   Descarga "webhook-cors.json" de la sección Recursos
   e impórtalo en n8n. Este workflow maneja automáticamente
   las peticiones preflight OPTIONS.

<strong>2. Usa curl o Postman:</strong>
   Estas herramientas no tienen restricciones CORS.

<strong>3. Prueba desde n8n:</strong>
   Ejecuta el workflow en modo Test desde la interfaz de n8n.

<strong>4. Comando curl para probar:</strong>
<code style="background: var(--bg-tertiary); padding: 8px; border-radius: 4px; display: block; margin-top: 8px;">curl -X ${method} "${webhookUrl}" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(body)}'</code>`;
        } else {
            responseBody.textContent = `Error: ${error.message}\n\nPosibles causas:\n- URL incorrecta\n- El webhook no está activo\n- El servidor no responde`;
        }
        
        showToast('error', 'Error de conexión', isCorsError ? 'Problema de CORS - ver instrucciones' : error.message);
    }
}

// Function to copy curl command
function copyCurlCommand() {
    const webhookUrl = document.getElementById('webhookUrl').value.trim();
    const method = document.getElementById('httpMethod').value;
    const bodyText = document.getElementById('jsonBody').value;
    
    const curl = `curl -X ${method} "${webhookUrl}" -H "Content-Type: application/json" -d '${bodyText.replace(/\n/g, '')}'`;
    
    navigator.clipboard.writeText(curl).then(() => {
        showToast('success', '¡Copiado!', 'Comando curl copiado al portapapeles');
    });
}

// ==================
// Workflow Downloads
// ==================

function downloadWorkflow(workflowKey) {
    const workflow = workflows[workflowKey];
    
    if (!workflow) {
        showToast('error', 'Error', 'Workflow no encontrado');
        return;
    }
    
    const filename = `n8n-academy-${workflowKey}.json`;
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast('success', '¡Descargado!', `Workflow "${workflow.name}" listo para importar en n8n`);
}

// ==================
// Toast Notifications
// ==================

function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => {
            container.removeChild(toast);
        }, 300);
    }, 4000);
}

// ==================
// Copy Code Function
// ==================

function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const pre = codeBlock.querySelector('pre');
    const code = pre.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '¡Copiado!';
        button.style.background = 'var(--accent-green)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 2000);
    }).catch(err => {
        showToast('error', 'Error', 'No se pudo copiar al portapapeles');
    });
}

// ==================
// Module Card Animations
// ==================

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.module-card, .resource-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// ==================
// Keyboard Shortcuts
// ==================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to send webhook
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const playgroundSection = document.getElementById('playground');
        const rect = playgroundSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            sendWebhook();
        }
    }
});

// ==================
// Initialize
// ==================

console.log(`
╔═══════════════════════════════════════╗
║         n8n Academy Loaded!           ║
║   Aprende automatización visual       ║
╚═══════════════════════════════════════╝
`);
