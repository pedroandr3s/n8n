// ===================================
// n8n Academy - Workflow Definitions
// ===================================

const workflows = {
    'webhook-basico': {
        name: "Academia n8n - Webhook Básico",
        nodes: [
            { parameters: { httpMethod: "POST", path: "academia-webhook", responseMode: "responseNode", options: {} },
              id: "webhook-1", name: "Webhook Trigger", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [
                { id: "s1", name: "mensaje", value: "={{ 'Hola ' + $json.body.nombre }}", type: "string" },
                { id: "s2", name: "email", value: "={{ $json.body.email.toLowerCase() }}", type: "string" },
                { id: "s3", name: "fecha", value: "={{ $now.toISO() }}", type: "string" }
              ]}, options: {} },
              id: "set-1", name: "Procesar", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [470, 300] },
            { parameters: { respondWith: "json", responseBody: "={{ { success: true, data: $json } }}", options: { responseCode: 200 } },
              id: "respond-1", name: "Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [690, 300] }
        ],
        connections: {
            "Webhook Trigger": { main: [[{ node: "Procesar", type: "main", index: 0 }]] },
            "Procesar": { main: [[{ node: "Responder", type: "main", index: 0 }]] }
        }
    },

    'webhook-sheets': {
        name: "Academia n8n - Webhook a Google Sheets",
        nodes: [
            { parameters: { httpMethod: "POST", path: "guardar-sheets", responseMode: "responseNode" },
              id: "wh1", name: "Webhook", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [
                { id: "p1", name: "Nombre", value: "={{ $json.body.nombre }}", type: "string" },
                { id: "p2", name: "Email", value: "={{ $json.body.email }}", type: "string" },
                { id: "p3", name: "Fecha", value: "={{ $now.format('dd/MM/yyyy HH:mm') }}", type: "string" }
              ]} },
              id: "prep", name: "Preparar", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [470, 300] },
            { parameters: { operation: "append", documentId: { value: "TU_DOCUMENT_ID" }, sheetName: { value: "Hoja1" } },
              id: "sheets", name: "Google Sheets", type: "n8n-nodes-base.googleSheets", typeVersion: 4.5, position: [690, 300] },
            { parameters: { respondWith: "json", responseBody: "={{ { success: true } }}" },
              id: "resp", name: "Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [910, 300] }
        ],
        connections: {
            "Webhook": { main: [[{ node: "Preparar", type: "main", index: 0 }]] },
            "Preparar": { main: [[{ node: "Google Sheets", type: "main", index: 0 }]] },
            "Google Sheets": { main: [[{ node: "Responder", type: "main", index: 0 }]] }
        }
    },

    'drive-manager': {
        name: "Academia n8n - Google Drive",
        nodes: [
            { parameters: { httpMethod: "POST", path: "drive-manager", responseMode: "responseNode" },
              id: "wh", name: "Webhook", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 300] },
            { parameters: { conditions: { conditions: [{ leftValue: "={{ $json.body.accion }}", rightValue: "crear", operator: { operation: "equals" } }] } },
              id: "if1", name: "¿Crear?", type: "n8n-nodes-base.if", typeVersion: 2.2, position: [470, 300] },
            { parameters: { operation: "createFolder", folderName: "={{ $json.body.nombre || 'Nueva-' + $now.format('yyyy-MM-dd') }}" },
              id: "crear", name: "Crear Carpeta", type: "n8n-nodes-base.googleDrive", typeVersion: 3, position: [700, 200] },
            { parameters: { operation: "list", limit: 10 },
              id: "listar", name: "Listar", type: "n8n-nodes-base.googleDrive", typeVersion: 3, position: [700, 400] },
            { parameters: { respondWith: "json", responseBody: "={{ { success: true, data: $json } }}" },
              id: "resp", name: "Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [920, 300] }
        ],
        connections: {
            "Webhook": { main: [[{ node: "¿Crear?", type: "main", index: 0 }]] },
            "¿Crear?": { main: [[{ node: "Crear Carpeta", type: "main", index: 0 }], [{ node: "Listar", type: "main", index: 0 }]] },
            "Crear Carpeta": { main: [[{ node: "Responder", type: "main", index: 0 }]] },
            "Listar": { main: [[{ node: "Responder", type: "main", index: 0 }]] }
        }
    },

    'conditional-flow': {
        name: "Academia n8n - Flujo Condicional",
        nodes: [
            { parameters: { httpMethod: "POST", path: "conditional", responseMode: "responseNode" },
              id: "wh", name: "Webhook", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 350] },
            { parameters: { rules: { values: [
                { conditions: { conditions: [{ leftValue: "={{ $json.body.tipo }}", rightValue: "urgente", operator: { operation: "equals" } }] }, outputKey: "Urgente" },
                { conditions: { conditions: [{ leftValue: "={{ $json.body.tipo }}", rightValue: "normal", operator: { operation: "equals" } }] }, outputKey: "Normal" }
              ]}, options: { fallbackOutput: "extra" } },
              id: "switch", name: "Switch", type: "n8n-nodes-base.switch", typeVersion: 3.2, position: [470, 350] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "u1", name: "prioridad", value: "🔴 URGENTE", type: "string" }] } },
              id: "urg", name: "Urgente", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [700, 200] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "n1", name: "prioridad", value: "🟡 NORMAL", type: "string" }] } },
              id: "nor", name: "Normal", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [700, 350] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "o1", name: "prioridad", value: "⚪ OTRO", type: "string" }] } },
              id: "otr", name: "Otro", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [700, 500] },
            { parameters: { mode: "append" }, id: "merge", name: "Merge", type: "n8n-nodes-base.merge", typeVersion: 3, position: [920, 350] },
            { parameters: { respondWith: "json", responseBody: "={{ { clasificacion: $json } }}" },
              id: "resp", name: "Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [1140, 350] }
        ],
        connections: {
            "Webhook": { main: [[{ node: "Switch", type: "main", index: 0 }]] },
            "Switch": { main: [[{ node: "Urgente", type: "main", index: 0 }], [{ node: "Normal", type: "main", index: 0 }], [{ node: "Otro", type: "main", index: 0 }]] },
            "Urgente": { main: [[{ node: "Merge", type: "main", index: 0 }]] },
            "Normal": { main: [[{ node: "Merge", type: "main", index: 0 }]] },
            "Otro": { main: [[{ node: "Merge", type: "main", index: 0 }]] },
            "Merge": { main: [[{ node: "Responder", type: "main", index: 0 }]] }
        }
    },

    'api-integration': {
        name: "Academia n8n - API Integration",
        nodes: [
            { parameters: { httpMethod: "POST", path: "api-test", responseMode: "responseNode" },
              id: "wh", name: "Webhook", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 300] },
            { parameters: { method: "GET", url: "https://jsonplaceholder.typicode.com/posts/{{ $json.body.id || 1 }}", options: { timeout: 10000 } },
              id: "http", name: "HTTP Request", type: "n8n-nodes-base.httpRequest", typeVersion: 4.2, position: [470, 300], onError: "continueErrorOutput" },
            { parameters: { conditions: { conditions: [{ leftValue: "={{ $json.id }}", rightValue: "", operator: { operation: "exists" } }] } },
              id: "if", name: "¿Éxito?", type: "n8n-nodes-base.if", typeVersion: 2.2, position: [690, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "ok", name: "status", value: "success", type: "string" }] } },
              id: "ok", name: "OK", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [910, 200] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "er", name: "status", value: "error", type: "string" }] } },
              id: "err", name: "Error", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [910, 400] },
            { parameters: { mode: "append" }, id: "merge", name: "Merge", type: "n8n-nodes-base.merge", typeVersion: 3, position: [1130, 300] },
            { parameters: { respondWith: "json", responseBody: "={{ $json }}" },
              id: "resp", name: "Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [1350, 300] }
        ],
        connections: {
            "Webhook": { main: [[{ node: "HTTP Request", type: "main", index: 0 }]] },
            "HTTP Request": { main: [[{ node: "¿Éxito?", type: "main", index: 0 }], [{ node: "Error", type: "main", index: 0 }]] },
            "¿Éxito?": { main: [[{ node: "OK", type: "main", index: 0 }], [{ node: "Error", type: "main", index: 0 }]] },
            "OK": { main: [[{ node: "Merge", type: "main", index: 0 }]] },
            "Error": { main: [[{ node: "Merge", type: "main", index: 1 }]] },
            "Merge": { main: [[{ node: "Responder", type: "main", index: 0 }]] }
        }
    },

    'complete-workflow': {
        name: "Academia n8n - Proyecto Completo",
        nodes: [
            { parameters: { httpMethod: "POST", path: "proyecto-completo", responseMode: "responseNode" },
              id: "wh", name: "🚀 Entrada", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 400] },
            { parameters: { jsCode: `const body = $input.item.json.body || {};
const errores = [];
if (!body.nombre) errores.push('Nombre requerido');
if (!body.email) errores.push('Email requerido');
if (body.email && !body.email.includes('@')) errores.push('Email inválido');
return { json: { ...body, email_limpio: body.email?.toLowerCase().trim(), timestamp: new Date().toISOString(), id: 'REQ-' + Date.now(), valido: errores.length === 0, errores }};` },
              id: "code", name: "📝 Validar", type: "n8n-nodes-base.code", typeVersion: 2, position: [470, 400] },
            { parameters: { conditions: { conditions: [{ leftValue: "={{ $json.valido }}", rightValue: true, operator: { type: "boolean", operation: "equals" } }] } },
              id: "if", name: "✅ ¿Válido?", type: "n8n-nodes-base.if", typeVersion: 2.2, position: [690, 400] },
            { parameters: { rules: { values: [
                { conditions: { conditions: [{ leftValue: "={{ $json.tipo }}", rightValue: "consulta", operator: { operation: "equals" } }] }, outputKey: "Consulta" },
                { conditions: { conditions: [{ leftValue: "={{ $json.tipo }}", rightValue: "pedido", operator: { operation: "equals" } }] }, outputKey: "Pedido" }
              ]}, options: { fallbackOutput: "extra" } },
              id: "sw", name: "🔀 Tipo", type: "n8n-nodes-base.switch", typeVersion: 3.2, position: [910, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "c", name: "cat", value: "CONSULTA", type: "string" }, { id: "d", name: "dept", value: "Soporte", type: "string" }] } },
              id: "cons", name: "💬 Consulta", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [1130, 150] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "c", name: "cat", value: "PEDIDO", type: "string" }, { id: "d", name: "dept", value: "Ventas", type: "string" }] } },
              id: "ped", name: "🛒 Pedido", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [1130, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "c", name: "cat", value: "GENERAL", type: "string" }, { id: "d", name: "dept", value: "Recepción", type: "string" }] } },
              id: "otr", name: "📋 Otro", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [1130, 450] },
            { parameters: { mode: "append" }, id: "m1", name: "🔗 Unir Tipos", type: "n8n-nodes-base.merge", typeVersion: 3, position: [1350, 300] },
            { parameters: { jsCode: `const d = $('📝 Validar').item.json;
return { json: { success: true, ticket: { id: d.id, categoria: $input.item.json.cat, departamento: $input.item.json.dept }, solicitante: { nombre: d.nombre, email: d.email_limpio }, creado: d.timestamp }};` },
              id: "resp_ok", name: "✨ Respuesta OK", type: "n8n-nodes-base.code", typeVersion: 2, position: [1570, 300] },
            { parameters: { mode: "manual", assignments: { assignments: [{ id: "e1", name: "success", value: false, type: "boolean" }, { id: "e2", name: "errores", value: "={{ $json.errores }}", type: "object" }] } },
              id: "err", name: "❌ Error", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [910, 550] },
            { parameters: { mode: "append" }, id: "m2", name: "🔗 Final", type: "n8n-nodes-base.merge", typeVersion: 3, position: [1790, 400] },
            { parameters: { respondWith: "json", responseBody: "={{ $json }}", options: { responseCode: "={{ $json.success ? 201 : 400 }}" } },
              id: "resp", name: "📤 Responder", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [2010, 400] }
        ],
        connections: {
            "🚀 Entrada": { main: [[{ node: "📝 Validar", type: "main", index: 0 }]] },
            "📝 Validar": { main: [[{ node: "✅ ¿Válido?", type: "main", index: 0 }]] },
            "✅ ¿Válido?": { main: [[{ node: "🔀 Tipo", type: "main", index: 0 }], [{ node: "❌ Error", type: "main", index: 0 }]] },
            "🔀 Tipo": { main: [[{ node: "💬 Consulta", type: "main", index: 0 }], [{ node: "🛒 Pedido", type: "main", index: 0 }], [{ node: "📋 Otro", type: "main", index: 0 }]] },
            "💬 Consulta": { main: [[{ node: "🔗 Unir Tipos", type: "main", index: 0 }]] },
            "🛒 Pedido": { main: [[{ node: "🔗 Unir Tipos", type: "main", index: 0 }]] },
            "📋 Otro": { main: [[{ node: "🔗 Unir Tipos", type: "main", index: 0 }]] },
            "🔗 Unir Tipos": { main: [[{ node: "✨ Respuesta OK", type: "main", index: 0 }]] },
            "✨ Respuesta OK": { main: [[{ node: "🔗 Final", type: "main", index: 0 }]] },
            "❌ Error": { main: [[{ node: "🔗 Final", type: "main", index: 1 }]] },
            "🔗 Final": { main: [[{ node: "📤 Responder", type: "main", index: 0 }]] }
        }
    },

    // WORKFLOW CON SOPORTE CORS - Soluciona el problema de CORS desde el navegador
    'webhook-cors': {
        name: "Academia n8n - Webhook con CORS",
        nodes: [
            {
                parameters: { httpMethod: "={{$request.method}}", path: "academia-cors", responseMode: "responseNode", options: {} },
                id: "webhook-cors", name: "Webhook CORS", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [250, 300]
            },
            {
                parameters: { conditions: { conditions: [{ id: "cors-check", leftValue: "={{ $request.method }}", rightValue: "OPTIONS", operator: { type: "string", operation: "equals" } }], combinator: "and" } },
                id: "if-options", name: "¿Es Preflight?", type: "n8n-nodes-base.if", typeVersion: 2.2, position: [470, 300]
            },
            {
                parameters: { 
                    respondWith: "noData", 
                    options: { 
                        responseCode: 204, 
                        responseHeaders: { 
                            entries: [
                                { name: "Access-Control-Allow-Origin", value: "*" },
                                { name: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
                                { name: "Access-Control-Allow-Headers", value: "Content-Type, Authorization, X-Requested-With" },
                                { name: "Access-Control-Max-Age", value: "86400" }
                            ] 
                        } 
                    } 
                },
                id: "respond-preflight", name: "Preflight OK", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [700, 200]
            },
            {
                parameters: { mode: "manual", assignments: { assignments: [
                    { id: "s1", name: "mensaje", value: "={{ 'Hola ' + ($json.body.nombre || 'visitante') + ', datos recibidos correctamente!' }}", type: "string" },
                    { id: "s2", name: "timestamp", value: "={{ $now.toISO() }}", type: "string" },
                    { id: "s3", name: "datos", value: "={{ $json.body }}", type: "object" }
                ] } },
                id: "procesar", name: "Procesar Datos", type: "n8n-nodes-base.set", typeVersion: 3.4, position: [700, 400]
            },
            {
                parameters: { 
                    respondWith: "json", 
                    responseBody: "={{ { success: true, mensaje: $json.mensaje, timestamp: $json.timestamp, datos: $json.datos } }}", 
                    options: { 
                        responseCode: 200, 
                        responseHeaders: { 
                            entries: [
                                { name: "Access-Control-Allow-Origin", value: "*" },
                                { name: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
                                { name: "Access-Control-Allow-Headers", value: "Content-Type" }
                            ] 
                        } 
                    } 
                },
                id: "respond-main", name: "Responder con CORS", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [920, 400]
            },
            {
                parameters: { content: "## 🌐 Webhook con CORS\\n\\nEste workflow maneja automáticamente las peticiones preflight (OPTIONS) que envía el navegador antes de la petición real.\\n\\n### Cómo funciona:\\n1. Recibe petición OPTIONS → Responde con headers CORS\\n2. Recibe petición POST/GET → Procesa y responde con headers CORS\\n\\n### Para usar:\\n1. Importa este workflow\\n2. Actívalo\\n3. Usa la URL del webhook en el Playground", height: 300, width: 320 },
                id: "note", name: "Info CORS", type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [240, 520]
            }
        ],
        connections: {
            "Webhook CORS": { main: [[{ node: "¿Es Preflight?", type: "main", index: 0 }]] },
            "¿Es Preflight?": { main: [[{ node: "Preflight OK", type: "main", index: 0 }], [{ node: "Procesar Datos", type: "main", index: 0 }]] },
            "Procesar Datos": { main: [[{ node: "Responder con CORS", type: "main", index: 0 }]] }
        },
        settings: { executionOrder: "v1" }
    }
};

function getWorkflow(key) {
    return workflows[key] || null;
}

function downloadWorkflowJSON(key, filename) {
    const workflow = getWorkflow(key);
    if (!workflow) return false;
    
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `${key}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return true;
}
