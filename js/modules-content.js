// ===================================
// n8n Academy - Module Content
// Educational content for each module
// ===================================

const modulesContent = {
    webhook: {
        title: "Webhook Trigger",
        icon: "webhook-icon",
        description: "El punto de entrada más versátil para tus workflows. Aprende a recibir datos de cualquier fuente externa y procesarlos automáticamente.",
        content: `
            <h3>¿Qué es un Webhook?</h3>
            <p>Un webhook es como una "puerta de entrada" que permite que aplicaciones externas envíen datos a tu workflow de n8n. Cuando alguien o algo hace una petición HTTP a la URL del webhook, tu workflow se activa automáticamente.</p>
            
            <p>Es el nodo trigger más flexible porque puede recibir datos de cualquier fuente que pueda hacer peticiones HTTP: formularios web, otras aplicaciones, scripts, dispositivos IoT, etc.</p>
            
            <h3>Configuración Básica</h3>
            <ol>
                <li><strong>HTTP Method:</strong> Define qué tipo de peticiones acepta (GET, POST, PUT, DELETE)</li>
                <li><strong>Path:</strong> La ruta única de tu webhook (ej: /mi-webhook)</li>
                <li><strong>Authentication:</strong> Opcional - puedes proteger tu webhook con credenciales</li>
                <li><strong>Response Mode:</strong> Cómo y cuándo responder al cliente</li>
            </ol>
            
            <h3>Modos de Respuesta</h3>
            <p>El webhook tiene varios modos de respuesta importantes:</p>
            <ul>
                <li><strong>Immediately:</strong> Responde al instante sin esperar que el workflow termine</li>
                <li><strong>When Last Node Finishes:</strong> Espera a que todo el workflow complete</li>
                <li><strong>Using 'Respond to Webhook' Node:</strong> Te da control total sobre la respuesta</li>
            </ul>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Ejemplo de petición POST</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>// JavaScript - Enviar datos al webhook
fetch('https://tu-n8n.com/webhook/mi-webhook', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        nombre: 'Juan',
        email: 'juan@ejemplo.com',
        mensaje: 'Hola desde mi aplicación'
    })
})
.then(response => response.json())
.then(data => console.log(data));</pre>
            </div>
            
            <h3>Datos que Recibes</h3>
            <p>Cuando llega una petición, el webhook captura:</p>
            <ul>
                <li><code>body</code> - El cuerpo de la petición (JSON, form-data, etc.)</li>
                <li><code>headers</code> - Los headers HTTP enviados</li>
                <li><code>query</code> - Parámetros de la URL (?param=valor)</li>
                <li><code>params</code> - Parámetros de ruta si usas wildcards</li>
            </ul>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Usa el modo "Test URL" durante el desarrollo para probar sin activar el workflow completo. La URL de producción solo funciona cuando el workflow está activo.</p>
            </div>
            
            <h3>Casos de Uso Comunes</h3>
            <ul>
                <li>Recibir datos de formularios web</li>
                <li>Integraciones con servicios que no tienen nodo nativo en n8n</li>
                <li>Webhooks de GitHub, Stripe, o cualquier servicio</li>
                <li>Recibir datos de dispositivos IoT</li>
                <li>APIs personalizadas para tus aplicaciones</li>
            </ul>
            
            <div class="warning-box">
                <h4>⚠️ Importante</h4>
                <p>Nunca expongas webhooks sin autenticación que procesen datos sensibles o ejecuten acciones críticas. Usa siempre algún método de validación.</p>
            </div>
        `,
        workflowKey: 'webhook-basico'
    },
    
    http: {
        title: "HTTP Request",
        icon: "http-icon",
        description: "Conecta con cualquier API del mundo. El nodo más versátil para obtener y enviar datos a servicios externos.",
        content: `
            <h3>¿Qué es HTTP Request?</h3>
            <p>El nodo HTTP Request te permite hacer peticiones a cualquier API o servicio web. Es tu puerta al mundo exterior: puedes obtener datos, enviar información, actualizar registros, eliminar recursos.</p>
            
            <h3>Métodos HTTP</h3>
            <ul>
                <li><strong>GET:</strong> Obtener datos (no envía body)</li>
                <li><strong>POST:</strong> Crear nuevos recursos</li>
                <li><strong>PUT:</strong> Actualizar recursos completos</li>
                <li><strong>PATCH:</strong> Actualizar parcialmente</li>
                <li><strong>DELETE:</strong> Eliminar recursos</li>
            </ul>
            
            <h3>Autenticación</h3>
            <p>n8n soporta múltiples métodos:</p>
            <ul>
                <li><strong>None:</strong> Sin autenticación</li>
                <li><strong>Basic Auth:</strong> Usuario y contraseña</li>
                <li><strong>Header Auth:</strong> Token en header personalizado</li>
                <li><strong>OAuth2:</strong> Para APIs modernas</li>
            </ul>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Ejemplo: POST con Body JSON</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>{
    "titulo": "Mi nuevo post",
    "contenido": "{{ $json.mensaje }}",
    "autor": {
        "nombre": "{{ $json.nombre }}",
        "email": "{{ $json.email }}"
    }
}</pre>
            </div>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Usa "Split Into Items" cuando la API devuelve un array y quieres procesar cada elemento por separado.</p>
            </div>
            
            <h3>Manejo de Errores</h3>
            <ul>
                <li><strong>Throw Error:</strong> Detiene el workflow</li>
                <li><strong>Continue On Fail:</strong> Continúa con error</li>
            </ul>
        `,
        workflowKey: 'api-integration'
    },
    
    sheets: {
        title: "Google Sheets",
        icon: "sheets-icon",
        description: "Lee, escribe y actualiza hojas de cálculo de Google automáticamente.",
        content: `
            <h3>¿Por qué Google Sheets?</h3>
            <p>Google Sheets es una de las integraciones más populares porque permite usar hojas de cálculo como una base de datos simple y accesible.</p>
            
            <h3>Operaciones Disponibles</h3>
            
            <h4>📖 Leer Datos (Read)</h4>
            <ul>
                <li><strong>Read All:</strong> Todas las filas</li>
                <li><strong>Read by Range:</strong> Un rango específico (A1:D10)</li>
            </ul>
            
            <h4>✍️ Escribir Datos (Append)</h4>
            <p>Agrega nuevas filas al final:</p>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Mapeo de columnas</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>{
    "Nombre": "{{ $json.nombre }}",
    "Email": "{{ $json.email }}",
    "Fecha": "{{ $now.format('yyyy-MM-dd HH:mm') }}"
}</pre>
            </div>
            
            <h4>🔄 Actualizar (Update)</h4>
            <p>Modifica filas existentes basándose en una columna clave.</p>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Usa "Data Location Defined in 'From List'" para detectar automáticamente los headers.</p>
            </div>
            
            <h3>Casos de Uso</h3>
            <ul>
                <li>Guardar leads de formularios</li>
                <li>Registrar logs de actividad</li>
                <li>Crear reportes automáticos</li>
            </ul>
        `,
        workflowKey: 'webhook-sheets'
    },
    
    drive: {
        title: "Google Drive",
        icon: "drive-icon",
        description: "Gestiona archivos en Google Drive: sube, descarga, organiza y comparte.",
        content: `
            <h3>Gestión de Archivos Automatizada</h3>
            <p>El nodo de Google Drive te permite automatizar la gestión de archivos.</p>
            
            <h3>Operaciones Principales</h3>
            
            <h4>📤 Subir Archivos</h4>
            <ul>
                <li>Desde datos binarios</li>
                <li>A carpeta específica</li>
                <li>Con nombre personalizado</li>
            </ul>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Nombre dinámico</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>{{ 'reporte_' + $now.format('yyyy-MM-dd') + '.pdf' }}</pre>
            </div>
            
            <h4>📁 Crear Carpetas</h4>
            <p>Organiza automáticamente creando estructuras.</p>
            
            <h4>🔗 Compartir Archivos</h4>
            <p>Configura permisos automáticamente.</p>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Combina con "Loop Over Items" para procesar múltiples archivos.</p>
            </div>
        `,
        workflowKey: 'drive-manager'
    },
    
    set: {
        title: "Set / Edit Fields",
        icon: "set-icon",
        description: "Transforma y estructura tus datos para prepararlos antes de enviarlos.",
        content: `
            <h3>Transformación de Datos</h3>
            <p>El nodo Set te permite modificar, crear, eliminar y reestructurar los datos.</p>
            
            <h3>Expresiones Útiles</h3>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Expresiones comunes</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>// Texto
{{ $json.texto.toUpperCase() }}
{{ $json.texto.trim() }}

// Números
{{ $json.precio * 1.19 }}  // Agregar IVA

// Fechas
{{ $now.plus({ days: 7 }).toISO() }}

// Condiciones
{{ $json.monto > 1000 ? 'premium' : 'standard' }}</pre>
            </div>
            
            <h3>Opciones</h3>
            <ul>
                <li><strong>Keep Only Set:</strong> Solo mantiene campos definidos</li>
                <li><strong>Include Other Fields:</strong> Mantiene existentes + nuevos</li>
            </ul>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Usa "Keep Only Set" para limpiar datos sensibles antes de enviarlos.</p>
            </div>
        `,
        workflowKey: 'webhook-basico'
    },
    
    if: {
        title: "IF / Switch",
        icon: "if-icon",
        description: "Crea lógica condicional en tus workflows. Divide el flujo según condiciones.",
        content: `
            <h3>Lógica Condicional</h3>
            <p>Los nodos IF y Switch crean ramificaciones en tu workflow.</p>
            
            <h3>Nodo IF</h3>
            <p>Dos salidas: True y False.</p>
            
            <h4>Tipos de Condiciones</h4>
            <ul>
                <li><strong>String:</strong> Igual, contiene, regex</li>
                <li><strong>Number:</strong> Mayor, menor, entre</li>
                <li><strong>Boolean:</strong> Es true/false</li>
            </ul>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Ejemplos</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>// Email contiene dominio
{{ $json.email }}.contains('@empresa.com')

// Monto mayor a umbral
{{ $json.monto }} > 10000

// Combinación
{{ $json.tipo === 'premium' && $json.monto > 5000 }}</pre>
            </div>
            
            <h3>Nodo Switch</h3>
            <p>Múltiples salidas para varios casos.</p>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Siempre define un caso "fallback" para datos inesperados.</p>
            </div>
        `,
        workflowKey: 'conditional-flow'
    },
    
    code: {
        title: "Code Node",
        icon: "code-icon",
        description: "Escribe JavaScript personalizado para lógica avanzada.",
        content: `
            <h3>JavaScript en n8n</h3>
            <p>El nodo Code permite JavaScript personalizado para lógica compleja.</p>
            
            <h3>Modos de Ejecución</h3>
            
            <h4>Run Once for All Items</h4>
            <div class="code-block">
                <div class="code-block-header">
                    <span>Procesar todos</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>const items = $input.all();
const total = items.reduce((sum, item) => {
    return sum + item.json.monto;
}, 0);

return [{
    json: {
        totalItems: items.length,
        sumaTotal: total
    }
}];</pre>
            </div>
            
            <h4>Run Once for Each Item</h4>
            <div class="code-block">
                <div class="code-block-header">
                    <span>Procesar cada uno</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>const item = $input.item;
return {
    json: {
        ...item.json,
        procesado: true,
        timestamp: new Date().toISOString()
    }
};</pre>
            </div>
            
            <h3>Variables Disponibles</h3>
            <ul>
                <li><code>$input.all()</code> - Todos los items</li>
                <li><code>$input.item</code> - Item actual</li>
                <li><code>$now</code> - DateTime actual</li>
                <li><code>$('Nodo').all()</code> - Items de otro nodo</li>
            </ul>
        `,
        workflowKey: 'complete-workflow'
    },
    
    merge: {
        title: "Merge / Join",
        icon: "merge-icon",
        description: "Combina datos de múltiples fuentes en un solo flujo.",
        content: `
            <h3>Combinando Datos</h3>
            <p>El nodo Merge combina datos de múltiples ramas del workflow.</p>
            
            <h3>Modos de Merge</h3>
            
            <h4>Append</h4>
            <p>Une todos los items en una lista.</p>
            
            <h4>Merge by Position</h4>
            <p>Combina por posición en la lista.</p>
            
            <h4>Merge by Key</h4>
            <p>Como un JOIN en SQL:</p>
            
            <div class="code-block">
                <div class="code-block-header">
                    <span>Inner Join</span>
                    <button class="btn-copy" onclick="copyCode(this)">Copiar</button>
                </div>
                <pre>// Usuarios: [{id: 1, nombre: "Juan"}]
// Pedidos: [{userId: 1, producto: "Laptop"}]
// Key: id = userId
// Resultado: [{id: 1, nombre: "Juan", producto: "Laptop"}]</pre>
            </div>
            
            <h3>Tipos de Join</h3>
            <ul>
                <li><strong>Inner:</strong> Solo coincidencias</li>
                <li><strong>Left:</strong> Todos de entrada 1</li>
                <li><strong>Outer:</strong> Todos de ambas</li>
            </ul>
            
            <div class="tip-box">
                <h4>💡 Tip Pro</h4>
                <p>Usa "Wait for Both Inputs" cuando necesitas datos de ambas ramas.</p>
            </div>
        `,
        workflowKey: 'complete-workflow'
    }
};
