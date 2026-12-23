# Warehouse Job Record

A **Warehouse Job Record** is the central umbrella document for every client engagement. Think of it as a "project folder" — every ASN, Receiving, Client Order, Pick Task, and Billing charge links back to one Job Record. It gives you a single place to see everything about a particular job: what came in, what went out, how much you earned.

## When to Create a Job Record

Create a new Job Record when:

- A new client engagement begins (e.g., "Store and ship 1000 units for TechGear")
- A new shipment campaign starts (e.g., "Black Friday fulfillment batch")
- A container or large consignment arrives requiring end-to-end tracking
- You need to track P&L for a specific project

::: tip
You don't *have* to create a Job Record for every small transaction. It's most useful for larger engagements where you want to track the full lifecycle and profitability in one place.
:::

## How to Create

1. Go to **Warehouse 3PL → Warehouse Job Record → New**
2. Fill in the basic details:

| Field | Required | Description |
|-------|----------|-------------|
| Date | Yes | Job start date |
| Client | Yes | The 3PL client (must have "Is 3PL Client" checked) |
| Job Status | Auto | Starts as "Created", updates as work progresses |
| Job Type | No | General / Import / Export / Transfer / VAS |
| Client Reference | No | Client's own reference number for this job |
| Remarks | No | Any notes about this job |

3. Click **Save**

## The Overview

Once a Job Record has linked documents, the **Overview** tab shows where the job stands:

![Job overview](/screenshots/user_job_overview.jpg)

| Part | What it shows |
|------|--------------|
| **Revenue** | The job's Sales Invoices, plus charges that are not on one of them yet, without VAT |
| **Cost** | Purchase Invoices and expenses linked to this job |
| **Gross profit** | Revenue minus cost. Red means a loss |
| **Still to invoice** | Charges that are not on an invoice yet |
| **Goods** | Units received, put away, picked, packed and shipped, and how many are still in the warehouse |
| **Latest orders** | The newest Client Orders with their status. Click one to open it |
| **Documents** | How many documents of each type the job has. Click one to open the filtered list |

## The Five Tabs

### Tab 1: Overview

The screen described above. Updated every time you open the form.

### Tab 2: Details

Full job configuration:

- **General**: Date, Client, Status, Remarks, Branch, Contact Person, Sales Executive
- **Job Configuration**: Job Type, Preceding/Succeeding Job, Reference Type, Storage Terms, Cargo Type, Billing Criteria, Container Number
- **Place**: Place of Receipt, Place of Delivery, ETA, ETD

### Tab 3: Operations

Three child tables for operational tracking:

- **Storage Information** — Warehouse locations, temperature zones, storage conditions
- **Vehicle Information** — Truck/container details, driver info, arrival times
- **Operational Log** — Free-text log entries for any operational notes

### Tab 4: Stock Movement

Shows all stock movements linked to this job:

- The table fills itself from Receivings and Delivery Notes when you open the job
- The table shows: Item, Qty In, Qty Out, Warehouse, Batch, Date
- Summary fields below: **Total In Qty**, **Total Out Qty**, **Balance Qty**

### Tab 5: Financials

Shows all financial documents linked to this job:

- Click **Fetch Linked Vouchers** to pull Billing Transactions, Sales Invoices, and Purchase Invoices
- The voucher table shows: Voucher Type, Voucher No, Date, Amount, Party
- P&L summary: **Total Revenue**, **Total Cost**, **Gross Profit**

::: info
The P&L section colors profit green and losses red, making it easy to spot unprofitable jobs at a glance.
:::

## Creating Linked Documents from a Job

From the Job Record, you can create downstream documents directly:

| Button | What it does |
|--------|-------------|
| **Create → Create ASN** | Opens a new ASN pre-filled with the job's client and job reference |
| **Create → Create Client Order** | Opens a new Client Order pre-filled with the job's client and job reference |

These buttons appear in the top toolbar when the job status is not Completed, Closed, or Cancelled.

## Linking Existing Documents

When creating an ASN, Receiving, Client Order, or Billing Transaction, you'll see a **Warehouse Job** field. Set this to the Job Record name (e.g., `WH/26/04/0001`) to link the document.

Stock Entries and Delivery Notes also have a **Warehouse Job** custom field for the same purpose.

## Job Status Lifecycle

<StatusTrack name="job" />

| Status | Meaning |
|--------|---------|
| Created | New job, no activity yet |
| Confirmed | Client confirmed, ready to begin |
| In Progress | Goods are being received, stored, or shipped |
| Invoiced | All billing transactions generated, invoice sent |
| Completed | Work finished, payment received |
| Closed | Job archived |
| Cancelled | Job cancelled |

## Example: Full Job Lifecycle

Here's how a typical job flows from start to finish:

1. **Client calls**: "I'm sending 500 units of Widget-A and 180 units of Gadget-B"
2. **You create a Job Record**: Client = TechGear Inc, Job Type = General
3. **You create an ASN** from the job (Create → Create ASN), add the two items
4. **Truck arrives**: You create a Receiving from the ASN, count the goods, submit
5. **System auto-creates**: Stock Entry (680 units at $0), Putaway Tasks, Billing charge
6. **Operators put away** goods to bins (Complete Putaway Tasks)
7. **Client sends an order**: You create a Client Order from the job, add items
8. **You create a Wave**, release it — Pick Tasks appear for operators
9. **Operators pick and pack**, then create the Delivery Note when the goods leave
10. **Check the Job's Overview tab**: Received = 680, Shipped = 150, Revenue = $435, Gross profit = $435

All of this is visible from a single Job Record.

## Tips

::: tip Track profitability
Use the Financials tab to monitor whether a job is profitable. If Gross Profit is negative (red), the rate card pricing may need adjustment for that client.
:::

::: tip Use for container-level tracking
For import jobs, use the **Container Number** field and **Vehicle Information** table to track the container from port to warehouse.
:::

::: warning Status doesn't auto-update
The Job Status field is manually set. The system doesn't automatically change it (unlike ASN or Client Order status). Update it as work progresses to keep your team informed.
:::
