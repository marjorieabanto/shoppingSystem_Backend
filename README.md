# Sistema de Compras y Ventas - Backend

Backend API REST desarrollado con **NestJS**, basado en arquitectura de **microservicios**, aplicando principios **SOLID**, enfoque **DDD**, seguridad con **JWT**, documentación con **Swagger** y comunicación entre servicios mediante transporte **TCP**.

## 1. Objetivo del proyecto

El sistema permite gestionar productos, compras, ventas y movimientos de inventario para un flujo básico de compras y ventas.

Cuando se registra una compra, el sistema genera automáticamente un movimiento de **entrada**.  
Cuando se registra una venta, el sistema valida el stock disponible y genera automáticamente un movimiento de **salida**.  
El historial de entradas y salidas se consulta desde el **Kardex**.

## 2. Arquitectura general

El backend está organizado como un monorepo NestJS con un API Gateway y varios microservicios.

```txt
backend/
├── apps/
│   ├── api-gateway/
│   ├── productos-ms/
│   ├── compras-ms/
│   ├── ventas-ms/
│   └── movimientos-ms/
│
├── libs/
│   ├── common/
│   └── database/
│
├── database/
│   └── scripts.sql
│
└── postman/
    └── Sistema_Compras_Ventas.postman_collection.json
```

## 3. Microservicios

| Aplicación | Puerto | Responsabilidad |
|---|---:|---|
| api-gateway | 3000 | Expone API REST, JWT, CORS y Swagger |
| productos-ms | 3001 | Registro, actualización y listado de productos |
| compras-ms | 3002 | Registro y listado de compras |
| ventas-ms | 3003 | Registro y listado de ventas, validación de stock |
| movimientos-ms | 3004 | Registro de entradas/salidas y consulta de Kardex |

## 4. Tecnologías utilizadas

- NestJS
- TypeScript
- MySQL
- TypeORM
- JWT
- Swagger
- class-validator
- class-transformer
- Postman

## 5. Variables de entorno

Crear un archivo `.env` en la raíz del backend:

```env
PORT=3000
FRONTEND_URL=http://localhost:4200

JWT_SECRET=clave_super_segura_backend_hce
JWT_EXPIRES_IN=30m

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=123456
DB_DATABASE=compras_ventas_db

PRODUCTOS_MS_HOST=127.0.0.1
PRODUCTOS_MS_PORT=3001

COMPRAS_MS_HOST=127.0.0.1
COMPRAS_MS_PORT=3002

VENTAS_MS_HOST=127.0.0.1
VENTAS_MS_PORT=3003

MOVIMIENTOS_MS_HOST=127.0.0.1
MOVIMIENTOS_MS_PORT=3004
```

## 6. Instalación

```bash
npm install
```

## 7. Base de datos

Ejecutar el script SQL ubicado en:

```txt
database/scripts.sql
```

La base de datos utilizada es:

```txt
compras_ventas_db
```

Tablas principales:

- productos
- compra_cab
- compra_det
- venta_cab
- venta_det
- movimiento_cab
- movimiento_det

## 8. Ejecución de servicios

Levantar cada aplicación en terminales separadas:

```bash
npm run start:dev productos-ms
npm run start:dev movimientos-ms
npm run start:dev compras-ms
npm run start:dev ventas-ms
npm run start:dev api-gateway
```

El API Gateway queda disponible en:

```txt
http://localhost:3000
```

La documentación Swagger queda disponible en:

```txt
http://localhost:3000/api-docs
```

## 9. Seguridad JWT

El endpoint público de autenticación es:

```http
POST /auth/login
```

Body:

```json
{
  "username": "admin",
  "password": "123456"
}
```

Respuesta esperada:

```json
{
  "accessToken": "jwt_token",
  "tokenType": "Bearer",
  "expiresIn": "30m"
}
```

Las demás rutas están protegidas con JWT mediante:

```txt
Authorization: Bearer <token>
```

El token tiene una duración de **30 minutos**.

## 10. CORS

El API Gateway tiene CORS configurado para permitir solicitudes únicamente desde el frontend configurado en `.env`:

```env
FRONTEND_URL=http://localhost:4200
```

## 11. Endpoints principales

### Auth

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Genera token JWT |

### Productos

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/productos` | Registrar producto |
| GET | `/productos` | Listar productos |
| PUT | `/productos/:id` | Actualizar producto |

### Compras

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/compras` | Registrar compra |
| GET | `/compras` | Listar compras |

Al registrar una compra, se genera automáticamente un movimiento de entrada.

