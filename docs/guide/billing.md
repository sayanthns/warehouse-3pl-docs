# Billing & Pricing

The Warehouse 3PL billing system is activity-based: each billable warehouse operation automatically generates a **Billing Transaction** record that captures the service performed, the quantity, and the charge. This creates a complete, auditable log of all billable events that can be rolled up into client invoices.

## How Billing Works

<FlowMap name="charge" />

<Flow name="charge" />

Billing Transactions are created **automatically** — warehouse staff do not need to do anything special. Every time a Receiving is submitted, a Wave is released, a Pack Task is completed, etc., the billing fires in the background.

::: info
Billing Transactions are append-only. They are never edited after creation. If a correction is needed, a reversing transaction (negative qty) is created and a new transaction with the correct values is added.
:::

---

## Activity Types

| Activity Type | Triggered By | Billing Unit | Description |
|---------------|-------------|-------------|-------------|
| **Receiving** | Receiving submitted | Per unit received | Unloading, counting, and checking inbound goods |
| **Pick** | Pick Task completed | Per unit picked | Selecting items from bins for an order |
| **Pack** | Pack Task completed | Per order line | Packing items into cartons/pallets |
| **Ship** | Pack Task completed | Per shipment | Generating Delivery Note, labeling, handoff to carrier |
| **Storage** | Manual entry | Per pallet | Ongoing storage occupancy charge |
| **Returns** | Return Receiving | Per unit returned | Processing inbound customer returns |
| **Special Handling** | Manual entry | Per occurrence | Non-standard services (re-labeling, kitting, etc.) |

::: info
Putaway is not billed separately. Completing a Putaway Task moves the stock but does not create a Billing Transaction.
:::

