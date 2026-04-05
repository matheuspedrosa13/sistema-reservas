# Sistema de Reservas

API REST para reservas de salas e recursos corporativos com **Spring Boot 3** e **Java 21**.

## Funcionalidades

- Cadastro de salas com capacidade e recursos disponíveis
- Reservas com validação de conflito de horário em tempo real
- Cancelamento de reservas
- Busca de reservas por solicitante ou sala
- Detecção automática de sobreposição de horários

## Tecnologias

- Java 21
- Spring Boot 3.2
- Spring Data JPA + JPQL
- H2 Database (in-memory)
- Bean Validation
- SpringDoc OpenAPI (Swagger UI)

## Como rodar

```bash
./mvnw spring-boot:run
```

- API: http://localhost:8081
- Swagger: http://localhost:8081/swagger-ui.html
- Frontend: abrir `frontend/index.html` no browser

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/v1/salas` | Cadastrar sala |
| GET | `/api/v1/salas` | Listar salas |
| GET | `/api/v1/salas/disponiveis` | Salas disponíveis |
| POST | `/api/v1/reservas` | Criar reserva |
| GET | `/api/v1/reservas` | Listar reservas |
| GET | `/api/v1/reservas/sala/{id}` | Reservas de uma sala |
| GET | `/api/v1/reservas/solicitante/{nome}` | Reservas por solicitante |
| PATCH | `/api/v1/reservas/{id}/cancelar` | Cancelar reserva |
