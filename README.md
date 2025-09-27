# Sistema de Reservas 🏨

Sistema full stack para gestión de reservas desarrollado con Spring Boot y React.

## 🚀 Tecnologías

- **Backend**: Spring Boot, PostgreSQL, JPA/Hibernate
- **Frontend**: React, Bootstrap, Axios, Vite
- **Base de datos**: PostgreSQL

## 📁 Estructura

sistema-reservas/
├── backend/ # API REST Spring Boot
├── frontend/ # Aplicación React
└── README.md


## 🛠️ Instalación

### Backend
```bash
cd backend
./mvnw spring-boot:run
# o
mvn spring-boot:run

## Frontend
cd frontend
npm install
npm run dev


🔌 API Endpoints
GET /api/reservas - Obtener todas las reservas

POST /api/reservas - Crear reserva

PUT /api/reservas/{id} - Actualizar reserva

DELETE /api/reservas/{id} - Eliminar reserva

👨‍💻 Autor

Ing. Ronny


