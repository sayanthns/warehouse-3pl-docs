# End-to-End Flow: How It All Works Together

This page explains how the entire Warehouse 3PL system works from start to finish — from initial setup, through daily operations, to billing and reporting. Use this as your complete reference for understanding the flow.

## One-Page Flowchart

![WMS end-to-end workflow](/screenshots/wms_workflow_flowchart.png)

<a href="/downloads/WMS-Workflow-Flowchart.pdf" download>Download the flowchart (PDF)</a>

## The Big Picture

```mermaid
graph TD
    subgraph SETUP ["⚙️ One-Time Setup"]
        S1["👤 Client Account<br/>(Customer with is_3pl_client)"]
        S2["📦 Items + Client Items<br/>(SKU mapping)"]
        S3["🏭 Warehouses + Locations<br/>(Zones, Aisles, Bins)"]
        S4["📋 Inventory Policy<br/>(FIFO / FEFO / putaway rules)"]
        S5["💲 Rate Card<br/>(Per-activity pricing)"]
        S1 --> S2 --> S3 --> S4 --> S5
    end

    subgraph JOB_MGMT ["📁 Job Management"]
        JOB["Warehouse Job Record<br/>Central tracking hub"]
    end

    subgraph INBOUND ["📥 Inbound"]
        A1["📋 ASN<br/>Advance notice of arrival"]
        A2["📦 Receiving<br/>Dock count + verification"]
        A3["📊 Stock Entry (Receipt)<br/>$0 value into Staging"]
        A4["📋 Putaway Task<br/>Move from Staging to Bin"]
        A5["📊 Stock Entry (Transfer)<br/>Staging → Storage Bin"]
        A1 --> A2
        A2 -->|auto| A3
        A2 -->|auto| A4
        A4 --> A5
    end

    subgraph OUTBOUND ["📤 Outbound"]
        B1["🛒 Client Order<br/>Fulfillment request"]
        B2["📦 Wave<br/>Batch orders together"]
        B3["🗂️ Pick Task<br/>Collect items from bins"]
        B4["📦 Pack Task<br/>Pack into cartons"]
        B5["🚚 Delivery Note<br/>Goods leave warehouse"]
        B1 -->|allocate stock| B2
        B2 -->|release| B3
        B3 -->|complete| B4
        B4 -->|complete| B5
    end

    subgraph BILLING ["💰 Billing"]
        C1["🧾 Billing Transactions<br/>Auto-logged per activity"]
        C2["📄 Sales Invoice<br/>Monthly invoice to client"]
        C1 --> C2
    end

    S5 --> JOB
    JOB --> A1
    JOB --> B1
    A2 -->|auto| C1
    A4 -->|auto| C1
    B3 -->|auto| C1
    B4 -->|auto| C1
    A5 --> B1
    B5 --> C2

    style JOB fill:#1565C0,color:#fff,stroke:#0D47A1,stroke-width:3px
    style S1 fill:#78909C,color:#fff
    style S2 fill:#78909C,color:#fff
    style S3 fill:#78909C,color:#fff
    style S4 fill:#78909C,color:#fff
    style S5 fill:#78909C,color:#fff
    style A1 fill:#4CAF50,color:#fff
    style A2 fill:#2196F3,color:#fff
    style A3 fill:#E3F2FD,stroke:#90CAF9
    style A4 fill:#E3F2FD,stroke:#90CAF9
    style A5 fill:#E3F2FD,stroke:#90CAF9
    style B1 fill:#4CAF50,color:#fff
    style B2 fill:#2196F3,color:#fff
    style B3 fill:#FF9800,color:#fff
    style B4 fill:#9C27B0,color:#fff
    style B5 fill:#4CAF50,color:#fff
    style C1 fill:#FFF3E0,stroke:#FFB74D
    style C2 fill:#9C27B0,color:#fff
```

---

## Phase 1: One-Time Setup

Before any warehouse activity can happen, a manager must configure five things. These are done once per client and rarely change.

### Step-by-step

