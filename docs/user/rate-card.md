# Rate Cards (Pricing)

## What is a Rate Card?

A **Rate Card** is the price list for a client. It defines how much you charge for each warehouse activity -- receiving goods, storing them, picking orders, packing, and shipping.

Every client has their own rate card because pricing is usually negotiated per client.

## Why Use Rate Cards?

Rate cards let the system automatically calculate charges. When a warehouse worker receives 500 units, the system looks up the receiving rate and creates a billing record. No one has to calculate charges by hand.

## How to Create a Rate Card

### Step 1: Open the Rate Card list

Type **Rate Card** in the search bar and click on **Rate Card List**.

![Rate Card List](/screenshots/user_ratecard_list.jpg)

### Step 2: Click "Add Rate Card"

Click the **+ Add Rate Card** button.

### Step 3: Select the Client

- **Client** -- Choose which client this rate card is for.
- **Rate Card Name** -- Give it a name. Example: "FreshFoods 2026 Rates"
- **Effective From** -- The date these rates start. Example: "2026-01-01"
- **Effective To** -- (Optional) The last day these rates are used. Leave blank if there is no end date.

### Step 4: Add Rate Card Lines

Click **Add Row** in the rates table to add each activity and its price.

Each line has:

- **Activity Type** -- What you are charging for
- **UOM** (Unit of Measure) -- How you measure it
- **Rate** -- How much you charge per unit
- **Minimum Charge** -- (Optional) The least this client pays for this activity in a month. See [Monthly minimum charge](#monthly-minimum-charge)

Here are the common activity types:

| Activity Type | What It Means | Example Rate |
|---|---|---|
| **Receiving** | Charged when goods arrive at the warehouse | $0.50 per unit |
| **Storage** | Charged for space used in the warehouse. [Added by hand](/user/billing#storage-charges) each month | $15.00 per pallet per month |
| **Picking** | Charged when items are picked from bins for an order | $0.35 per unit |
| **Packing** | Charged when items are packed into boxes/cartons | $0.25 per unit |
| **Shipping** | Charged for each order that ships out | $5.00 per order |

#### Example Rate Card

Here is what a complete rate card might look like:

| Activity Type | UOM | Rate |
|---|---|---|
| Receiving | Per Unit | $0.50 |
| Storage | Per Pallet | $15.00 |
| Picking | Per Unit | $0.35 |
| Packing | Per Unit | $0.25 |
| Shipping | Per Order | $5.00 |

### Step 5: Activate the Rate Card

Set the **Status** field to **Active**. The system uses the active card that is valid on the date of the work. If several are valid, it uses the one with the latest **Effective From** date. Work entered late gets the prices of its own date.

### Step 6: Save

Click **Save** (Ctrl+S).

::: tip
To change prices, create a new rate card with a new **Effective From** date and set it to "Active". Keep the old card, so you have a history of past pricing. The old card's status does not change by itself: leave it "Active" until the new card starts, then set it to "Expired" by hand.
:::

::: warning
An active card stops being used after its **Effective To** date. Create the next card before that date.

If a client has no active rate card, the system creates no charges and shows an orange **Charge not created** message when work is completed. The same happens if an activity is missing from the rate card or uses the wrong unit. Use **Per Unit** for Receiving, Picking and Packing, and **Per Order** for Shipping. If an activity is free for this client, add it with rate 0 and no message appears.
:::

## How Rates Are Used

When warehouse activities happen, the system automatically looks up the rate:

1. Worker receives 680 units for FreshFoods
2. System finds FreshFoods' active rate card
3. Receiving rate is $0.50 per unit
4. System creates a billing transaction: 680 x $0.50 = $340.00

You do not need to do anything for receiving, picking, packing and shipping. Only storage is added by hand. See [Billing & Charges](/user/billing) for more details.

## Monthly Minimum Charge

If a client's charges for an activity are below the **Minimum Charge** for the month, the system adds one extra charge for the difference. This happens on the 1st of the next month.

Example: the Picking minimum is $500.

| Picking charges in the month | Extra charge added |
|---|---|
| $320 | $180 |
| $500 or more | None |
| No picking at all | None |

The extra charge is dated the last day of the month. Its **Source Doctype** is "Rate Card", so you can tell it apart from normal charges.

::: warning
Charges you add for a past month after the 1st do not change the extra charge. Correct it by hand before you invoice.
:::

::: info What happens behind the scenes
Every time a receiving, pick task, or pack task is completed, the system creates a Billing Transaction. It pulls the rate from the client's active rate card and multiplies it by the quantity. This happens in the background with no extra steps needed from you.
:::

## What Happens Next?

After creating a rate card:

- The system will use it to calculate charges for all [Billing Transactions](/user/billing)
- You can view charges in the [Billing & Charges](/user/billing) page
- The rate card link will appear on the [Client record](/user/client-setup) under "Active Rate Card"
