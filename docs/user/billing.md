# Billing & Charges

## What is a Billing Transaction?

A **Billing Transaction** is a record of a chargeable activity. Every time something happens in the warehouse that costs money -- receiving goods, picking an order, packing a shipment -- the system creates a billing transaction.

Charges for receiving, picking, packing and shipping are created automatically as the work happens. Only [storage](#storage-charges) and special charges are added by hand.

## When Are Billing Transactions Created?

| When This Happens... | This Charge is Created |
|---|---|
| Goods are [received](/user/receiving) at the dock | **Receiving** charge |
| A [pick task](/user/pick-pack) is completed | **Picking** charge |
| A [pack task](/user/pick-pack) is completed | **Packing** charge |
| An order is shipped | **Shipping** charge |
| An extra service is ticked on a receiving, pick or pack | A charge for that service, such as **Shrink Wrap** |
| You add it by hand each month | **[Storage](#storage-charges)** charge |

## How to View Billing Transactions

### Step 1: Open the Billing Transaction list

Type **Billing Transaction** in the search bar and click on **Billing Transaction List**.

![Billing List](/screenshots/user_billing_list.jpg)

### Step 2: Filter the list

Use the filters at the top to narrow down what you see:

- **Client** -- See charges for one client only
- **Activity Type** -- See only receiving charges, or only picking charges
- **Date Range** -- See charges for a specific period (e.g., this month)
- **Source Document** -- Find the charge linked to a specific receiving or order

### Step 3: Review the details

Each billing transaction shows:

- **Client** -- Who is being charged
- **Activity Type** -- What the charge is for (Receiving, Picking, Packing, Shipping, Storage)
- **Quantity** -- How many units/pallets/orders were involved
- **Rate** -- The price per unit (from the client's [Rate Card](/user/rate-card))
- **Amount** -- The total charge (Quantity x Rate)
- **Source Document** -- Which receiving, pick task, or pack task created this charge
- **Date** -- When the activity happened

On the 1st of each month, the system can also add a charge that brings last month up to the client's minimum. See [Monthly minimum charge](/user/rate-card#monthly-minimum-charge).

## How Rates Work

The system calculates charges automatically using the client's active [Rate Card](/user/rate-card):

1. An activity happens (e.g., 680 units received for FreshFoods)
2. The system finds FreshFoods' active rate card
3. It looks up the rate for "Receiving" -- $0.50 per unit
4. It calculates: 680 units x $0.50 = $340.00
5. A billing transaction is created for $340.00

## Example: Full Order Billing

Here is an example of all the charges for processing one client order:

| Activity | Quantity | Rate | Amount |
|---|---|---|---|
| Receiving | 680 units | $0.50 / unit | $340.00 |
| Picking | 150 units | $0.35 / unit | $52.50 |
| Packing | 150 units | $0.25 / unit | $37.50 |
| Shipping | 1 order | $5.00 / order | $5.00 |
| **Total** | | | **$435.00** |

::: tip
To see the total charges for a client over a period, filter the list by client and date range. Add up the amounts to get the total billing.
:::

## Storage Charges

The system does not create storage charges. Add them by hand, usually once at the end of each month:

1. Work out how many pallets the client stored that month. The [stock reports](/user/reports) show what is in stock
2. Open **Billing Transaction List** and click **+ Add Billing Transaction**
3. Select the **Client** and set **Activity Type** to "Storage"
4. Set **Transaction Date** to the last day of the month
5. Enter the number of pallets in **Qty**, set **UOM** to "Per Pallet", and enter the storage **Rate** from the client's rate card
6. Click **Save**. The system calculates the amount

Example: a client stored 50 pallets all month at $15 per pallet. The storage charge is 50 x $15 = $750.

::: tip
If the client has a [monthly minimum](/user/rate-card#monthly-minimum-charge) for storage, add the storage charge before the 1st. Without a storage charge in the month, the minimum is not applied.
:::

## Common Questions

### Why is a charge missing?

If work was done but no billing transaction was created, it usually means:
- The client has no active [Rate Card](/user/rate-card)
- The rate card does not have a line for this activity type
- The line uses the wrong unit. Use **Per Unit** for Receiving, Picking and Packing, and **Per Order** for Shipping
- The rate is set to $0.00

Fix the client's rate card first. Charges for new work will then be created. For work already done, add the missing charge by hand.

### How do I correct a wrong charge?

Billing transactions are linked to their source documents. If the source document was wrong (e.g., wrong received quantity), correct the source document. When you cancel a [Receiving](/user/receiving), its charges are removed. Charges that were already invoiced get a correction with a negative quantity, which goes on the client's next invoice. If you need to adjust a charge manually, contact your system administrator.

### Can I create a billing transaction by hand?

Yes, if you need to add a special charge (like a handling fee or surcharge), you can create a billing transaction manually. [Storage charges](#storage-charges) are also added by hand. For receiving, picking, packing and shipping, let the system create them automatically.

::: warning
If a client's rate card is missing or inactive, the system does not create billing transactions, so the work goes unbilled. The person completing the work sees an orange **Charge not created** message and should tell the billing team. Check the [Rate Card](/user/rate-card) page to make sure each active client has an active rate card that covers every activity.
:::

## Invoice Several Charges Together

1. Open **Billing Transaction List**. Charges that still need an invoice show **To Invoice**
2. Filter by **Client**, then tick the charges you want on the invoice
3. Click **Actions > Create Sales Invoice**
4. Check the draft invoice and submit it. The charges then show **Invoiced**

All ticked charges must belong to the same client. A charge that is already invoiced cannot be invoiced again.

For one job, you can also open the Job Record and click **Create > Sales Invoice**. It lists all charges of the job that are not invoiced yet.

## Viewing Billing on a Job Record

If you use [Warehouse Job Records](/user/warehouse-job), you can see all billing for a specific job in one place:

1. Open the Job Record
2. Go to the **Financials** tab
3. Click **Fetch Linked Vouchers**
4. The system pulls in all Billing Transactions linked to this job
5. You can see **Total Revenue**, **Total Cost**, and **Gross Profit** at the bottom

This is the easiest way to check if a job is profitable.

## What Happens Next?

Billing transactions feed into your invoicing process:
- At the end of the billing period, review all transactions for each client
- Create the invoice from the charges, as described in [Invoice Several Charges Together](#invoice-several-charges-together)
- Share with the client for payment
