# Billing & Pricing

The Warehouse 3PL billing system is activity-based: each billable warehouse operation automatically generates a **Billing Transaction** record that captures the service performed, the quantity, and the charge. This creates a complete, auditable log of all billable events that can be rolled up into client invoices.

## How Billing Works

<FlowMap name="charge" />

<Flow name="charge" />

Billing Transactions are created **automatically** — warehouse staff do not need to do anything special. The charge is logged when a Receiving is submitted, a Pick Task or Pack Task is completed, or the Delivery Note is created. **Extra Services** ticked on a Receiving, Pick Task or Pack Task add a charge each. Releasing a Wave creates Pick Tasks but no charge.

::: info
The app does not lock Billing Transactions, so users with write access can edit them. To keep a clear audit trail, correct a wrong charge by adding one with a negative **Qty**, then add the correct charge.
:::

---

## Activity Types

| Activity Type | Triggered By | Billing Unit | Description |
|---------------|-------------|-------------|-------------|
| **Receiving** | Receiving submitted | Per unit received | Unloading, counting, and checking inbound goods |
| **Pick** | Pick Task completed | Per unit picked | Selecting items from bins for an order |
| **Pack** | Pack Task completed | Per unit packed | Packing items into cartons/pallets |
| **Ship** | Delivery Note created from the Pack Task | Per shipment | Generating Delivery Note, labeling, handoff to carrier |
| **Storage** | Manual entry | Per pallet | Ongoing storage occupancy charge |
| **VAS** (Kitting, Labeling, QC, Repacking, Shrink Wrap) | Manual entry | Any unit | Value-added services, one activity type each |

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

1. Find the **active Rate Card** for the client that is valid on the charge's **Transaction Date** (Status Active, date between Effective From and Effective To, latest Effective From first). For a past date with no such card, an **Expired** card is used if it has an Effective To on or after that date, or if a newer Active card started later
2. Find the row in the Rate Card matching both the **Activity Type** and the **UOM**: Per Unit for Receiving, Picking and Packing, Per Order for Shipping
3. Create the Billing Transaction with the **Rate** from that row
4. If there is no matching row, or its rate and minimum charge are both 0, no Billing Transaction is created

::: warning
A missing rate leaves no record, so the work goes unbilled. The user who completes the work sees an orange **Charge not created** message with the client, activity and reason, but the work is not blocked. A row with rate 0 means the activity is free, so it shows no message. Before generating invoices, check that the client's Rate Card covers every activity, and compare completed Receivings, Pick Tasks and Pack Tasks with the Billing Transactions. Adding the rate later does not create the missed charges. Add those by hand.
:::

### Monthly Minimum Charge

The `monthly` scheduler event runs `create_minimum_charge_top_ups` in `warehouse_3pl/utils/billing.py` for the previous month:

1. Add up the client's Billing Transactions for the **Billing Period**, per **Activity Type** and **UOM**
2. Find the client's Rate Card in force on the last day of that month, or else the last one that ended during the month
3. If the total is below the row's **Minimum Charge**, create one Billing Transaction for the difference (Qty 1, dated the last day of the month, Source Doctype `Rate Card`)

An activity with no charges in the month gets no top-up. Running the job again never adds a second top-up and never changes an existing one, so charges backdated after the job ran need a manual correction. If one client fails, the error goes to the Error Log and the other clients are still billed.

### Rate Card Versioning

Rate Cards are versioned by **Effective From** date. To update rates for a client:

1. Create a new Rate Card with the new rates
2. Set the **Effective From** to the date the new rates take effect
3. Set the **Status** to Active and save
4. Leave the old Rate Card Active until the new one starts, then set it to **Expired** by hand. The app never changes the status itself. A card with an **Effective To** date stops being used after that day, whatever its status

---

## Billing Transactions

Each Billing Transaction record captures:

