---
title: "Why POS Checkout Totals Must Be Calculated on the Server"
date: "2026-12-15"
summary: "Lessons from building Selo: keeping inventory, payments, and loyalty balances consistent with server-side pricing, database transactions, and idempotency keys."
tags:
  - Backend
  - MySQL
  - Architecture
published: true
---

When building a retail POS system like **Selo**, it is tempting to calculate cart totals, discounts, and loyalty points on the frontend and send the final number to the API.

That shortcut breaks down quickly as soon as prices change, units differ (such as bottles vs. cartons), or a cashier retries a slow request.

## 1. Never trust client-submitted totals

Instead of accepting prices or totals from the client, the checkout endpoint should only receive:

- Product ID and selected selling unit ID
- Quantity
- Optional loyalty points to redeem
- Payment method (`CASH` or `QR`)

The Express service then fetches the current product unit price and base-unit conversion factor directly from MySQL and computes the line totals and final amount on the server.

## 2. Wrap stock, payment, and loyalty writes in one transaction

A single checkout touches multiple tables:

1. Deduct base-unit stock from inventory
2. Record stock movement history
3. Save the sale and sale items
4. Update customer loyalty points

Running these steps inside a database transaction with row locking ensures that two concurrent checkouts cannot oversell the same remaining stock.

## 3. Guard retries with idempotency keys

On unstable connections, a client might submit the same checkout request twice. Storing an idempotency key per checkout attempt lets the backend return the original transaction result instead of creating a duplicate sale and deducting stock twice.

## 4. Preserve historical snapshots

Catalog prices and unit names can change later. Saving a snapshot of the product name, unit, conversion factor, and unit price on each sale item keeps receipts and partial returns accurate long after the original sale.