::: warning
The app has no job that calculates storage. Create storage Billing Transactions by hand, usually at month end. See [Storage Charges](/user/billing#storage-charges).
:::

---

## Rate Card Setup

A Rate Card defines the per-activity rates for a specific client. See [Master Data Setup → Rate Card](/guide/master-data#step-7-create-rate-card) for creation instructions.

### Rate Lookup Logic

When a billable activity is completed, the system looks up the rate as follows:

1. Find the **active Rate Card** for the client (Status Active, latest Effective From that is not after today)
2. Find the row in the Rate Card matching both the **Activity Type** and the **UOM**: Per Unit for Receiving, Picking and Packing, Per Order for Shipping
3. Create the Billing Transaction with the **Rate** from that row
4. If there is no matching row, or its rate and minimum charge are both 0, no Billing Transaction is created

::: warning
A missing rate leaves no record, so the work goes unbilled. The user who completes the work sees an orange **Charge not created** message with the client, activity and reason, but the work is not blocked. A row with rate 0 means the activity is free, so it shows no message. Before generating invoices, check that the client's Rate Card covers every activity, and compare completed Receivings, Pick Tasks and Pack Tasks with the Billing Transactions. Adding the rate later does not create the missed charges. Add those by hand.
:::

### Monthly Minimum Charge

The `monthly` scheduler event runs `create_minimum_charge_top_ups` in `warehouse_3pl/utils/billing.py` for the previous month:

1. Add up the client's Billing Transactions for the **Billing Period**, per **Activity Type** and **UOM**
2. Find the client's Rate Card in force on the last day of that month
3. If the total is below the row's **Minimum Charge**, create one Billing Transaction for the difference (Qty 1, dated the last day of the month, Source Doctype `Rate Card`)

An activity with no charges in the month gets no top-up. Running the job again never adds a second top-up and never changes an existing one, so charges backdated after the job ran need a manual correction. If one client fails, the error goes to the Error Log and the other clients are still billed.

### Rate Card Versioning

Rate Cards are versioned by **Effective From** date. To update rates for a client:

1. Create a new Rate Card with the new rates
2. Set the **Effective From** to the date the new rates take effect
3. Set the **Status** to Active and save
4. Leave the old Rate Card Active until the new one starts, then set it to **Expired** by hand. The app never changes the status itself

---

## Billing Transactions

Each Billing Transaction record captures:

| Field | Description |
|-------|-------------|
| Client | The 3PL client being charged |
| Activity Type | What was done |
| Reference Doctype | Document that triggered this (Receiving, Pack Task, etc.) |
| Reference Name | ID of the triggering document |
| Transaction Date | Date the activity occurred |
| Qty | Number of units / shipments / lines |
| UOM | Unit of measure (Each, Order Line, Shipment) |
| Rate | Rate from Rate Card at time of billing |
| Amount | Qty × Rate (for a minimum charge top-up, the difference to the minimum) |
| Currency | Client billing currency |
| Invoice | Link to Invoice (populated when invoiced) |
| Status | Pending / Invoiced / Cancelled |

![Billing Transaction List](/screenshots/user_billing_list.jpg)

### Filtering and Review

Before generating invoices, review pending Billing Transactions:

```
Warehouse 3PL → Billing Transaction
Filter: Client = [Client Name], Status = Pending, Date range = [month]
```

Look for:
- Unusually high quantities (data entry errors)
- Missing transactions (activity completed but no charge logged, usually because the rate is missing)

---

## Invoice Generation

::: info
Full automated invoice generation is on the roadmap. Currently, invoices are generated manually from the Billing Transaction summary.
:::

### Current Process (Manual)

1. At month end, go to **Warehouse 3PL → Reports → Monthly Billing Summary**
2. Filter by Client and Month
3. Review the summary — total by activity type
4. Create an ERPNext **Sales Invoice**:
   - One line per activity type
   - Qty = total units billed for the period
   - Rate = from Rate Card
5. Link the invoice back to the Billing Transactions (set Invoice field)
6. Submit and send the invoice

### Planned: Automated Invoice Generation

The planned automation will:

1. Run on the 1st of each month (or on demand)
2. Group all Pending Billing Transactions by client
3. Create a Sales Invoice per client with line items by activity
4. Mark all included Billing Transactions as Invoiced
5. Send the invoice by email to the client's billing contact

---

## Example: TechGear Inc Billing

The test dataset ships with activity data for TechGear Inc. Here is a sample month's billing:

### Inbound Activity

| Date | Activity | Qty | Rate | Amount |
|------|----------|-----|------|--------|
| Jan 5 | Receiving | 680 units | $0.50 | $340.00 |

### Outbound Activity

| Date | Activity | Qty | Rate | Amount |
|------|----------|-----|------|--------|
| Jan 8 | Pick | 25 units | $0.35 | $8.75 |
| Jan 8 | Pack | 3 lines | $1.50 | $4.50 |
| Jan 8 | Ship | 1 shipment | $5.00 | $5.00 |
| Jan 12 | Pick | 15 units | $0.35 | $5.25 |
| Jan 12 | Pack | 2 lines | $1.50 | $3.00 |
| Jan 12 | Ship | 1 shipment | $5.00 | $5.00 |

### Storage

| Period | Pallets | Days | Rate | Amount |
|--------|---------|------|------|--------|
| Jan 1–31 | 14 pallets | 31 days | $0.50/pallet/day | $217.00 |

### January Total

| Category | Amount |
|----------|--------|
| Inbound (Receiving) | $340.00 |
| Outbound (Pick + Pack + Ship) | $31.50 |
| Storage | $217.00 |
| **Total Due** | **$588.50** |

---

## Special Handling Charges

For non-standard services not covered by standard activity types, create a **Manual Billing Transaction**:

1. Go to **Warehouse 3PL → Billing Transaction → New**
2. Set Client, Activity Type = "Special Handling"
3. Enter Qty, Rate, and a Description
4. Submit

Use this for:
- Re-labeling or re-packaging
- Kitting / assembly services
- Hazmat surcharges
- After-hours or rush handling fees
- Returns processing (complex)
