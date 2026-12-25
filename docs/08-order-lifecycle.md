# Ledgerly — Order Lifecycle

## 1. Overview

The order lifecycle describes how a customer order moves from checkout through payment and fulfilment to completion or cancellation.

Ledgerly maintains a parent order and merchant-specific suborders.

## 2. Parent Order States

Initial proposed states:

- `PENDING_PAYMENT`
- `CONFIRMED`
- `PROCESSING`
- `PARTIALLY_FULFILLED`
- `FULFILLED`
- `CANCELLED`

The parent order represents the overall customer purchase.

Its status should reflect the progress of its suborders.

## 3. Suborder States

Initial proposed states:

- `PENDING_PAYMENT`
- `CONFIRMED`
- `PROCESSING`
- `SHIPPED`
- `DELIVERED`
- `CANCELLED`

Each merchant manages its own suborder independently.

## 4. Order Lifecycle

```text
       Checkout
          |
          v
   PENDING_PAYMENT
          |
          v
      CONFIRMED
          |
          v
      PROCESSING
          |
          v
       SHIPPED
          |
          v
       DELIVERED
```

Alternative outcomes:

- Payment failure can lead to cancellation after the payment outcome is established.
- Eligible cancellations can occur before fulfilment progresses too far.
- Different suborders can reach different states at the same time.

## 5. Parent and Suborder Relationship

Example:

```text
Order #101
  |
  |---- Suborder A: DELIVERED
  |
  |---- Suborder B: SHIPPED
  |
  |---- Suborder C: PROCESSING
```

The parent order should not be marked fully fulfilled while some suborders remain incomplete.

Parent status will be derived or updated using the states of its suborders according to explicit aggregation rules.

## 6. Cancellation

Cancellations may apply to:
- Entire parent orders.
- Individual suborders.
- Eligible quantities of individual order items.

Cancellation eligibility depends on fulfilment state and business policy.

Inventory and refunds must be handled according to the stage of fulfilment and payment.

## 7. State Transition Rules

1. Only valid state transitions are permitted.
2. Merchants can only update their own suborders.
3. Customers can only request cancellation for their own eligible purchases.
4. A delivered order cannot return to processing through an ordinary status update.
5. Partial fulfilment must be represented correctly.
6. Every important transition must be recorded in status history.

## 8. Implementation Notes

Order status must not be treated as the only source of truth for all business operations.

Payment, fulfilment, cancellation and returns have distinct lifecycles and must be tracked separately.

Exact transition rules will be enforced in the order business logic and tested during implementation.