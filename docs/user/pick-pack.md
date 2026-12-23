# Picking & Packing

This page covers two related tasks:
- **Pick Tasks** -- collecting items from warehouse bins
- **Pack Tasks** -- verifying and packing items into cartons for shipping

::: tip On the phone
Pickers and packers can do all of this from the [mobile app](/user/mobile-app#pick).
:::

---

## Part 1: Pick Tasks

### What is a Pick Task?

A **Pick Task** is an assignment to pick specific items from specific bins in the warehouse. It tells you exactly where to go, what to grab, and how much.

Pick tasks are created automatically when a [Wave](/user/wave) is released. You do not create them by hand.

### How to Work on a Pick Task

#### Step 1: Open the Pick Task list

Type **Pick Task** in the search bar and click on **Pick Task List**.

![Pick List](/screenshots/user_pick_list.jpg)

#### Step 2: Filter for pending tasks

Click the **Status** filter and select **Pending**. This shows all tasks waiting to be done.

You can also filter by:
- **Wave** -- to see tasks for a specific wave
- **Warehouse** -- to see only tasks in your zone

#### Step 3: Open a task

Click on a task to see the details:

- **Wave** -- Which wave this task belongs to
- **Client Order** -- Which customer order this is for
- **Items to Pick** -- A table showing:
  - **Item** -- What to pick. Example: "Organic Almond Milk 1L"
  - **Quantity** -- How many to pick. Example: "50 units"
  - **Source Bin** -- Where to get it. Example: "AMB-A-01-02-A-003"
  - **Lot No** -- Which batch to pick (if lot-tracked)

![Pick Form](/screenshots/user_pick_form.jpg)

#### Step 4: Pick the items

1. Go to the first **Source Bin** listed on the task
2. Confirm you are at the right bin (compare the bin label with the task)
3. Pick the listed **Quantity** of the listed **Item**
4. If there are multiple items, repeat for each line
5. Place all picked items on your cart or in a tote

#### Step 5: Mark as Complete

Once you have picked everything:
1. Return to the task in the system
2. Tick any extra work you did in the **Extra Services** table
3. Click **Complete Picking**
4. The task changes to "Complete" and the order to "Picked"

::: tip
Work through the pick list in bin order (the bins are usually sorted by location). This minimizes walking back and forth across the warehouse.
:::

### What Happens When a Pick Task is Completed?

::: info What happens behind the scenes

When you complete a pick task:

1. **A Pack Task is created** -- The system automatically creates a [Pack Task](#part-2-pack-tasks) for the picked items.
2. **The Client Order status updates** -- The order moves to "Picked".
3. **Billing Transactions are created** -- The system charges the picking fee, and each extra service you ticked, from the client's [Rate Card](/user/rate-card).
:::

### Common Pick Task Problems

#### Bin is empty but task says items should be there

1. Check surrounding bins -- the item may have been placed one bin over
2. Check if another worker already picked from this bin
3. Report the discrepancy to your supervisor
4. Do not complete the task with the wrong quantity

#### Not enough items in the bin

If the bin has fewer items than the task requires:
1. Pick what is available
2. Note the actual quantity picked
3. Report the short pick to your supervisor
4. The system may need to source the remaining items from another bin

::: warning
Never pick items from a different bin than what the task says unless instructed by your supervisor. Picking from the wrong bin causes stock discrepancies.
:::

---

## Part 2: Pack Tasks

### What is a Pack Task?

A **Pack Task** is an assignment to verify picked items and pack them into boxes or cartons for shipping. It is the final check before goods leave the warehouse.

Pack tasks are created automatically when a Pick Task is completed. You do not create them by hand.

### How to Work on a Pack Task

#### Step 1: Open the Pack Task list

Type **Pack Task** in the search bar and click on **Pack Task List**.

![Pack List](/screenshots/user_pack_list.jpg)

#### Step 2: Filter for pending tasks

Click the **Status** filter and select **Pending**.

#### Step 3: Open a task

Click on a task to see:

- **Client Order** -- Which customer order this is for
- **Shipping Address** -- Where the package is going
- **Items to Pack** -- A table showing:
  - **Item** -- What to pack. Example: "Organic Almond Milk 1L"
  - **Quantity** -- How many. Example: "50 units"
  - **Lot No** -- Which batch (if applicable)

![Pack Form](/screenshots/user_pack_form.jpg)

#### Step 4: Verify and pack

1. Check that the physical items on the packing table match the list
2. Verify the **quantity** of each item
3. Verify the **lot numbers** if applicable
4. Pack items into appropriate cartons or boxes
5. Apply shipping labels if required
6. Note the number of cartons used

#### Step 5: Mark as Complete

Once everything is packed:
1. Return to the task in the system
2. Tick any extra work you did, such as wrapping, in the **Extra Services** table
3. Click **Complete Packing**
4. The task changes to "Complete" and the order to "Packed"

#### Step 6: Ship the order

When the goods leave, click **Create Delivery Note** on the Pack Task. The order moves to "Shipped".

### What Happens When a Pack Task is Completed?

::: info What happens behind the scenes

When you complete a pack task:

1. **The Client Order status updates** -- The order moves to "Packed".
2. **Billing Transactions are created** -- The system charges the packing fee, and each extra service you ticked, from the client's [Rate Card](/user/rate-card).

When you create the Delivery Note:

1. **Stock is deducted** -- The shipped items are removed from your inventory.
2. **The Client Order moves to "Shipped"**.
3. **The shipping fee is charged**.

If a Delivery Note is cancelled, the order goes back to "Packed" and you can create a new one.
:::

### Common Pack Task Problems

#### Items do not match the task

If the physical items do not match what the task says:
1. Stop packing
2. Check if the correct items were picked
3. Report the mismatch to your supervisor
4. Do not complete the task until the issue is resolved

#### Damaged item found during packing

If you find a damaged item while packing:
1. Set the damaged item aside
2. Note the damage
3. Report to your supervisor -- they may need to pick a replacement from the warehouse
4. Do not ship damaged goods

::: warning
Always verify items before packing. The pack task is your last chance to catch mistakes before goods leave the warehouse. Once shipped, fixing errors is expensive.
:::

## Pick and Pack Task Statuses

| Status | What It Means |
|---|---|
| **Pending** | Task created, waiting to be started |
| **In Progress** | Worker is currently working on it |
| **Complete** | Task is done |
| **Cancelled** | Task was cancelled |

## What Happens Next?

After packing is complete:
- The goods are ready for carrier pickup or delivery, and the [Client Order](/user/client-order) shows as "Packed"
- Create the Delivery Note when they leave. The order then shows as "Shipped"
- [Billing charges](/user/billing) for picking, packing and shipping are recorded
