# Ledgerly — API Design

## 1. Overview

Ledgerly exposes RESTful APIs consumed by external applications and authorized platform users.

APIs use JSON for request and response bodies and HTTP status codes to communicate operation outcomes.

## 2. API Conventions

- Base path: `/api/v1`
- Data format: JSON
- HTTP methods: GET, POST, PATCH, DELETE
- Resource names: plural nouns
- Authentication: token-based authentication
- Authorization: role and resource ownership checks

Example:

`GET /api/v1/products`

## 3. API Modules and Initial Endpoints

### Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

### Merchants
- `POST /merchants`
- `GET /merchants/:merchantId`
- `PATCH /merchants/:merchantId`

### Customers
- `POST /customers`
- `GET /customers/me`
- `PATCH /customers/me`
- `GET /customers/me/addresses`
- `POST /customers/me/addresses`

### Products
- `POST /products`
- `GET /products`
- `GET /products/:productId`
- `PATCH /products/:productId`
- `DELETE /products/:productId`

### Inventory
- `GET /products/:productId/inventory`
- `PATCH /products/:productId/inventory`
- `GET /inventory/movements`

### Orders
- `POST /orders`
- `GET /orders/:orderId`
- `GET /orders`
- `GET /orders/:orderId/suborders`
- `POST /suborders/:suborderId/cancellations`

### Payments
- `POST /orders/:orderId/payments`
- `GET /payments/:paymentId`
- `POST /webhooks/payments/:provider`
- `POST /payments/:paymentId/refunds`

### Returns and Exchanges
- `POST /order-items/:orderItemId/returns`
- `GET /returns/:returnId`
- `POST /order-items/:orderItemId/exchanges`

### Rewards
- `GET /customers/me/rewards`
- `GET /customers/me/rewards/transactions`

These endpoints are an initial resource map. Exact request and response contracts will be defined during implementation.

## 4. Request and Response Structure

Example request:

`POST /api/v1/orders`

```json
{
  "items": [
    {
      "productId": "product-123",
      "quantity": 2
    },
    {
      "productId": "product-456",
      "quantity": 1
    }
  ],
  "addressId": "address-123",
  "paymentMethod": "UPI"
}
```

Example success response:

```json
{
  "success": true,
  "data": {
    "orderId": "order-123",
    "status": "PENDING_PAYMENT"
  }
}
```

Example error response:

```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_STOCK",
    "message": "Requested quantity is unavailable."
  }
}
```

## 5. HTTP Status Codes

| Status | Usage |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Successful request without response body |
| 400 | Invalid request |
| 401 | Unauthenticated |
| 403 | Unauthorized |
| 404 | Resource not found |
| 409 | Business conflict |
| 422 | Valid syntax but invalid business input |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

## 6. API Security

- Authenticate protected requests.
- Enforce role-based and resource-level authorization.
- Validate all incoming request data.
- Prevent merchants from accessing other merchants' resources.
- Prevent customers from accessing other customers' orders.
- Never trust client-provided prices or payment status.
- Verify payment gateway webhook signatures.
- Use idempotency keys for operations that must not execute twice.

## 7. API Design Principles

1. Keep endpoints resource-oriented.
2. Use consistent naming and response structures.
3. Support pagination for collection endpoints.
4. Return meaningful error codes.
5. Avoid exposing internal database implementation details.
6. Document API contracts as they stabilize.
7. Use versioning to manage future API changes.