# Ledgerly — Failure Scenarios and Reliability

## 1. Overview

Ledgerly must maintain consistent business data even when requests fail, external services become unavailable or multiple operations happen concurrently.

This document identifies important failure scenarios and the principles used to handle them.

## 2. Inventory Failures

### Scenario A: Concurrent Purchases

Two customers attempt to purchase the last available unit.

**Expected behaviour:**
- Database-level concurrency control ensures only one purchase reserves the unit.
- The other customer receives an insufficient stock response.
- Inventory never becomes negative.

### Scenario B: Checkout Abandoned

A customer reserves stock but never completes payment.

**Expected behaviour:**
- Reservation expires after a defined period.
- Stock is released.
- The order is moved to an appropriate terminal state.

### Scenario C: Duplicate Reservation Release

The same reservation is released more than once.

**Expected behaviour:**
- Reservation state prevents duplicate release.
- Inventory is not incremented twice.

## 3. Payment Failures

### Scenario A: Gateway Unavailable

The payment gateway cannot be reached.

**Expected behaviour:**
- Payment remains in an appropriate pending or failed state.
- Order is not incorrectly marked paid.
- Retry or recovery is possible.

### Scenario B: Payment Succeeds but Webhook Is Delayed

The gateway confirms payment, but Ledgerly has not received the event yet.

**Expected behaviour:**
- Payment outcome can be recovered through webhook retries or reconciliation.
- Ledgerly does not incorrectly process the order as unpaid forever.

### Scenario C: Duplicate Webhook

The gateway sends the same event multiple times.

**Expected behaviour:**
- Event identity and idempotency prevent duplicate processing.
- Payment and order are updated only once.

### Scenario D: Server Crashes During Payment Processing

Payment succeeds externally, but the server crashes before updating the database.

**Expected behaviour:**
- The payment can be identified and reconciled later.
- Retrying event processing does not create duplicate effects.

## 4. Order Failures

### Scenario A: Partial Merchant Fulfilment

One merchant fulfils their suborder while another cannot.

**Expected behaviour:**
- Each suborder maintains its own state.
- The parent order reflects partial fulfilment.
- One merchant's failure does not corrupt another merchant's fulfilment.

### Scenario B: Duplicate Checkout Request

The client retries a checkout request after a timeout.

**Expected behaviour:**
- Idempotency prevents duplicate orders for the same logical request.
- The client can retrieve the original operation result.

### Scenario C: Unauthorized Merchant Access

A merchant attempts to access another merchant's order.

**Expected behaviour:**
- Authorization checks reject the operation.
- No data is exposed or modified.

## 5. Cancellation and Return Failures

- Duplicate cancellation requests must not release inventory twice.
- A return must not be accepted beyond the eligible quantity.
- Returned stock must not become sellable before inspection.
- Refund failure must not erase a valid cancellation or return record.
- Replacement stock must be reserved safely during exchanges.

## 6. Reliability Techniques

### Database Transactions
Group related database changes into atomic transactions.

### Idempotency
Make retries safe for checkout, payment events, reservations and refunds.

### Concurrency Control
Use database locking and atomic updates where concurrent operations can conflict.

### State Validation
Allow only valid business state transitions.

### Reconciliation
Compare internal records with external gateway records to recover uncertain outcomes.

### Audit Logging
Maintain traceable records of important financial, inventory and order changes.

### Background Processing
Use asynchronous workers for tasks that should not block critical request processing.

## 7. Testing Strategy

Important failure scenarios must have automated tests.

Initial test priorities:

1. Two simultaneous purchases for the last available stock.
2. Duplicate checkout request.
3. Duplicate payment webhook.
4. Payment success followed by server failure.
5. Reservation expiry and release.
6. Partial order fulfilment.
7. Duplicate cancellation and return requests.
8. Unauthorized cross-merchant access.

## 8. Reliability Goals

Ledgerly should ensure:

- No negative inventory.
- No duplicate financial processing.
- No unauthorized cross-merchant access.
- No loss of important order or payment history.
- Safe retry and recovery of critical operations.
- Consistent order, inventory and payment records.