| Step | What to do | Where | Details |
|------|-----------|-------|---------|
| 1 | **Create Client Account** | Customer list | Check "Is 3PL Client", set Client Code, Default Temp Zone |
| 2 | **Add Items** | Item list | Set Storage Temperature Zone, Velocity Class, Lot Tracking |
| 3 | **Map Client SKUs** | Client Item list | Link client's SKU codes to internal ERPNext Items |
| 4 | **Set Up Warehouses** | Warehouse list | Create zones (Frozen, Ambient, etc.) with Locations (bins) |
| 5 | **Create Inventory Policy** | Inventory Policy | Set FIFO/FEFO/LIFO, putaway strategy, QC rules per client |
| 6 | **Create Rate Card** | Rate Card | Set per-activity rates: receiving, putaway, pick, pack, ship, storage |
| 7 | **Link Rate Card to Client** | Customer form | Set "Active Rate Card" field on the customer |

::: info
See [Master Data Setup](/guide/master-data) for detailed field-by-field instructions.
:::

---

## Phase 2: Create a Warehouse Job Record

For every significant engagement, create a **Warehouse Job Record** — the central document that ties everything together.

```mermaid
graph LR
    JOB["📁 Job Record<br/>WH/26/04/0001"]
    JOB --- ASN["📋 ASN"]
    JOB --- RCV["📦 Receiving"]
    JOB --- CO["🛒 Client Order"]
    JOB --- BT["💰 Billing × 4"]
    JOB --- DN["🚚 Delivery Note"]
    JOB --- SE["📊 Stock Entries"]

    style JOB fill:#1565C0,color:#fff,stroke:#0D47A1,stroke-width:2px
```

### What happens:

1. Go to **Warehouse 3PL → Warehouse Job Record → New**
2. Set the **Client** and **Date**
3. Fill in any job configuration (type, container number, etc.)
4. Save the Job Record
5. From here, use **Create → Create ASN** or **Create → Create Client Order** — documents are automatically linked

### What the Job tracks:

- **Stock In / Out / Balance** — live quantities from Receivings and Delivery Notes
- **Revenue / Cost / Profit** — from linked Billing Transactions and Invoices
- **Linked Document Counts** — clickable badges to jump to ASNs, Orders, etc.

---

## Phase 3: Inbound — Receiving Goods

When a client's supplier ships goods to your warehouse:

```mermaid
sequenceDiagram
    participant Client
    participant Office as Office Staff
    participant Dock as Dock Staff
    participant System as System (Auto)
    participant Operator as Warehouse Operator

    Client->>Office: "500 Widget-A arriving tomorrow"
    Office->>Office: Create ASN (link to Job Record)
    Office->>Office: Submit ASN → Status: Confirmed

    Note over Dock: Truck arrives at dock

    Office->>Dock: Create Receiving from ASN
    Dock->>Dock: Count goods, verify quantities
    Dock->>System: Submit Receiving

    System->>System: Create Stock Entry (Material Receipt, $0)
    System->>System: Create Putaway Tasks (one per item line)
    System->>System: Log Billing Transaction (Receiving fee)
    System->>System: Update ASN status → Received

    Operator->>Operator: Open Putaway Task
    Operator->>Operator: Move goods from Staging → Bin A-03-02
    Operator->>System: Mark Putaway Complete

    System->>System: Create Stock Entry (Material Transfer)
    System->>System: Log Billing Transaction (Putaway fee)
```

### Step-by-step

| Step | Who | Action | What happens automatically |
|------|-----|--------|--------------------------|
| 1 | Office | Create ASN with expected items | — |
| 2 | Office | Submit ASN | Status → Confirmed |
| 3 | Dock | Create Receiving from ASN (auto-populates items) | — |
| 4 | Dock | Count goods, adjust quantities, Submit | Stock Entry (receipt at $0) created |
| | | | Putaway Tasks created (one per line) |
| | | | Billing Transaction logged (receiving fee) |
| | | | ASN status updated |
| 5 | Operator | Open Putaway Task, move goods to bin, Mark Complete | Stock Entry (transfer) created |
| | | | Billing Transaction logged (putaway fee) |

::: tip Key automation
Submitting a Receiving is the trigger for everything — stock entry, putaway tasks, and billing all happen automatically in one click.
:::

---

## Phase 4: Outbound — Shipping Orders

When a client wants goods shipped to their customer:

```mermaid
sequenceDiagram
    participant Client
    participant Office as Office Staff
    participant System as System (Auto)
    participant Picker as Picker
    participant Packer as Packer

    Client->>Office: "Ship 50 Widget-A to Address XYZ"
    Office->>Office: Create Client Order (link to Job Record)
    Office->>System: Submit Client Order

    System->>System: Allocate stock (FIFO/FEFO per policy)
    System->>Office: Status → Allocated

    Office->>Office: Create Wave (group 1+ orders)
    Office->>System: Release Wave

    System->>System: Create Pick Tasks (per bin, per order)

    Picker->>Picker: Open Pick Task, go to Bin A-03-02
    Picker->>Picker: Pick 50 units of Widget-A
    Picker->>System: Mark Pick Complete

    System->>System: Create Pack Task
    System->>System: Log Billing (pick fee)

    Packer->>Packer: Open Pack Task, verify items
    Packer->>Packer: Pack into cartons, weigh, label
    Packer->>System: Mark Pack Complete

    System->>System: Create Delivery Note (goods leave stock)
    System->>System: Log Billing (pack fee + ship fee)
    System->>Office: Order Status → Shipped
```

### Step-by-step

| Step | Who | Action | What happens automatically |
|------|-----|--------|--------------------------|
| 1 | Office | Create Client Order with items and ship-to address | — |
| 2 | Office | Submit Client Order | Stock allocated (FIFO/FEFO), Status → Allocated |
| 3 | Office | Create Wave, add orders, Release Wave | Pick Tasks created (one per bin location) |
| 4 | Picker | Open Pick Task, pick items from bin, Mark Complete | Pack Task created, Pick billing logged |
| 5 | Packer | Open Pack Task, pack goods, enter tracking, Mark Complete | Delivery Note created (stock removed) |
| | | | Pack + Ship billing logged |
| | | | Client Order → Shipped |

---

## Phase 5: Billing

Every warehouse activity automatically creates a **Billing Transaction** — a single charge record.

### What gets billed automatically

| Activity | When it's logged | Rate from |
|----------|-----------------|-----------|
| **Receiving** | Receiving submitted | Rate Card → Receiving rate × qty |
| **Putaway** | Putaway Task completed | Rate Card → Putaway rate × qty |
| **Picking** | Pick Task completed | Rate Card → Pick rate × qty |
| **Packing** | Pack Task completed | Rate Card → Pack rate × per order |
| **Shipping** | Pack Task completed | Rate Card → Ship rate × per shipment |

### How billing flows

```mermaid
graph LR
    A["🏭 Activity happens<br/>(Receiving, Pick, Pack...)"] -->|auto| B["🧾 Billing Transaction<br/>client, activity, qty, rate, amount"]
    B -->|Rate Card lookup| C["💲 Rate × Qty = Amount"]
    D["📋 Rate Card<br/>Per-client pricing"] -.->|provides rates| C
    C -->|accumulate monthly| E["📄 Sales Invoice<br/>Send to client"]

    style A fill:#2196F3,color:#fff
    style B fill:#FF9800,color:#fff
    style C fill:#4CAF50,color:#fff
    style D fill:#E3F2FD,stroke:#90CAF9
    style E fill:#9C27B0,color:#fff
```

### Checking billing on a Job

Open the Job Record → **Financials** tab → Click **Fetch Linked Vouchers** to see all charges:

| Voucher Type | Voucher No | Amount |
|-------------|-----------|--------|
| Billing Transaction | BT-00001 | $150.00 (Receiving) |
| Billing Transaction | BT-00002 | $85.00 (Putaway) |
| Billing Transaction | BT-00003 | $100.00 (Pick) |
| Billing Transaction | BT-00004 | $100.00 (Pack + Ship) |
| **Total Revenue** | | **$435.00** |

---

## Phase 6: Monitoring & Reports

### Job Record Dashboard

The Job Record's **Overview** tab gives you instant visibility:

- **Stock In / Out / Balance** — how much is in the warehouse
- **Revenue / Profit** — is this job profitable?
- **Linked Documents** — click to jump to filtered lists

### Stock Reports

Available from **Warehouse 3PL → Reports**:

| Report | What it shows |
|--------|-------------|
| **Stock Balance** | Current qty per item per warehouse |
| **Stock Ledger** | Every stock movement (receipt, transfer, dispatch) |
| **Stock Projected Qty** | Available + ordered + reserved quantities |
| **Stock Ageing** | How long inventory has been sitting (for storage billing) |
| **Batch-Wise Balance** | Stock by batch/lot for FEFO tracking |
| **Warehouse Wise Balance** | Per-warehouse breakdown with age and value |
| **Delivery Note Trends** | Shipment volume over time |
| **Item Shortage Report** | Items running low |

---

## Complete Lifecycle Example

Here's a realistic example showing the full flow for a client called **TechGear Inc**:

