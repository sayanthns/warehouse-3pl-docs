# Master Data Setup

Before processing any inbound or outbound transactions, you need to configure the foundational master data. Follow these steps in order — each step builds on the previous one.

## Setup Checklist

- [ ] Create 3PL Clients (Customers)
- [ ] Create Warehouses and Zones
- [ ] Create Warehouse Locations (bins)
- [ ] Create Items with 3PL fields
- [ ] Create Client Items (SKU mappings)
- [ ] Create Inventory Policies
- [ ] Create Rate Cards

---

## Step 1: Create a 3PL Client

A 3PL client is a standard ERPNext **Customer** with the `is_3pl_client` flag enabled. Every inventory transaction, billing event, and policy rule is scoped to a client.

### How to Create

1. Go to **CRM → Customer → New**
2. Fill in the standard customer fields (Customer Name, Customer Group, Territory)
3. Enable the **Is 3PL Client** checkbox
4. Set a short **Client Code** (used in document numbering, e.g., `TGEAR` for TechGear Inc)
5. Leave **Active Rate Card** blank. It is for reference only and does not affect billing

### Key Fields

| Field | Required | Notes |
|-------|----------|-------|
| Customer Name | Yes | Full legal name of the client |
| Customer Group | Yes | Use "3PL Client" group for easy filtering |
| Is 3PL Client | Yes | Must be checked — enables 3PL features |
| Client Code | Yes | Short 4–6 char code, used in document IDs |
| Active Rate Card | No | For reference only. Billing uses the client's [Rate Card](#step-7-create-rate-card) that is valid on the date of the work |

![Client Form](/screenshots/user_client_form.jpg)

::: warning
The **Is 3PL Client** checkbox must be enabled, or the customer will not appear in Client Order, ASN, and Billing Transaction selectors.
:::

### Test Data

The system ships with two test clients:
- **TechGear Inc** (`TGEAR`) — ambient electronics
- **FreshFoods Co** (`FRESH`) — temperature-controlled food products

---

## Step 2: Create Warehouses

Warehouses in ERPNext map to physical storage zones in your facility. For a 3PL, you typically create:

- One **parent warehouse** per facility (e.g., `Main Warehouse - WH`)
- One **child warehouse** per zone (e.g., `Zone A - WH`, `Cold Store - WH`, `Staging - WH`)

### Zone Types

| Zone Type | Use Case | Example |
|-----------|----------|---------|
| Ambient | Standard dry goods | Electronics, apparel |
| Cold | 2–8°C refrigerated | Fresh produce, pharma |
| Frozen | -18°C or below | Frozen foods |
| Hazmat | Regulated materials | Chemicals, batteries |

### How to Create

1. Go to **Stock → Warehouse → New**
2. Set the **Warehouse Name** and **Warehouse Type** (Storage)
3. Set **Parent Warehouse** to group zones under a facility
4. In the 3PL section, set **Zone Type** and **Location Type**
5. Check **3PL Managed** to include this warehouse in inventory reports

::: tip
Create a dedicated **Staging** warehouse for goods that have been received but not yet put away to bins. Putaway Tasks move stock from Staging to the final bin warehouse.
:::

---

## Step 3: Create Warehouse Locations

Warehouse Locations are the physical bin addresses — the finest-grained unit of storage. Each location belongs to a warehouse (zone) and has a structured address.

### Location Hierarchy

```mermaid
graph TD
    Z["Zone A<br/>(Warehouse)"]
    Z --> AI["Aisle A"]
    AI --> R["Rack 01"]
    R --> L["Level 1"]
    L --> B1["Bin A01-01-1-01"]
    L --> B2["Bin A01-01-1-02"]
    L --> B3["Bin A01-01-1-03"]
```

### How to Create

1. Go to **Warehouse 3PL → Warehouse Location → New**
2. Set **Warehouse** (the parent zone)
3. Fill in the address fields: **Aisle**, **Rack**, **Level**, **Bin**
4. The system auto-generates the **Location Code** (e.g., `A-01-01-1-01`)
5. Set **Location Type**: Rack, Bulk, Floor, or Staging
6. Set **Temperature Zone** if this location has special conditions
7. Set **Max Weight** and **Max Volume** for capacity planning (optional)

![Warehouse Locations](/screenshots/user_location_list.jpg)

::: tip
For bulk floor locations, leave Rack/Level/Bin blank and set Location Type to "Floor". These are used for pallet storage.
:::

### Batch Create Locations

For large warehouses, use the **Bulk Create Locations** tool under Warehouse 3PL → Tools. Specify the aisle/rack/level/bin ranges and it creates all locations in one shot.

---

## Step 4: Create Items

Items in ERPNext represent the SKUs that clients store in your warehouse. Each item has 3PL-specific fields in addition to the standard ERPNext item fields.

### How to Create

