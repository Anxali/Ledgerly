# Ledgerly — Business Rules

## 1. Overview

Business rules define the conditions, restrictions and expected behaviour governing Ledgerly's operations.

These rules must be enforced by the backend and must not depend on frontend validation alone.

## 2. Merchant Rules

1. A merchant can manage only its own products, inventory and suborders.
2. Every product must belong to exactly one merchant.
3. Merchants cannot modify another merchant's catalogue or fulfilment records.
4. Merchants must be registered and authorized before selling products.
5. Product prices and availability are controlled by their owning merchant.

## 3. Product Rules

1. Every product must have a valid name, price and merchant association.
2. Product prices cannot be negative.
3. Products can be marked active or inactive.
4. Inactive products cannot be purchased.
5. Purchase quantity restrictions must be enforced.
6. Products may have different return and exchange eligibility policies.
7. Product catalogue updates must not modify historical order details.

## 4. Inventory Rules

1. Inventory must never become negative.
2. A customer cannot purchase more units than the available stock.
3. Available stock is calculated as:

   `Available Stock = On-hand Stock - Reserved Stock`

4. Stock must be reserved during checkout.
5. Reservations must have an expiry mechanism.
6. Expired or cancelled reservations must release stock.
7. Stock must only be replenished after an eligible return has been inspected and accepted.
8. Every inventory adjustment must have a corresponding movement record.

## 5. Customer and Checkout Rules

1. Customers can only access their own profiles, addresses and orders.
2. A checkout can contain products from multiple merchants.
3. One checkout creates one parent order with separate merchant-specific suborders.
4. The backend must calculate prices using trusted catalogue data, never client-provided prices.
5. All products must satisfy availability and purchase restrictions before checkout proceeds.
6. Delivery restrictions must be validated against the selected address.
7. Only one payment method is supported per checkout initially.
8. Repeated checkout requests must not create duplicate orders.

## 6. Order Rules

1. Every order belongs to one customer.
2. Every suborder belongs to one parent order and one merchant.
3. Every order item belongs to one suborder.
4. Order items must preserve product details and prices at purchase time.
5. Suborders can progress independently.
6. Parent order status must reflect the state of its suborders.
7. Order state transitions must follow permitted business rules.
8. Eligible partial cancellations must not affect unrelated items.
9. Important order status changes must be recorded.

## 7. Payment Rules

1. Payment status must never be trusted from the frontend.
2. Online payments require gateway confirmation.
3. Payment amounts and currencies must be validated.
4. Duplicate gateway events must not result in duplicate processing.
5. A failed payment must not lead to order fulfilment.
6. Refunds must be tracked independently from cancellations and returns.
7. Partial refunds must be supported where applicable.
8. COD payments are considered collected only after collection confirmation.

## 8. Cancellation and Return Rules

1. Cancellation eligibility depends on the current order and fulfilment state.
2. Customers can only cancel eligible quantities of their own purchases.
3. Return requests must satisfy product eligibility and return-window policies.
4. Partial returns must be supported.
5. Returned products must be inspected before being added back to sellable inventory.
6. Refund eligibility and refund processing must be tracked separately.
7. Exchange requests require replacement product availability.
8. Duplicate cancellation, return or exchange operations must not create duplicate effects.

## 9. Rewards Rules

1. Rewards are earned only on eligible completed purchases.
2. Reward balances must not become negative.
3. Rewards may be redeemed only when sufficient balance exists.
4. Eligible cancellations and returns must trigger applicable reward reversals.
5. Every reward credit or debit must have a transaction record.
6. Duplicate reward processing must be prevented.

## 10. Platform-Wide Rules

1. Authentication is required for protected operations.
2. Role-based and resource-level authorization must be enforced.
3. All incoming data must be validated by the backend.
4. Critical database changes must maintain transactional consistency.
5. Retried operations must not duplicate their effects.
6. Financial, order and inventory history must remain auditable.
7. Sensitive payment credentials must not be stored by Ledgerly.
8. Important business operations must follow explicit state transitions.