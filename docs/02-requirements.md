# 2. Functional Requirements

## 2.1 Platform and Merchant Management

**FR-001:** The system shall support multiple independent merchants.

**FR-002:** Merchants shall be able to register and manage their business profiles.

**FR-003:** The system shall support merchant authentication and authorization.

**FR-004:** Merchants shall only be able to access and modify resources belonging to their own accounts.

**FR-005:** Platform administrators shall be able to manage merchant accounts and oversee marketplace operations.

**FR-006:** The system shall support multiple authorized users within a merchant account in a future iteration.

## 2.2 Customer Management

**FR-007:** Customers shall be able to register and authenticate.

**FR-008:** Customers shall be able to manage their profiles and delivery addresses.

**FR-009:** Customers shall be able to view their order history.

**FR-010:** Customers shall only be able to access their own personal information and orders.

## 2.3 Product Catalogue Management

**FR-011:** Merchants shall be able to register products.

**FR-012:** Merchants shall be able to update product information, pricing and availability.

**FR-013:** The system shall associate every product with its owning merchant.

**FR-014:** Customers shall be able to browse products across participating merchants.

**FR-015:** Customers shall be able to search, filter, sort and paginate product listings.

**FR-016:** The system shall support product-specific purchase quantity limits.

**FR-017:** The system shall support product-specific return and exchange eligibility.

## 2.4 Inventory Management

**FR-018:** Merchants shall be able to register and update available stock quantities.

**FR-019:** The system shall maintain inventory independently for each merchant's products.

**FR-020:** The system shall verify inventory availability before accepting an order.

**FR-021:** The system shall prevent inventory from becoming negative.

**FR-022:** The system shall support temporary inventory reservations during checkout.

**FR-023:** The system shall release reservations when eligible orders are cancelled or payment attempts expire.

**FR-024:** The system shall update inventory according to completed fulfilment, cancellation and return workflows.

**FR-025:** The system shall maintain an inventory movement history.

## 2.5 Order Management

**FR-026:** Customers shall be able to place orders containing products from multiple merchants.

**FR-027:** The system shall associate orders with the customers who created them.

**FR-028:** The system shall create merchant-specific suborders for fulfilment.

**FR-029:** The system shall maintain order and suborder statuses.

**FR-030:** Customers shall be able to retrieve order details and track order progress.

**FR-031:** Customers shall be able to cancel eligible orders.

**FR-032:** The system shall enforce order cancellation policies.

**FR-033:** The system shall support partial order fulfilment.

**FR-034:** The system shall maintain an order history and status transition history.

## 2.6 Payment Management

**FR-035:** The system shall support Cash on Delivery (COD).

**FR-036:** The system shall support UPI payments.

**FR-037:** The system shall support credit and debit card payments through an external payment gateway.

**FR-038:** The system shall maintain payment records independently of order records.

**FR-039:** The system shall track payment initiation, processing, success, failure and refund statuses.

**FR-040:** The system shall process verified payment gateway webhooks.

**FR-041:** The system shall prevent duplicate payment processing.

**FR-042:** The system shall support full and partial refunds where applicable.

**FR-043:** The system shall support payment reconciliation.

## 2.7 Returns and Exchanges

**FR-044:** Customers shall be able to request returns for eligible order items.

**FR-045:** The system shall enforce product-specific return windows and eligibility rules.

**FR-046:** Merchants shall be able to review and process return requests.

**FR-047:** The system shall support partial returns.

**FR-048:** Customers shall be able to request exchanges for eligible products.

**FR-049:** The system shall verify replacement product availability.

**FR-050:** The system shall track return and exchange lifecycles independently.

**FR-051:** Inventory shall be updated according to the outcome of return inspections and exchange processing.

## 2.8 Loyalty and Rewards

**FR-052:** The system shall maintain customer reward balances.

**FR-053:** Customers shall earn rewards on eligible completed orders.

**FR-054:** Customers shall be able to redeem eligible rewards.

**FR-055:** The system shall reverse or adjust rewards when qualifying orders are cancelled or returned.

**FR-056:** The system shall maintain a reward transaction history.

**FR-057:** Duplicate reward credits and deductions shall be prevented.

## 2.9 Notifications

**FR-058:** The system shall generate notifications for relevant order, payment, cancellation and return events.

**FR-059:** Notification delivery shall be handled independently of critical order and payment processing.

---

# 3. Non-Functional Requirements

## 3.1 Data Integrity and Consistency

**NFR-001:** The system shall maintain referential integrity across related database records.

**NFR-002:** Critical database operations shall use appropriate transactional boundaries.

**NFR-003:** The system shall prevent invalid state transitions.

**NFR-004:** The system shall handle concurrent requests without violating inventory and payment invariants.

## 3.2 Reliability and Failure Handling

**NFR-005:** The system shall handle partial failures involving external services.

**NFR-006:** Retried requests shall not cause unintended duplicate operations.

**NFR-007:** The system shall support recovery and reconciliation of incomplete workflows.

**NFR-008:** Critical operations shall be observable through structured logs and operational records.

## 3.3 Security

**NFR-009:** Sensitive information shall be protected.

**NFR-010:** Authentication and authorization shall be enforced on protected endpoints.

**NFR-011:** Merchant and customer data shall be isolated according to ownership and permissions.

**NFR-012:** Payment credentials and sensitive card data shall not be stored directly by Ledgerly.

**NFR-013:** Secrets and credentials shall be managed outside source code.

## 3.4 Performance and Scalability

**NFR-014:** The system shall support paginated retrieval of large datasets.

**NFR-015:** Database queries shall be optimized using appropriate indexing.

**NFR-016:** The system shall support concurrent customer requests.

**NFR-017:** Performance shall be evaluated using measurable latency and throughput tests.

## 3.5 Maintainability and Testability

**NFR-018:** The application shall follow modular design principles.

**NFR-019:** Core business logic shall be testable independently of HTTP and database infrastructure.

**NFR-020:** Critical business workflows shall have automated test coverage.

**NFR-021:** Important architectural and business decisions shall be documented.

---

# 4. Initial Scope Boundaries

The project will be implemented incrementally.

### Initial implementation

- Merchant and customer management.
- Product catalogue.
- Inventory management.
- Order creation and tracking.
- Basic authentication and authorization.
- PostgreSQL transactions and data integrity.

### Subsequent iterations

- Payment gateway integration.
- Refunds and reconciliation.
- Returns and exchanges.
- Loyalty and rewards.
- Notifications.
- Advanced reliability and performance engineering.

### Out of scope initially

- Customer-facing frontend.
- Mobile applications.
- Real payment settlement between merchants.
- Logistics and courier integrations.
- Tax calculation and invoicing integrations.
- Production-grade marketplace financial accounting.

These boundaries may evolve as the project develops.