1. Go to **Stock → Item → New**
2. Fill in **Item Name**, **Item Code**, **Item Group**
3. Set **Is Stock Item** = Yes
4. In the **3PL Details** section, configure:

| Field | Description | Example |
|-------|-------------|---------|
| Temperature Zone | Storage requirement | Ambient / Cold / Frozen |
| Velocity Class | A = fast, B = medium, C = slow moving | A |
| Lot Tracked | Enable batch/lot tracking | Yes (for food, pharma) |
| Client Item ID | Primary client's SKU code | (set via Client Item) |

5. If lot-tracked, set **Has Batch No** = Yes and configure Batch Naming

::: info
Items in a 3PL context represent a **generic product definition**. The same physical product may be handled for multiple clients — use Client Items (Step 5) to map client-specific SKUs to this shared item.
:::

---

## Step 5: Create Client Items

A Client Item maps a **client's SKU** to your internal ERPNext item. This handles cases where the same product is called different things by different clients, or where a client uses their own barcode/part number.

### How to Create

1. Go to **Warehouse 3PL → Client Item → New**
2. Set **Client** (the 3PL customer)
3. Set **Client SKU** (client's own part number or barcode)
4. Set **Item** (the internal ERPNext item to map to)
5. Optionally add **Client Item Description** for reference

::: tip
Client Items allow you to receive ASNs using client SKU codes and automatically resolve them to your internal item codes. This is essential for EDI integrations.
:::

---

## Step 6: Create Inventory Policy

An Inventory Policy defines the rules that govern how the system handles stock for a given client, zone, or item group. Policies control:

- **Picking method**: FIFO, FEFO, LIFO, or manual
- **Putaway rules**: preferred zones, weight limits
- **QC requirements**: whether inspection is required on receipt
- **Lot control**: enforce lot tracking or allow non-lot picks

### Resolution Priority

Policies resolve from most specific to least specific:

1. Client + Item Group + Zone
2. Client + Item Group
3. Client + Zone
4. Client (all items)
5. System default (no client set)

### How to Create

1. Go to **Warehouse 3PL → Inventory Policy → New**
2. Set **Client** (leave blank for system default)
3. Optionally set **Item Group** and/or **Warehouse Zone** to narrow scope
4. Configure the policy fields (see [Policy Engine reference](/guide/policy-engine))
5. Save and submit

![Inventory Policy](/screenshots/user_policy_form.jpg)

::: tip
Leave the **Client** field blank to create a system-wide default policy. All specific policies override the default for matched dimensions.
:::

::: warning
At least one Inventory Policy must exist (the system default) before submitting Receivings or Client Orders. Without a policy, allocation and putaway will fail.
:::

---

## Step 7: Create Rate Card

A Rate Card defines the service rates charged to a specific client. Each billable activity is logged as a Billing Transaction, which looks up the rate from the client's Rate Card.

### Activity Types

| Activity | Description | Typical Unit |
|----------|-------------|-------------|
| Receiving | Unloading and checking inbound goods | Per unit |
| Pick | Picking units for an order | Per unit |
| Pack | Packing picked goods | Per unit |
| Ship | Generating Delivery Note + handoff | Per shipment |
| Storage | Monthly storage fee, [added by hand](/user/billing#storage-charges) | Per pallet |
| VAS | Kitting, labeling, QC, repacking or shrink wrap, added by hand | Any unit |

### How to Create

1. Go to **Warehouse 3PL → Rate Card → New**
2. Set **Client** (the 3PL customer this rate card applies to)
3. Set **Effective From** date
4. Add rows in the **Rate Lines** table — one row per activity type:
   - **Activity Type**: select from dropdown
   - **Rate**: charge amount
   - **Minimum Charge** (optional): least amount billed per month when the activity is used. See [Monthly Minimum Charge](/guide/billing#monthly-minimum-charge)
   - **UOM**: unit of measure (Per Unit, Per Order, Per Pallet, etc.)
5. Set **Status** to Active and save. A Draft card is not used for billing

Billing finds the card by its **Client**, so you do not need to link it on the Customer. The Customer's **Active Rate Card** field is for reference only.

![Rate Cards](/screenshots/user_ratecard_list.jpg)

::: info
If the client has no active Rate Card, or the Rate Card has no row for the activity in the right unit, **no Billing Transaction is created**. The user who completes the work sees an orange **Charge not created** message. A row with rate 0 means the activity is free, so it shows no message. Use **Per Unit** for Receiving, Picking and Packing, and **Per Order** for Shipping.
:::

### Example Rate Card — TechGear Inc

| Activity | Rate | UOM |
|----------|------|-----|
| Receiving | $0.50 | Per Unit |
| Pick | $0.35 | Per Unit |
| Pack | $1.50 | Per Unit |
| Ship | $5.00 | Per Order |
| Storage | $15.00 | Per Pallet |