| Field | Description |
|-------|-------------|
| Client | The 3PL client being charged |
| Warehouse Job | Job the charge belongs to. Filled automatically from the Receiving, or from the Client Order for Pick, Pack and Ship charges, when that document has a job |
| Activity Type | What was done |
| Source Doctype | What created the charge: Receiving, Pick Task, Pack Task, or Rate Card for a minimum charge top-up |
| Source Name | ID of the source document |
| Transaction Date | Date of the charge |
| Billing Period | Month of the charge, such as 2026-12 |
| Qty | Number of units or orders |
| UOM | Per Unit, Per Order, Per Pallet, etc. |
| Rate | Rate from the Rate Card at the time of billing |
| Amount | Qty × Rate (for a minimum charge top-up, the difference to the minimum) |
| Invoiced | Ticked by the app when an [invoice made from the job](#invoice-from-a-job) is submitted. For any other invoice, tick it by hand |
| Sales Invoice | Invoice that billed the charge. Filled by the app for invoices made from the job |

![Billing Transaction List](/screenshots/user_billing_list.jpg)

### Filtering and Review

Before creating invoices, review the charges that are not invoiced yet:

```
Warehouse 3PL → Billing Transaction
Filter: Client = [Client Name], Billing Period = [YYYY-MM], Invoiced = No
```

Look for:
- Unusually high quantities (data entry errors)
- Missing transactions (activity completed but no charge logged, usually because the rate is missing)

---

## Invoice Generation

::: info
Full automated invoice generation is on the roadmap. Currently, a user creates each invoice from the Billing Transactions.
:::

### Monthly Invoice

Create it after the 1st, so that [minimum charge top-ups](#monthly-minimum-charge) are included, and after adding any [storage charges](/user/billing#storage-charges):

1. Open the **Billing Transaction** list and filter by **Client**, **Billing Period** and **Invoiced** = No
2. Add up the **Amount** per activity type
3. Create an ERPNext **Sales Invoice** for the client with one line per activity type
4. Tick **Invoiced** on each Billing Transaction you included
5. Submit and send the invoice

### Invoice from a Job

On a Warehouse Job Record, **Create → Sales Invoice** opens a new invoice with the job's charges that are not invoiced yet, one line per charge.

- **Submitting** the invoice ticks **Invoiced** and fills **Sales Invoice** on each charge
- **Cancelling** it clears both, so the charges can be invoiced again
- A line you remove before submitting stays unbilled and appears on the job's next invoice
- A charge can be on one submitted invoice only. If two drafts contain the same charge, the second cannot be saved or submitted after the first is submitted
- A credit note does not release the charges. To bill the work again, add a new charge

Storage charges are included only if you set **Warehouse Job** on them. Minimum charge top-ups are not linked to a job, so add them to the monthly invoice.

::: info
A correction with a negative **Qty** goes on the invoice with a negative rate. ERPNext accepts it only when **Allow Negative rates for Items** is on in **Selling Settings**.

Cancelling a Receiving deletes its charges that are not invoiced. For invoiced charges it adds a correction in the same **Billing Period** as the charge. If the client gets a credit note instead, delete the correction. A minimum charge that was already added for that month does not change.
:::

### Planned: Automated Invoice Generation

The planned automation will:

1. Run each month (or on demand)
2. Group all Billing Transactions that are not invoiced by client
3. Create a Sales Invoice per client with line items by activity
4. Tick **Invoiced** and fill **Sales Invoice** on the included Billing Transactions
5. Send the invoice by email to the client's billing contact

---

## Example: TechGear Inc Billing

Here is a sample month's billing, using the [example Rate Card](/guide/master-data#example-rate-card-—-techgear-inc):

### Inbound Activity

| Date | Activity | Qty | Rate | Amount |
|------|----------|-----|------|--------|
| Jan 5 | Receiving | 680 units | $0.50 | $340.00 |

### Outbound Activity

| Date | Activity | Qty | Rate | Amount |
|------|----------|-----|------|--------|
| Jan 8 | Pick | 25 units | $0.35 | $8.75 |
| Jan 8 | Pack | 25 units | $1.50 | $37.50 |
| Jan 8 | Ship | 1 shipment | $5.00 | $5.00 |
| Jan 12 | Pick | 15 units | $0.35 | $5.25 |
| Jan 12 | Pack | 15 units | $1.50 | $22.50 |
| Jan 12 | Ship | 1 shipment | $5.00 | $5.00 |

### Storage

| Date | Pallets | Rate | Amount |
|------|---------|------|--------|
| Jan 31 (added by hand) | 14 pallets | $15.00 | $210.00 |

### January Total

| Category | Amount |
|----------|--------|
| Inbound (Receiving) | $340.00 |
| Outbound (Pick + Pack + Ship) | $84.00 |
| Storage | $210.00 |
| **Total Due** | **$634.00** |

---

## Special Charges

For services the app does not charge automatically, add a Billing Transaction by hand:

1. Go to **Warehouse 3PL → Billing Transaction → New**
2. Set **Client** and **Activity Type**. Use the VAS type that fits: Kitting, Labeling, QC, Repacking or Shrink Wrap
3. Enter **Qty**, **UOM** and **Rate**
4. Save, then add a comment that says what the charge is for

There is no activity type for rush handling, hazmat surcharges or returns. Use the closest type and explain it in the comment, or add the line directly on the Sales Invoice.
