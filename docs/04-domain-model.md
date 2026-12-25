# Ledgerly — Domain Model

## 1. Overview

Ledgerly is a multi-merchant commerce platform. Its domain model represents merchants, customers, products, inventory, orders, payments and post-purchase operations.

The model separates catalogue information from purchase records and supports a single customer order containing multiple merchant-specific suborders.

## 2. Core Entities

### Platform and Users

- **Merchant:** A business registered on Ledgerly that owns products and manages fulfilment.
- **Customer:** A user who purchases products through an integrated e-commerce application.
- **Platform Admin:** An operator responsible for managing the marketplace.
- **User:** An authenticated identity. Users have roles and permissions that determine what they can access.

### Catalogue and Inventory

- **Product:** A catalogue item owned by a merchant. Contains product information, current price and other catalogue attributes.
- **Inventory:** Tracks available stock for a merchant's product.
- **Inventory Reservation:** Temporarily reserves stock for an order while checkout/payment is being completed.
- **Inventory Movement:** Records stock changes, including reservations, releases, fulfilment and accepted returns.

### Orders

- **Order:** The parent purchase record created for a customer's checkout. One order can contain products from multiple merchants.
- **Suborder:** A merchant-specific portion of the parent order. Each suborder belongs to exactly one merchant.
- **Order Item:** A purchased product line within a suborder. Stores a snapshot of the product details and price at purchase time, along with quantity.

An order item represents a product line, not an individual physical unit. For example, purchasing five units of the same product creates one order item with quantity five.

Historical purchase details must remain unchanged even if the merchant later updates the catalogue product.

### Payments

- **Payment:** Represents the payment associated with an order.
- **Refund:** Represents money returned to the customer, either partially or fully.

Payment processing may involve an external payment gateway. Gateway events must be handled safely, including duplicate notifications and delayed responses.

### Post-purchase Operations

- **Cancellation:** Records a request to cancel an order, suborder or eligible quantity of an order item.
- **Return:** Represents a customer's request to return eligible purchased items.
- **Exchange:** Represents a request to replace purchased items with other products or variants.
- **Reward Transaction:** Records SuperCoins earned, redeemed or reversed.

### Supporting Entities

- **Address:** Stores customer delivery information.
- **Notification:** Represents an event that should be communicated to a customer or merchant.
- **Status History:** Records important state transitions for auditable business operations.

## 3. Entity Relationships

Conceptually:

```text
Merchant
  └── Products
       └── Inventory

Customer
  └── Orders
       ├── Suborders
       │    └── Order Items
       ├── Payment
       │    └── Refunds
       └── Reward Transactions

Order Items
  ├── Cancellations
  ├── Returns
  └── Exchanges
```

## 4. Important Domain Rules

1. A merchant can own multiple products.
2. A product belongs to one merchant.
3. A customer order can contain multiple merchant suborders.
4. A suborder belongs to one parent order and one merchant.
5. A suborder contains one or more order items.
6. An order item references a catalogue product but preserves purchase-time details.
7. Inventory must never become negative.
8. Stock reservations must be released when an order is cancelled or an eligible checkout expires.
9. Partial returns and cancellations must be supported at the quantity level.
10. Payment and refund operations must be safe against duplicate processing.
11. Customers and merchants must only access records they are authorized to access.

## 5. Modelling Principles

- Use relational entities and foreign keys rather than storing the entire order hierarchy as one nested database document.
- Keep historical order data independent of future catalogue changes.
- Represent important business operations explicitly instead of relying on a single status field.
- Preserve a history of important inventory and financial movements.
- Enforce ownership and authorization rules at the application and database levels where appropriate.

## 6. Initial Scope

The initial implementation will focus on:

- Merchants and customers
- Products and inventory
- Parent orders, suborders and order items
- Inventory reservations
- Basic payment records

Returns, exchanges, rewards and advanced payment workflows will be introduced progressively.