### Ventas

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/ventas` | Registrar venta |
| GET | `/ventas` | Listar ventas |

Al registrar una venta, se valida stock disponible. Si el stock es insuficiente, se retorna error 400. Si la venta es válida, se genera automáticamente un movimiento de salida.

### Movimientos / Kardex

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/movimientos/entrada` | Registrar entrada manual |
| POST | `/movimientos/salida` | Registrar salida manual |
| GET | `/movimientos/kardex` | Listar Kardex general |
| GET | `/movimientos/kardex/:idProducto` | Listar Kardex por producto |

## 12. Ejemplos de request

### Registrar producto

```json
{
  "nombreProducto": "Laptop Lenovo Ideapad",
  "nroLote": "LT-001",
  "costo": 1800,
  "precioVenta": 2500
}
```

### Registrar compra

```json
{
  "detalles": [
    {
      "idProducto": 1,
      "cantidad": 5,
      "precio": 1800
    }
  ]
}
```

### Registrar venta

```json
{
  "detalles": [
    {
      "idProducto": 1,
      "cantidad": 2,
      "precio": 2500
    }
  ]
}
```

### Caso de stock insuficiente

```json
{
  "detalles": [
    {
      "idProducto": 1,
      "cantidad": 999,
      "precio": 2500
    }
  ]
}
```

Respuesta esperada:

```json
{
  "statusCode": 400,
  "message": "Stock insuficiente para el producto 1. Stock disponible: 3",
  "error": "Bad Request"
}
```

## 13. Aplicación de DDD

El proyecto separa responsabilidades en capas dentro de los dominios principales.

Ejemplo en compras y ventas:

```txt
ventas/
├── application/
│   ├── facades/
│   ├── use-cases/
│   └── services/
├── ventas.controller.ts
└── ventas.service.ts
```

Capas usadas:

- **Controller:** recibe mensajes del microservicio.
- **Facade:** coordina operaciones complejas.
- **Use Case:** representa una acción de negocio.
- **Service:** contiene la lógica de persistencia y validaciones.
- **Database Library:** centraliza entidades TypeORM.

## 14. Aplicación de SOLID

### Single Responsibility Principle

Cada microservicio tiene una responsabilidad específica:

- productos-ms gestiona productos.
- compras-ms gestiona compras.
- ventas-ms gestiona ventas.
- movimientos-ms gestiona Kardex y movimientos.

### Open/Closed Principle

La lógica está separada en casos de uso y servicios, por lo que se pueden agregar nuevas operaciones sin modificar de forma excesiva las existentes.

### Liskov Substitution Principle

La arquitectura permite reemplazar implementaciones internas, por ejemplo servicios o repositorios, sin afectar los controllers.

### Interface Segregation Principle

Los módulos están separados por dominio y cada controller expone únicamente las operaciones que necesita.

### Dependency Inversion Principle

Los controllers dependen de abstracciones de NestJS como `ClientProxy` y servicios inyectables, no de implementaciones rígidas creadas manualmente.

## 15. Patrones de diseño aplicados

### Facade

Se aplica en compras y ventas.

En compras, el Facade coordina:

```txt
Registrar CompraCab
Registrar CompraDet
Generar movimiento de ENTRADA
```

En ventas, el Facade coordina:

```txt
Validar stock
Registrar VentaCab
Registrar VentaDet
Generar movimiento de SALIDA
```

### Decorator

Se utiliza el patrón Decorator mediante los decoradores de NestJS:

- `@Controller`
- `@Post`
- `@Get`
- `@Put`
- `@UseGuards`
- `@Injectable`
- `@MessagePattern`
- `@ApiTags`
- `@ApiBearerAuth`

También puede agregarse un decorador personalizado como `@CurrentUser()` para obtener el usuario autenticado desde el request.

## 16. Manejo de errores

En los microservicios se utilizan errores controlados y, para comunicación TCP, se usa `RpcException` cuando corresponde.

Ejemplo de error de stock insuficiente:

```json
{
  "statusCode": 400,
  "message": "Stock insuficiente para el producto 1. Stock disponible: 3",
  "error": "Bad Request"
}
```

## 17. Collection Postman

La colección se encuentra en:

```txt
postman/Sistema_Compras_Ventas.postman_collection.json
```

Variables usadas:

| Variable | Valor |
|---|---|
| baseUrl | http://localhost:3000 |
| token | Se guarda automáticamente después del login |
| idProducto | Id del producto creado |

Flujo recomendado de prueba:

```txt
1. Auth/Login
2. Productos/Crear producto
3. Productos/Listar productos
4. Compras/Registrar compra
5. Movimientos/Listar kardex
6. Ventas/Registrar venta
7. Ventas/Registrar venta - stock insuficiente
8. Movimientos/Listar kardex por producto
```

## 18. Observaciones

Los endpoints manuales de movimientos, como `/movimientos/entrada` y `/movimientos/salida`, se dejaron para pruebas directas del microservicio de movimientos. En el flujo principal del sistema, los movimientos son generados automáticamente desde compras y ventas.