```mermaid
timeline
    title TechGear Inc — Job WH/26/04/0001
    section Day 1 - Setup
        Create Job Record : Client = TechGear Inc
        Create ASN : 500× Widget-A, 180× Gadget-B
    section Day 2 - Receiving
        Truck arrives : Receiving created from ASN
        Submit Receiving : 680 units into Staging at $0
                         : 2 Putaway Tasks auto-created
                         : Receiving fee = $150.00
        Putaway complete : Widget-A → Bin A-03-02
                          : Gadget-B → Bin B-01-04
                          : Putaway fee = $85.00
    section Day 3 - Shipping
        Client Order : Ship 50× Widget-A to Customer XYZ
        Wave released : Pick Task → Bin A-03-02, qty 50
        Pick complete : Pack Task created, pick fee = $50.00
        Pack complete : Delivery Note created
                      : Pack + Ship fee = $150.00
    section End Result
        Job Overview : Stock In 680, Out 50, Balance 630
                     : Revenue $435, Profit $435 (100%)
```

### Summary of documents created

| Document | Count | Created by |
|----------|-------|-----------|
| Warehouse Job Record | 1 | Office staff |
| ASN | 1 | Office staff |
| Receiving | 1 | Dock staff |
| Stock Entry (Receipt) | 1 | System (auto) |
| Putaway Task | 2 | System (auto) |
| Stock Entry (Transfer) | 2 | System (auto) |
| Client Order | 1 | Office staff |
| Wave | 1 | Office staff |
| Pick Task | 1 | System (auto) |
| Pack Task | 1 | System (auto) |
| Delivery Note | 1 | System (auto) |
| Billing Transaction | 4 | System (auto) |
| **Total** | **17** | **5 manual, 12 automatic** |

::: info
Out of 17 documents created, only 5 require manual input. The system automates 70% of the paperwork.
:::

---

## Document Relationship Map

Every document links back to the central Job Record and to each other:

```mermaid
erDiagram
    WAREHOUSE_JOB_RECORD ||--o{ ASN : "has"
    WAREHOUSE_JOB_RECORD ||--o{ RECEIVING : "has"
    WAREHOUSE_JOB_RECORD ||--o{ CLIENT_ORDER : "has"
    WAREHOUSE_JOB_RECORD ||--o{ BILLING_TRANSACTION : "has"
    WAREHOUSE_JOB_RECORD ||--o{ STOCK_ENTRY : "has"
    WAREHOUSE_JOB_RECORD ||--o{ DELIVERY_NOTE : "has"

    ASN ||--o{ RECEIVING : "creates"
    RECEIVING ||--o{ STOCK_ENTRY : "creates (receipt)"
    RECEIVING ||--o{ PUTAWAY_TASK : "creates"
    PUTAWAY_TASK ||--o{ STOCK_ENTRY : "creates (transfer)"

    CLIENT_ORDER ||--o{ WAVE : "grouped into"
    WAVE ||--o{ PICK_TASK : "creates"
    PICK_TASK ||--o{ PACK_TASK : "creates"
    PACK_TASK ||--o{ DELIVERY_NOTE : "creates"

    RECEIVING ||--o{ BILLING_TRANSACTION : "auto-logs"
    PUTAWAY_TASK ||--o{ BILLING_TRANSACTION : "auto-logs"
    PICK_TASK ||--o{ BILLING_TRANSACTION : "auto-logs"
    PACK_TASK ||--o{ BILLING_TRANSACTION : "auto-logs"

    RATE_CARD ||--o{ BILLING_TRANSACTION : "provides rates"
    INVENTORY_POLICY ||--o{ PUTAWAY_TASK : "drives strategy"
    INVENTORY_POLICY ||--o{ PICK_TASK : "drives allocation"
```

---

## Quick Reference: Who Does What

| Role | Daily tasks | Documents they touch |
|------|------------|---------------------|
| **Office Manager** | Create Jobs, ASNs, Client Orders, Waves | Job Record, ASN, Client Order, Wave |
| **Dock Staff** | Receive trucks, count goods | Receiving |
| **Picker** | Collect items from bins | Pick Task |
| **Packer** | Pack and label cartons | Pack Task |
| **Billing Clerk** | Review charges, generate invoices | Billing Transaction, Sales Invoice |
| **Warehouse Manager** | Monitor dashboard, review reports | Job Record (Overview), Reports |
