# Outbound Workflow: Order → Wave → Pick → Pack → Ship

The outbound workflow manages the fulfillment of client orders — from the moment a client submits an order through picking, packing, and shipping. The process is designed for multi-order batch efficiency using Wave picking.

::: tip Warehouse Job Record
All outbound documents (Client Order, Wave, Pick Task, Pack Task, Delivery Note) can be linked to a [Warehouse Job Record](/user/warehouse-job). Create a Client Order from the Job Record using **Create → Create Client Order** to auto-link everything.
:::

## Flow Diagram

```mermaid
graph TD
    JOB["📁 Warehouse Job Record"] -->|Create Order from Job| A
    A[📋 Create Client Order<br/>Order details + line items] -->|Submit| B{Stock Allocation}
    B -->|Fully allocated| C[✅ Status: Allocated]
    B -->|Partial stock| D[⚠️ Status: Confirmed]
    C --> E[📦 Create Wave<br/>Group orders for one pick run]
    D --> E
    E -->|Release Wave| F[📋 Pick Tasks Created<br/>One per bin / order]
    F -->|Operator picks items| G[✅ Complete Pick Task]
    G -->|Automatic| H[📦 Pack Task Created<br/>Packer stages and packs]
    G -->|Automatic| I[💰 Picking Fee Logged]
    H -->|Operator packs| J[✅ Complete Pack Task]
    J -->|Automatic| K[🚚 Delivery Note Created<br/>Stock moved: Bin → Dispatch]
    J -->|Automatic| L[💰 Pack + Ship Fee Logged]
    K --> M[🎉 Order Shipped / Closed]

    style JOB fill:#1565C0,color:#fff,stroke:#0D47A1,stroke-width:2px
    style A fill:#4CAF50,color:#fff
    style B fill:#FF9800,color:#fff
    style C fill:#4CAF50,color:#fff
    style D fill:#FFC107,color:#333
    style E fill:#2196F3,color:#fff
    style F fill:#E3F2FD,stroke:#90CAF9
    style G fill:#4CAF50,color:#fff
    style H fill:#E3F2FD,stroke:#90CAF9
    style I fill:#FFF3E0,stroke:#FFB74D
    style J fill:#4CAF50,color:#fff
    style K fill:#E8F5E9,stroke:#81C784
    style L fill:#FFF3E0,stroke:#FFB74D
    style M fill:#607D8B,color:#fff
```

---

## Step 1: Create a Client Order

A **Client Order** is the 3PL's equivalent of a sales order — it represents a client's request to ship specific items to a specific destination.

### How to Create

