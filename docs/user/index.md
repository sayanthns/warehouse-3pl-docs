# User Guide

Welcome to the Warehouse 3PL User Guide. This guide explains every feature of the system with step-by-step instructions.

Whether you work on the warehouse floor, in the office, or manage operations, this guide will walk you through each task clearly and simply.

## Who is this for?

- **Warehouse operators** -- receiving goods, putting them away, picking orders, packing shipments
- **Office staff** -- creating orders, managing client accounts, handling billing
- **Managers** -- monitoring daily operations, reviewing reports, setting up policies

## Quick Navigation

| I want to... | Go to |
|---|---|
| Set up a new client | [Client Setup](/user/client-setup) |
| Add items to the system | [Items & Client Items](/user/items) |
| Set up warehouse bins | [Warehouses & Locations](/user/warehouse) |
| Configure rules (FIFO/FEFO etc.) | [Inventory Policies](/user/inventory-policy) |
| Set pricing for a client | [Rate Cards](/user/rate-card) |
| **Track a full job end-to-end** | **[Warehouse Job Record](/user/warehouse-job)** |
| Receive incoming goods | [ASN (Incoming Goods Notice)](/user/asn) |
| Check in a shipment at the dock | [Receiving Goods](/user/receiving) |
| Put away goods to bins | [Putaway Tasks](/user/putaway) |
| Process a customer order | [Client Orders](/user/client-order) |
| Group orders for picking | [Waves (Batch Processing)](/user/wave) |
| Pick and pack an order | [Picking & Packing](/user/pick-pack) |
| Check billing charges | [Billing & Charges](/user/billing) |
| View stock levels | [Reports & Stock Checks](/user/reports) |
| **Work from a phone** (video and app download) | **[Mobile App](/user/mobile-app)** |
| Export to Excel, or import ASNs and bins | [Excel Import & Export](/user/excel-import-export) |
| Check barcode and RFID support | [Barcode & RFID](/user/barcode-rfid) |

## How the System Works — End to End

Every warehouse operation follows this flow. The **Warehouse Job Record** sits at the center, connecting all the pieces together:

<FlowMap name="endToEnd" />

<Flow name="endToEnd" />

<a href="/downloads/WMS-Workflow-Flowchart.pdf" download>Download this flow as a one-page PDF</a>

## Typical Day-to-Day Workflow

<FlowMap name="day" />

<Flow name="day" />

### Morning -- Inbound

1. Client tells you goods are coming -- you create an [ASN](/user/asn)
2. Goods arrive at the dock -- you do [Receiving](/user/receiving)
3. System creates [Putaway Tasks](/user/putaway) -- operators move goods to bins

### Afternoon -- Outbound

4. Client sends orders -- you create [Client Orders](/user/client-order)
5. You group orders into a [Wave](/user/wave) and release it
6. Operators [Pick & Pack](/user/pick-pack) the orders
7. Goods leave -- you create the Delivery Note and the order is Shipped

Operators can do steps 2, 3, 6 and 7 from the [mobile app](/user/mobile-app).

### End of Day

8. Check [Billing](/user/billing) charges for the day
9. Review [Reports](/user/reports) for stock levels and activity
10. Check [Job Record](/user/warehouse-job) dashboards for overall status

## Before You Start

Make sure these are set up first (usually done once by a manager):

1. [Client accounts](/user/client-setup) for each customer
2. [Items](/user/items) for each product you store
3. [Warehouse locations](/user/warehouse) (bins) where goods are stored
4. [Inventory policies](/user/inventory-policy) (rules like FIFO or FEFO)
5. [Rate cards](/user/rate-card) (pricing for each client)

Then for each new engagement, create a [Warehouse Job Record](/user/warehouse-job) to track everything in one place.

::: tip Need help?
If something is not working as expected, check the **warning** boxes on each page. They explain common problems and how to fix them.
:::
