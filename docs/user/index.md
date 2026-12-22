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
| Export to Excel, or import ASNs and bins | [Excel Import & Export](/user/excel-import-export) |
| Check barcode and RFID support | [Barcode & RFID](/user/barcode-rfid) |

## Workflow Flowchart

The full process on one page, from set-up to invoice.

![WMS end-to-end workflow](/screenshots/wms_workflow_flowchart.png)

<a href="/downloads/WMS-Workflow-Flowchart.pdf" download>Download the flowchart (PDF)</a>

## How the System Works — End to End

Every warehouse operation follows this flow. The **Warehouse Job Record** sits at the center, connecting all the pieces together:

```mermaid
graph TD
    JOB["📁 Warehouse Job Record<br/>Central tracking document"]

    subgraph SETUP ["⚙️ One-Time Setup"]
        S1[👤 Create Client Account] --> S2[📦 Add Items + Client SKUs]
        S2 --> S3[🏭 Set Up Warehouses & Bins]
        S3 --> S4[📋 Configure Inventory Policy]
        S4 --> S5[💲 Create Rate Card]
    end

    subgraph INBOUND ["📥 Inbound — Goods Coming In"]
        A[📋 Create ASN<br/>Client notifies of shipment] -->|Truck arrives| B[📦 Receiving<br/>Count and check goods at dock]
        B -->|Auto-created| C[📋 Putaway Tasks<br/>Move goods to storage bins]
        B -->|Auto-created| B2[💰 Receiving charge logged]
        C -->|Operator completes| C2[📊 Stock moved to bin]
    end

    subgraph OUTBOUND ["📤 Outbound — Goods Going Out"]
        D[🛒 Create Client Order<br/>Client requests shipment] -->|Submit allocates stock| E[📦 Create Wave<br/>Group orders for picking]
        E -->|Release wave| F[🗂️ Pick Tasks<br/>Operators collect items from bins]
        F -->|Complete pick| G[📦 Pack Tasks<br/>Pack items into cartons]
        G -->|Complete pack| H[🚚 Delivery Note Created<br/>Goods leave warehouse]
        G -->|Auto-created| H2[💰 Pick + Pack + Ship charges]
    end

    subgraph BILLING ["💰 Billing & Review"]
        I[📊 Review Billing Transactions]
        I --> J[📄 Generate Sales Invoice]
        J --> K[📈 Check Job P&L]
    end

    S5 --> JOB
    JOB --> A
    JOB --> D
    C2 --> D
    H --> I
    I --> K

    style JOB fill:#1565C0,color:#fff,stroke:#0D47A1,stroke-width:3px
    style S1 fill:#78909C,color:#fff
    style S2 fill:#78909C,color:#fff
    style S3 fill:#78909C,color:#fff
    style S4 fill:#78909C,color:#fff
    style S5 fill:#78909C,color:#fff
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#E3F2FD,stroke:#90CAF9
    style B2 fill:#FFF3E0,stroke:#FFB74D
    style C2 fill:#E8F5E9,stroke:#81C784
    style D fill:#4CAF50,color:#fff
    style E fill:#2196F3,color:#fff
    style F fill:#FF9800,color:#fff
    style G fill:#9C27B0,color:#fff
    style H fill:#4CAF50,color:#fff
    style H2 fill:#FFF3E0,stroke:#FFB74D
    style I fill:#FFF3E0,stroke:#FFB74D
    style J fill:#9C27B0,color:#fff
    style K fill:#E8F5E9,stroke:#81C784
```

## Typical Day-to-Day Workflow

```mermaid
graph TD
    subgraph MORNING ["☀️ Morning — Inbound"]
        A[📋 Create ASN<br/>Client notifies of shipment] -->|Truck arrives| B[📦 Receiving<br/>Count and check goods]
        B -->|Auto| C[📋 Putaway Tasks<br/>Move goods to storage bins]
        B -->|Auto| BC[💰 Receiving charge logged]
    end
    subgraph AFTERNOON ["🌤️ Afternoon — Outbound"]
        D[🛒 Create Client Order<br/>Client requests shipment] -->|Submit| E[📦 Create Wave<br/>Group orders for picking]
        E -->|Release| F[🗂️ Pick Tasks<br/>Operators collect items]
        F -->|Complete| G[📦 Pack Tasks<br/>Pack into cartons]
        G -->|Complete| H[🚚 Goods Shipped<br/>Delivery Note created]
    end
    subgraph EOD ["🌙 End of Day"]
        I[💰 Review Billing<br/>Check daily charges]
        J[📊 Review Reports<br/>Stock levels & activity]
    end
    C --> D
    H --> I
    H --> J

    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#E3F2FD,stroke:#90CAF9
    style BC fill:#FFF3E0,stroke:#FFB74D
    style D fill:#4CAF50,color:#fff
    style E fill:#2196F3,color:#fff
    style F fill:#FF9800,color:#fff
    style G fill:#9C27B0,color:#fff
    style H fill:#4CAF50,color:#fff
    style I fill:#FFF3E0,stroke:#FFB74D
    style J fill:#E3F2FD,stroke:#90CAF9
```

### Morning -- Inbound

1. Client tells you goods are coming -- you create an [ASN](/user/asn)
2. Goods arrive at the dock -- you do [Receiving](/user/receiving)
3. System creates [Putaway Tasks](/user/putaway) -- operators move goods to bins

### Afternoon -- Outbound

4. Client sends orders -- you create [Client Orders](/user/client-order)
5. You group orders into a [Wave](/user/wave) and release it
6. Operators [Pick & Pack](/user/pick-pack) the orders
7. Goods ship out the door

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
