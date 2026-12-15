---
title: "Designing Seat Availability and Booking State in QuickSeat"
date: "2026-12-10"
summary: "How QuickSeat models cinemas, showtimes, seat states, reservation countdowns, and staff QR ticket validation on one Spring Boot and PostgreSQL backend."
tags:
  - Backend
  - PostgreSQL
  - Architecture
published: true
---

A cinema booking flow looks straightforward from the outside: pick a movie, choose seats, and get a ticket. Behind the UI, however, multiple users can look at the same showtime at the exact same moment.

While building **QuickSeat**, the core challenge was keeping seat availability, showtime rules, and ticket validation consistent across customer, staff, and admin roles.

## 1. Model the cinema structure clearly

Before a single seat can be booked, the database needs clear relationships between:

- **Cinemas and screens** — each cinema owns multiple screens
- **Seats and seat types** — each screen defines its layout with normal and couple seats
- **Showtimes** — each showtime links a movie, a screen, a start time, and seat pricing

Separating screen seat layouts from per-showtime bookings keeps seat availability tied to a specific showtime rather than mutating the physical screen definition.

## 2. Prevent conflicting showtimes early

Scheduling mistakes create downstream booking bugs. Admin showtime creation enforces overlap prevention rules so two movies cannot be assigned to the same screen at conflicting times.

## 3. Treat seat status as backend state

In the seat map, a seat is not just "free" or "taken." It moves through explicit states:

1. **Available** — open for selection
2. **Held / Reserved** — temporarily locked during an active booking countdown
3. **Booked** — confirmed after the demonstration payment step
4. **Unavailable** — blocked or unusable for that showtime

Controlling the reservation countdown on the backend prevents expired holds from blocking seats indefinitely and stops conflicting bookings from succeeding at confirmation time.

## 4. Connect booking to staff operations with QR tickets

Once a booking is confirmed, QuickSeat generates a ticket with a QR code. On the staff side, the same Spring Boot API powers QR scanning, ticket status checks, and showtime seat-status views—turning the customer booking flow directly into an operational check-in workflow.
