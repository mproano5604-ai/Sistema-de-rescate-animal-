# Adopta una Mascota

**María Isabel Proaño** · Universidad Técnica de Manabí · Tecnologías de la Información  
Desarrollo de Sistemas Informáticos · Unidad IV · Actividad 8

La API permite registrar un animal, consultar su expediente y actualizar su situación desde el reporte inicial hasta la adopción. Por ejemplo, cuando Luna recibe atención veterinaria, se pueden actualizar su estado de salud y su urgencia sin volver a ingresar sus datos.

## Organización del proyecto

Las páginas [Inicio](index.html), [Reportar un animal](reportar.html) y [Casos de rescate](rescates.html) conservan el prototipo HTML y CSS de la unidad anterior. La [guía del UI Kit](ui-kit/README.md) describe los componentes visuales. En esta etapa, las pruebas de la API se realizan desde Postman.

| Archivo | Responsabilidad |
|---|---|
| [Servidor](backend/src/index.js) | Inicia Express después de conectar con MongoDB y configura CORS, JSON y las rutas. |
| [Conexión](backend/src/config/database.js) | Conecta Mongoose con la base de datos `adopta_mascota`. |
| [Modelo](backend/src/models/Animal.js) | Define la colección `animales` y sus validaciones. |
| [Controlador](backend/src/controllers/animalController.js) | Selecciona los campos permitidos, realiza las operaciones y gestiona errores. |
| [Rutas](backend/src/routes/animalRoutes.js) | Asocia cada método HTTP con su función del controlador. |

## Ejecución local

Se necesita Git, Node.js con npm y MongoDB Community en ejecución. Para las pruebas se pueden usar Postman y MongoDB Compass. El proyecto utiliza Express 5.3.0, Mongoose 9.13.6, CORS 2.8.6, Dotenv 18.0.10 y Nodemon 3.1.14.

### 1. Descargar e instalar

Desde Git Bash, para una instalación nueva de la rama del backend, ejecuta lo siguiente.

```bash
git clone -b feature/backend-api https://github.com/mproano5604-ai/Sistema-de-rescate-animal-.git
cd Sistema-de-rescate-animal-/backend
npm ci
cp -n .env.example .env
```

Si ya tienes el repositorio, entra en la carpeta `backend` de la rama correspondiente y ejecuta solo los dos últimos comandos.

### 2. Revisar la configuración

Comprueba que `backend/.env` contenga estos valores para la instalación local.

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/adopta_mascota
```

El servidor permite el origen local `http://localhost:4200`. Para admitir otro origen, configura `FRONTEND_URL` con el esquema y el dominio, sin barra final. Mantén las credenciales fuera del repositorio. Git excluye `.env` y `node_modules/`.

### 3. Iniciar y comprobar el servidor

Ejecuta `npm run dev` para trabajar con reinicio automático o `npm start` para iniciar con Node.js. Mantén la terminal abierta.

