# ADR-001: Parent Order and Merchant-Specific Suborders

**Status:** Accepted

## Context

Ledgerly is a multi-merchant commerce platform where customers can purchase products from multiple independent merchants through a single checkout experience.

Each merchant must independently manage order fulfilment, inventory and eligible cancellation, return and exchange operations.

A single customer purchase may therefore involve multiple merchants and independent fulfilment workflows.

## Decision

Ledgerly will use a parent order and merchant-specific suborder model.

- A parent order represents the customer's overall purchase.
- Each suborder represents the portion of the purchase belonging to an individual merchant.
- Each suborder contains the relevant order items.
- Each suborder is associated with exactly one merchant.
- The parent order maintains an overall view of the purchase.
- Suborders maintain independent fulfilment and merchant-specific lifecycle information.

## Alternatives Considered

### 1. Single order containing all merchant items

Rejected because merchant-specific fulfilment and lifecycle management become more complicated as the system evolves.

### 2. Independent orders for every merchant

Rejected because it separates a single customer checkout into multiple independent purchases and complicates the unified customer experience.

### 3. Parent order with merchant-specific suborders

Accepted because it supports unified customer checkout while preserving merchant-level operational independence.

## Consequences

### Benefits

- Independent merchant fulfilment.
- Support for partial cancellations and returns.
- Clear ownership of order items.
- Better separation of customer-facing and merchant-facing workflows.
- Easier extension to multi-merchant payment and refund handling.

### Engineering Considerations

- Parent and suborder status transitions must be coordinated.
- Payment allocation and refunds require careful modelling.
- Inventory reservations must be tracked at the appropriate item or merchant level.
- Partial failures must not leave related records inconsistent.
- Parent order status may need to be derived from suborder and item states.

## Future Considerations

The exact status model, payment allocation strategy and transaction boundaries will be established during domain and system design.