1. Go to **Warehouse 3PL → Client Order → New**
2. Set **Client** (the 3PL customer fulfilling the order)
3. Set **Order Date** and **Required Delivery Date**
4. Set **Ship To** address (or select from client's address book)
5. Set **Carrier** and **Service Level** (Standard / Express / Overnight)
6. Add items in the **Order Items** table:
   - **Item** (or Client SKU)
   - **Ordered Qty**
   - **UOM**
   - **Lot / Batch** (if client specifies a specific batch)
7. Save the Client Order

### Key Fields

| Field | Required | Description |
|-------|----------|-------------|
| Client | Yes | Which 3PL client owns this order |
| Order Date | Yes | When the order was received |
| Required Delivery Date | Yes | Latest ship date |
| Ship To | Yes | Destination address |
| Carrier | No | Shipping carrier (FedEx, UPS, etc.) |
| Service Level | No | Shipping speed |
| Client Reference | No | Client's own order ID / PO number |
| Priority | No | Normal / Rush / Critical |
| Items | Yes | Line items with qty |

![Client Order Form](/screenshots/10_client_order_form.png)

### On Submit: Inventory Allocation

When the Client Order is submitted, the system automatically **allocates inventory**:

1. The Inventory Policy is resolved for the client (see [Policy Engine](/guide/policy-engine))
2. Available stock is selected using the configured method (FIFO, FEFO, etc.)
3. Specific batches and bin locations are reserved against this order
4. Order status changes to **Allocated**

::: warning
If there is insufficient stock to fulfill the order, submission will fail with an "Insufficient Stock" error. You can submit a partial order by reducing the quantity, or wait for inbound stock to arrive.
:::

### Order Status Lifecycle

| Status | Meaning | Trigger |
|--------|---------|---------|
| Draft | Order received, not yet confirmed | Save |
| Confirmed | Under review, not yet allocated | Manual |
| Allocated | Stock reserved for this order | Submit |
| Picking | Pick Tasks created and in progress | Wave Release |
| Packing | All picks done, Pack Task created | Pick complete |
| Shipped | Delivery Note created | Pack complete |
| Closed | Billing done, order complete | Manual / Auto |
| Cancelled | Order cancelled, allocation released | Cancel |

```mermaid
graph LR
    A[Draft] -->|Save + Submit| B[Confirmed]
    B -->|Stock allocated| C[Allocated]
    C -->|Wave Release| D[Picking]
    D -->|Pick Complete| E[Packing]
    E -->|Pack Complete| F[Shipped]
    F -->|Billing done| G[Closed]
    B -->|Cancel| H[Cancelled]
    C -->|Cancel| H

    style A fill:#9E9E9E,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#03A9F4,color:#fff
    style D fill:#FF9800,color:#fff
    style E fill:#9C27B0,color:#fff
    style F fill:#4CAF50,color:#fff
    style G fill:#607D8B,color:#fff
    style H fill:#F44336,color:#fff
```

---

## Step 2: Create a Wave

A **Wave** groups multiple Client Orders together for efficient batch picking. Instead of picking one order at a time (which wastes travel time), a wave lets one picker collect items for many orders in a single sweep of the warehouse.

### How to Create

1. Go to **Warehouse 3PL → Wave → New**
2. Set **Wave Date** and **Shift** (Morning / Afternoon / Evening)
3. Use the **Add Orders** button to select Allocated Client Orders
4. Review the wave summary — total lines, total units, total orders
5. Save the Wave

![Wave List](/screenshots/11_wave_list.png)

::: tip
Group orders by zone (all Zone A orders in one wave) or by carrier cutoff (all FedEx 3pm orders together). This minimizes picker travel and ensures orders ship on time.
:::

### Wave Strategies

| Strategy | Best For |
|----------|---------|
| Zone-based | Large warehouses — reduce picker travel |
| Carrier cutoff | Ensure same-day ship by carrier cutoff time |
| Client-based | Dedicated clients with SLA agreements |
| Single order | Rush/priority orders that can't wait for batch |

---

## Step 3: Release Wave

**Releasing** the Wave generates Pick Tasks and starts the picking process.

1. Open the Wave
2. Click **Release Wave**
3. The system creates one Pick Task per order-line per bin location
   - If an order line spans multiple bins (due to allocation), separate Pick Tasks are created per bin
4. Wave status changes to **Picking In Progress**
5. Pick Tasks are now visible to operators

::: info
The Release action is irreversible. Once released, the wave's order list is locked. To add more orders, create a new wave.
:::

---

## Step 4: Complete Pick Tasks

**Pick Tasks** are the instructions operators use to physically collect items from bins. Each task specifies exactly where to go and how much to pick.

### Operator Workflow

1. Go to **Warehouse 3PL → Pick Task** (or use mobile scanner)
2. Filter by Status = "Open" and sort by Location (for efficient travel)
3. Open a Pick Task and review:
   - Bin address (Zone / Aisle / Rack / Level / Bin)
   - Item and quantity to pick
   - Batch / lot to pick from (if specified)
4. Physically pick the items from the bin
5. Confirm the picked quantity (may be less if bin is short)
6. If using a scanner, scan the bin barcode to confirm location
7. Click **Mark Complete**

![Pick Task List](/screenshots/12_pick_task_list.png)

### Short Picks

If a bin has fewer items than expected:

1. Enter the actual **Picked Qty** (less than requested)
2. The system flags the order line as short-picked
3. The system checks other bins for the remaining quantity
4. A new Pick Task is created for the remaining quantity if stock exists elsewhere
5. If no more stock, the order is partially fulfillable — escalate to client

### When All Picks Are Done

Once all Pick Tasks for an order are completed:

1. The Client Order status changes to **Packing**
2. A **Pack Task** is automatically created for the order

---

## Step 5: Complete Pack Task

A **Pack Task** instructs the packer to verify, consolidate, and package the picked goods for shipment.

### Packer Workflow

1. Go to **Warehouse 3PL → Pack Task** (or use workstation screen)
2. Open the Pack Task for the order
3. Verify all picked items are present (match to pick list)
4. Pack into boxes/cartons — record:
   - **Number of Packages**
   - **Package Weight** (each)
   - **Package Dimensions** (for carrier rate shopping)
   - **Tracking Numbers** (entered after label generation)
5. Click **Complete Pack Task**

![Pack Task List](/screenshots/13_pack_task_list.png)

### What Happens on Complete Pack

Completing a Pack Task triggers:

1. **Delivery Note** is created in ERPNext:
   - Items move from bin warehouses to Dispatch warehouse
   - Delivery Note is in Submitted state
   - Client Order is linked
2. **Billing Transactions** are created:
   - Pick: Qty × Pick Rate (from Rate Card)
   - Pack: Order Lines × Pack Rate
   - Ship: 1 × Shipping Rate per shipment
3. Client Order status → **Shipped**

::: tip
If you generate shipping labels from a carrier API (FedEx, UPS, ShipStation), the tracking numbers can be automatically populated into the Pack Task and passed to the Delivery Note.
:::

### Delivery Note

The created Delivery Note is a standard ERPNext document. From it you can:

- Print a packing slip
- Email the dispatch confirmation to the client
- View the stock ledger entries for the shipment
- Trigger downstream accounting if needed

See the [Delivery Note list](/screenshots/20_delivery_note_list.png) for reference.
