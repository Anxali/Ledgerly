# Ledgerly — Payment Lifecycle

## 1. Overview

Ledgerly supports online payments through an external payment gateway and Cash on Delivery.

Payment processing is separate from order processing because external payment operations cannot participate in ordinary PostgreSQL transactions.

## 2. Payment Methods

Initial supported methods:

- UPI
- Credit/debit cards
- Cash on Delivery

Only one payment method will be selected for a checkout in the initial design.

## 3. Payment States

Proposed payment states:

- `PENDING`
- `PROCESSING`
- `SUCCEEDED`
- `FAILED`
- `CANCELLED`
- `PARTIALLY_REFUNDED`
- `REFUNDED`

COD may use a separate collection status, such as:

- `AWAITING_COLLECTION`
- `COLLECTED`
- `COLLECTION_FAILED`

## 4. Online Payment Lifecycle

```text
Order Created
     |
     v
Payment Pending
     |
     v
Gateway Initiation
     |
     v
Customer Completes Payment
     |
     v
Gateway Confirmation
     |
     v
Payment Succeeded
     |
     v
Order Confirmed
```

Failure outcomes:

- Gateway initiation failure.
- Customer payment failure.
- Payment timeout.
- Delayed webhook.
- Duplicate webhook.
- Uncertain gateway response.

## 5. Webhook Processing

1. Receive the gateway webhook.
2. Verify its signature.
3. Identify the payment and gateway event.
4. Check whether the event has already been processed.
5. Validate the payment amount and currency against the expected values.
6. Update payment state using valid state transitions.
7. Advance the associated order workflow.
8. Record the event processing result.

Webhook processing must be idempotent.

## 6. Refund Lifecycle

Refunds may be full or partial.

Proposed refund states:

- `PENDING`
- `PROCESSING`
- `SUCCEEDED`
- `FAILED`

Refunds must be tracked separately from the original payment.

A successful cancellation or return does not automatically mean that the money has already been refunded.

## 7. Payment Integrity Rules

1. Never trust payment success reported by the frontend.
2. Verify gateway notifications.
3. Prevent duplicate payment event processing.
4. Validate amounts and currency.
5. Do not mark an order paid before confirmation.
6. Track refunds independently.
7. Preserve gateway references for reconciliation.
8. Handle delayed and out-of-order notifications safely.

## 8. Recovery and Reconciliation

If a payment's outcome is uncertain, Ledgerly must not blindly assume failure.

It should be able to:
- Query the gateway for payment status.
- Process delayed confirmation events.
- Retry eligible operations safely.
- Identify payments that disagree with local order records.
- Reconcile and correct inconsistent states.

## 9. Implementation Scope

Initially, payment processing may use a simulated gateway so we can implement and test the complete lifecycle without depending on a real payment provider.

A real gateway integration can follow once the core workflow is reliable.