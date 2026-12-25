# Ledgerly

**Multi-Merchant Commerce & Transaction Processing Platform**

Ledgerly is a backend platform designed to support multi-merchant commerce operations. It enables independent merchants to manage their product catalogues and inventory while allowing customers to purchase products across the marketplace through a unified commerce system.

The project focuses on building reliable backend systems that handle orders, payments, inventory changes and transactional workflows while maintaining data consistency under concurrent requests and unexpected failures.

## Problem Statement

E-commerce platforms involve several interconnected operations. A single customer order can affect inventory, payment records, merchant fulfilment, refunds and customer rewards.

If these operations are not coordinated correctly, the system can encounter problems such as:

- Overselling products due to concurrent purchases.
- Duplicate payment processing.
- Inconsistent order and payment statuses.
- Incorrect inventory updates after cancellations and returns.
- Partial failures that leave records in inconsistent states.
- Unauthorized access to another merchant's data.

Ledgerly aims to explore and address these challenges through deliberate backend engineering.

## Key Capabilities

- Multi-merchant and customer management.
- Product catalogue and inventory management.
- Order creation and lifecycle management.
- Payment processing simulation and payment gateway integration concepts.
- Order cancellation, returns and exchanges.
- Refund management.
- Customer loyalty and rewards.
- Transaction safety, idempotency and concurrency handling.

## Primary Actors

- **Platform Administrator:** Manages the marketplace and platform-level operations.
- **Merchant:** Manages products, inventory and order fulfilment.
- **Customer:** Browses products, places orders and manages purchases.

## Technology Stack

- Language: TypeScript
- Runtime: Node.js
- Backend Framework: Express
- Database: PostgreSQL
- Testing: Vitest and Supertest
- API Exploration: Postman and curl

Additional technologies will be introduced as the system evolves.

## Engineering Focus

Ledgerly is being developed as a hands-on backend engineering project, with emphasis on:

- REST API design and backend architecture.
- Relational database modelling and SQL.
- ACID transactions and data consistency.
- Concurrency control and race conditions.
- Idempotency and reliable request processing.
- Error handling and failure recovery.
- Automated testing and performance optimization.

## Project Status

**Currently:** Requirements gathering and system design.

Implementation will follow progressively, beginning with the backend foundation and core commerce functionality.

## Project Philosophy

The objective is not simply to build an application with CRUD operations. It is to understand the engineering decisions behind reliable backend systems, investigate failure scenarios and build solutions that behave predictably under real-world conditions.