- [Estado del servidor](http://127.0.0.1:3000/) devuelve el nombre del sistema, un mensaje y la versión.
- [Listado de animales](http://127.0.0.1:3000/api/animales) devuelve un arreglo JSON. Si la colección está vacía, el resultado es `[]`.

Si el navegador rechaza la conexión, revisa que el proceso siga activo y que la terminal confirme la conexión con MongoDB y el puerto configurado.

## Datos del animal

| Campo | Tipo | Reglas |
|---|---|---|
| `nombre` | Texto | Obligatorio, de 2 a 80 caracteres |
| `edad` | Número | Obligatorio, desde 0 |
| `especie` | Texto | Obligatorio. `perro`, `gato`, `fauna-silvestre` u `otro` |
| `categoria` | Texto | Obligatorio. `abandonado`, `herido`, `maltratado`, `extraviado` u `otro` |
| `descripcion` | Texto | Obligatorio, de 10 a 1000 caracteres |
| `salud` | Texto | Obligatorio, de 5 a 500 caracteres |
| `urgencia` | Texto | Obligatorio. `baja`, `media` o `alta` |
| `estado` | Texto | `Reportado` por defecto. También admite `Rescatado`, `En tratamiento`, `En adopción` y `Adoptado` |
| `_id` | ObjectId | Identificador automático |
| `createdAt`, `updatedAt` | Fecha | Fechas automáticas de creación y última modificación |

La categoría indica el motivo del reporte. El estado refleja la etapa del rescate y el campo de salud describe la condición del animal.

## API REST

La URL base local es `http://127.0.0.1:3000`. Sustituye `:id` por el valor de `_id` devuelto al registrar el animal. En Postman selecciona **Body → raw → JSON** para POST y PUT.

| Método | Ruta | Respuesta esperada |
|---|---|---|
| POST | `/api/animales` | 201 · Mensaje y animal creado |
| GET | `/api/animales` | 200 · Lista ordenada del registro más reciente al más antiguo |
| GET | `/api/animales/:id` | 200 · Expediente individual |
| PUT | `/api/animales/:id` | 200 · Mensaje y animal actualizado |
| DELETE | `/api/animales/:id` | 200 · Mensaje y animal eliminado |

### Registrar un caso con POST

```json
{
  "nombre": "Luna",
  "edad": 2,
  "especie": "perro",
  "categoria": "abandonado",
  "descripcion": "Perrita de tamaño mediano y pelaje blanco encontrada en los alrededores del parque Las Vegas de Portoviejo.",
  "salud": "Presenta desnutrición leve y necesita atención veterinaria.",
  "urgencia": "media",
  "estado": "Reportado"
}
```

Guarda el valor de `animal._id` de la respuesta. Puedes usarlo en la consulta individual y en la actualización.

### Actualizar el seguimiento con PUT

El controlador admite actualizaciones parciales. Este ejemplo conserva el nombre, la edad y el motivo del reporte.

```json
{
  "salud": "Se encuentra bajo supervisión veterinaria y recibe alimentación especial para su recuperación.",
  "urgencia": "baja",
  "estado": "En tratamiento"
}
```

### Comprobar la eliminación

Crea un registro temporal y copia su identificador. Envía DELETE a su ruta individual y repite la consulta GET con el mismo identificador. La respuesta esperada es `404` con el mensaje `Animal no encontrado`.

## Validaciones y errores

| Código | Situación |
|---|---|
| 400 | Identificador mal formado, datos inválidos, JSON incorrecto o actualización sin campos admitidos |
| 404 | Registro o ruta inexistente |
| 413 | El cuerpo de la solicitud supera el límite de `100kb` |
| 500 | Error interno del servidor |

Al enviar el ejemplo de registro con `edad` igual a `-3` y `urgencia` igual a `extrema`, la API devuelve ambos errores en la misma respuesta.

```json
{
  "mensaje": "Información incorrecta",
  "errores": [
    "La edad no puede ser negativa",
    "El nivel de urgencia no es válido"
  ]
}
```

## Evidencias de las pruebas
### Ejecución del servidor y conexión con MongoDB

Se inició el servidor Express mediante Nodemon y se comprobó
la conexión con la base de datos adopta_mascota.

![Ejecución del servidor](docs/capturas/servidor.png)

En MongoDB Compass, abre la base `adopta_mascota` y la colección `animales`. Compara el campo `_id` de cada documento con el que devuelve la API.

### 1. Registro de Luna con POST

![Registro de Luna con POST](docs/capturas/post.png)

### 2. Consulta general con GET

![Consulta general con GET](docs/capturas/get.png)

### 3. Documentos en MongoDB Compass

![Documentos en MongoDB Compass](docs/capturas/mongodb.png)

### 4. Consulta de Luna por identificador

![Consulta de Luna por identificador](docs/capturas/get-id.png)

### 5. Actualización del expediente con PUT

![Actualización del expediente con PUT](docs/capturas/put.png)

### 6. Eliminación de un registro temporal con DELETE

![Eliminación de un registro temporal con DELETE](docs/capturas/delete.png)

### 7. Consulta de un registro inexistente (404)

![Consulta de un registro inexistente (404)](docs/capturas/error404.png)

### 8. Validación de edad y urgencia (400)

![Validación de edad y urgencia (400)](docs/capturas/error400.png)

## Alcance

La API es un prototipo académico sin autenticación ni control de permisos por usuario. Utiliza datos de prueba. Antes de abrir el acceso a información real, incorpora controles de acceso para las operaciones de consulta y modificación.


