# 1. Product Overview

## 1.1 Product Vision

Ledgerly aims to provide a unified commerce backend that enables multiple independent merchants to operate within a shared marketplace.

Merchants can register their businesses, manage product catalogues, maintain inventory and fulfil customer orders. Customers can browse products from different merchants and purchase them through a unified shopping experience.

The platform coordinates the underlying commerce operations, including inventory management, order processing, payments, returns, refunds and customer rewards.

The long-term vision is to build a reliable and extensible backend capable of handling complex commerce workflows while maintaining data integrity, security and consistency.

## 1.2 Problem Statement

A multi-merchant commerce platform involves several interconnected business operations.

When a customer places an order, the system may need to:

- Verify product availability across merchants.
- Validate inventory quantities.
- Reserve or allocate stock.
- Create order and payment records.
- Process payments through external payment providers.
- Track fulfilment independently for different merchants.
- Handle cancellations, returns, exchanges and refunds.
- Update inventory and customer rewards accordingly.

These operations introduce engineering challenges, particularly when multiple requests occur simultaneously or when external services fail.

The system must prevent overselling, duplicate payment processing, unauthorized data access and inconsistent business records.

Ledgerly aims to solve these problems through carefully designed backend workflows, transactional database operations and reliable failure-handling mechanisms.

## 1.3 Target Users and Actors

### Platform Administrator

Responsible for managing the overall marketplace.

Responsibilities:
- Manage merchant accounts.
- Oversee marketplace operations.
- Define platform-level policies.
- Monitor orders and transactions.
- Handle platform-level disputes and operational issues.

### Merchant

An independent business registered on Ledgerly.

Responsibilities:
- Manage business information.
- Register and maintain products.
- Manage product prices and inventory.
- Receive customer orders.
- Process fulfilment.
- Handle eligible cancellations, returns and exchanges.

### Customer

An individual purchasing products through an e-commerce application integrated with Ledgerly.

Capabilities:
- Browse available products.
- Place orders containing products from different merchants.
- Select an available payment method.
- View order and payment status.
- Cancel eligible orders.
- Request returns and exchanges.
- Receive and redeem loyalty rewards.