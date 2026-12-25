# Ledgerly — Database Design

## 1. Overview

Ledgerly uses PostgreSQL as its primary relational database.

The database will maintain relationships between merchants, customers, products, inventory, orders and payments while enforcing data integrity through constraints and transactions.

## 2. Initial Database Entities

| Table | Purpose |
|---|---|
| users | Authentication identities and roles |
| merchants | Merchant business information |
| customers | Customer profiles |
| addresses | Customer delivery addresses |
| products | Product catalogue |
| inventory | Current stock quantities |
| inventory_reservations | Temporarily reserved stock |
| inventory_movements | Inventory change history |
| orders | Parent customer orders |
| suborders | Merchant-specific orders |
| order_items | Purchased product lines |
| payments | Payment records |
| payment_events | Gateway event processing records |
| refunds | Refund records |

Additional tables for returns, exchanges, rewards and notifications will be introduced in later phases.

## 3. Important Relationships

```text
users
  |
  |---- merchants
  |
  |---- customers

merchants
  |
  |---- products
           |
           |---- inventory

customers
  |
  |---- orders
           |
           |---- suborders
           |       |
           |       |---- order_items
           |
           |---- payments
                    |
                    |---- refunds
```

## 4. Important Schema Decisions

### Product vs Order Item

Products store current catalogue information.

Order items store purchase-time snapshots, including:
- Product ID.
- Product name.
- Unit price.
- Quantity.
- Subtotal.

Changing a catalogue product must not modify historical purchase records.

### Parent Order and Suborders

- An order belongs to a customer.
- A suborder belongs to one parent order.
- Each suborder belongs to one merchant.
- Order items belong to suborders.

### Inventory

Inventory records track quantities such as:
- `on_hand`
- `reserved`

Available stock is calculated as:

`available = on_hand - reserved`

The system must prevent invalid quantities and overselling.

### Payments

Payment records are associated with parent orders initially. Refunds and payment events are tracked independently.

## 5. Data Integrity

- Use primary keys for entity identification.
- Use foreign keys to enforce relationships.
- Add unique constraints where duplicate records are not allowed.
- Use appropriate NOT NULL and CHECK constraints.
- Use transactions for operations involving multiple related records.
- Use decimal-compatible numeric types for monetary values.
- Store timestamps consistently, preferably using `TIMESTAMPTZ`.
- Use appropriate indexes for frequently queried columns.

## 6. Concurrency Considerations

Inventory updates must be safe when multiple customers attempt to purchase the same product simultaneously.

Possible techniques:
- Row-level locking.
- Atomic conditional updates.
- Database transactions.
- Unique constraints for idempotency.

We will choose and implement the appropriate technique during the inventory and checkout implementation.

## 7. Data Modelling Principles

1. Avoid unnecessary duplication of current catalogue data.
2. Preserve historical order and financial information.
3. Model important business events explicitly.
4. Use relational constraints to protect consistency.
5. Avoid deleting important financial and order history.
6. Add indexes based on query patterns rather than indexing every column.

## 8. Future Database Improvements

- Query optimization.
- Composite indexes.
- Partitioning if data volume justifies it.
- Archival and retention policies.
- Query performance monitoring.