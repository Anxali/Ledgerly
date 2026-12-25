# Ledgerly — System Architecture

## 1. Architecture Overview

Ledgerly will initially follow a modular monolithic architecture.

The application will run as one backend service, organized into independent business modules. Each module will have clear responsibilities and boundaries.

This approach keeps initial development manageable while allowing individual modules to evolve independently.

## 2. High-Level Architecture

```text
Customer E-commerce Application
              |
              v
        Ledgerly REST API
              |
     ---------------------
     |         |         |
     v         v         v
   Auth     Catalogue   Orders
     |         |         |
     v         v         v
 Merchants  Inventory  Payments
              |
              v
         PostgreSQL
              |
       External Services
              |
        Payment Gateway
```

The e-commerce application is an external consumer of Ledgerly APIs. Ledgerly does not initially include a customer-facing frontend.

## 3. Application Layers

### API / Presentation Layer
- Receives HTTP requests.
- Validates request inputs.
- Authenticates and authorizes users.
- Returns consistent API responses.

### Business Logic Layer
- Contains business rules and workflows.
- Coordinates operations across modules.
- Controls order, payment and inventory state transitions.

### Data Access Layer
- Handles database queries.
- Manages persistence and transactions.
- Keeps database-specific operations separate from business logic.

### Database Layer
- PostgreSQL stores application data.
- Foreign keys, constraints and transactions protect data integrity.

## 4. Core Backend Modules

- **Auth:** Authentication, roles and permissions.
- **Merchants:** Merchant registration and management.
- **Customers:** Customer profiles and addresses.
- **Catalogue:** Product creation, updates and browsing.
- **Inventory:** Stock tracking and reservations.
- **Orders:** Parent orders, suborders and order items.
- **Payments:** Payment initiation, confirmation and refunds.
- **Returns:** Cancellations, returns and exchanges.
- **Rewards:** SuperCoins and reward transactions.
- **Notifications:** Customer and merchant notifications.

## 5. External Integrations

### Payment Gateway
Handles online payment processing. Ledgerly communicates with the gateway through its APIs and receives asynchronous payment updates through webhooks.

### E-commerce Application
Consumes Ledgerly APIs to provide customer shopping and checkout experiences.

## 6. Technology Stack

| Component | Technology |
|---|---|
| Language | TypeScript |
| Runtime | Node.js |
| Backend framework | Express |
| Database | PostgreSQL |
| Testing | Vitest, Supertest |
| API testing | Postman / curl |
| Version control | Git / GitHub |
| Containerization | Docker (later phase) |

## 7. Architecture Principles

1. Start with a modular monolith rather than microservices.
2. Keep business logic independent of HTTP handlers.
3. Use database transactions for related data changes.
4. Enforce authentication, authorization and merchant data isolation.
5. Keep external integrations behind dedicated service modules.
6. Make critical operations idempotent.
7. Keep modules testable and maintain clear dependencies.

## 8. Future Improvements

Potential additions based on demonstrated requirements:

- Redis for caching and distributed coordination.
- Message queues for asynchronous processing.
- Background workers for reconciliation and notifications.
- Structured logging and monitoring.
- Docker-based development and deployment.
- Performance and load testing.

These are not required for the initial implementation.