# 🎓 n8n Academy - Plataforma de Aprendizaje

Una plataforma educativa interactiva para aprender n8n desde cero, con lecciones teóricas, ejemplos prácticos y workflows JSON listos para importar.

## 📁 Estructura del Proyecto

```
n8n-academy/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos completos
├── js/
│   ├── app.js          # Lógica de la aplicación
│   ├── modules-content.js  # Contenido educativo
│   └── workflows.js    # Workflows JSON para n8n
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir Localmente
Simplemente abre `index.html` en tu navegador. No requiere servidor.

### Opción 2: Con Servidor Local
```bash
# Con Python
python -m http.server 8080

# Con Node.js
npx serve .

# Con PHP
php -S localhost:8080
```

## 📚 Módulos Incluidos

### 1. Webhook Trigger
- Punto de entrada para recibir datos externos
- Configuración de métodos HTTP
- Modos de respuesta

### 2. HTTP Request
- Conectar con cualquier API
- Métodos GET, POST, PUT, DELETE
- Autenticación y headers

### 3. Google Sheets
- Leer y escribir datos
- Append, Update, Delete
- Mapeo de columnas

### 4. Google Drive
- Subir y descargar archivos
- Crear carpetas
- Compartir y permisos

### 5. Set / Edit Fields
- Transformar datos
- Expresiones y fórmulas
- Limpiar y estructurar

### 6. IF / Switch
- Lógica condicional
- Múltiples ramificaciones
- Validaciones

### 7. Code Node
- JavaScript personalizado
- Acceso a datos
- Transformaciones complejas

### 8. Merge / Join
- Combinar fuentes de datos
- Inner, Left, Outer Join
- Append y Combine

## 📥 Workflows Descargables

| Workflow | Descripción |
|----------|-------------|
| `webhook-basico` | Recibe datos y responde procesado |
| `webhook-sheets` | Webhook → Google Sheets |
| `drive-manager` | Gestión de archivos en Drive |
| `conditional-flow` | IF/Switch con múltiples rutas |
| `api-integration` | HTTP Request con manejo de errores |
| `complete-workflow` | Proyecto completo integrando todo |

### Cómo Importar en n8n

1. Descarga el archivo JSON desde la plataforma
2. En n8n, ve a **Workflows** → **Import from File**
3. Selecciona el archivo `.json` descargado
4. ¡Listo! El workflow aparecerá en tu lista

## 🧪 Playground Interactivo

La sección Playground te permite:
- Probar webhooks en tiempo real
- Enviar datos JSON personalizados
- Ver respuestas del servidor
- Experimentar con diferentes métodos HTTP

### Configuración del Playground

1. Copia la URL de tu webhook de n8n (modo Test o Producción)
2. Pégala en el campo "URL del Webhook"
3. Selecciona el método HTTP
4. Edita el Body JSON
5. Click en "Enviar Request"

## 🔧 Configuración de Google (Sheets/Drive)

Para usar los workflows de Google:

1. **Crear proyecto en Google Cloud Console**
   - Ve a https://console.cloud.google.com
   - Crea un nuevo proyecto
   - Habilita las APIs de Google Sheets y Drive

2. **Configurar OAuth2**
   - Configura la pantalla de consentimiento
   - Crea credenciales OAuth2
   - Descarga el archivo JSON

3. **En n8n**
   - Ve a Credentials → New
   - Selecciona Google Sheets OAuth2
   - Sigue el proceso de autorización

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:

```css
:root {
    --accent-orange: #FF6D5A;
    --accent-purple: #9B59B6;
    --accent-blue: #3498DB;
    --accent-green: #2ECC71;
}
```

### Agregar Módulos
1. Agrega el contenido en `js/modules-content.js`
2. Agrega el workflow en `js/workflows.js`
3. Agrega la tarjeta en `index.html`

## 📝 Ejemplos de Datos de Prueba

### Webhook Básico
```json
{
    "nombre": "Juan",
    "email": "juan@ejemplo.com",
    "mensaje": "Hola desde n8n Academy"
}
```

### Flujo Condicional
```json
{
    "tipo": "urgente",
    "asunto": "Revisar cotización",
    "cliente": "Empresa ABC"
}
```

### Proyecto Completo
```json
{
    "nombre": "María García",
    "email": "maria@test.com",
    "tipo": "pedido",
    "mensaje": "Solicitud de producto"
}
```

## 🌐 Compatibilidad

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## 📄 Licencia

Proyecto educativo de libre uso. Siéntete libre de modificar y compartir.

---

**¡Aprende, practica y automatiza!** 🚀
