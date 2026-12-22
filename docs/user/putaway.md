# Putaway Tasks

## What is Putaway?

**Putaway** is the process of moving goods from the staging area (where they were unloaded) to their storage bins (where they will be kept until needed).

After you [receive goods](/user/receiving), the system creates putaway tasks automatically. Each task tells you: which item to move, how much, where it is now, and where it should go.

## When Do Putaway Tasks Appear?

Putaway tasks are created automatically when you submit a [Receiving](/user/receiving) record. You do not create them manually.

The system uses the [Inventory Policy](/user/inventory-policy) to decide which bin each item goes to. It considers:
- The item's temperature zone (cold items go to cold storage)
- The putaway strategy (nearest bin, consolidate with existing stock, etc.)
- Bin capacity (it will not overfill a bin)

## How to Work on a Putaway Task

### Step 1: Open the Putaway Task list

Type **Putaway Task** in the search bar and click on **Putaway Task List**.

![Putaway List](/screenshots/user_putaway_list.png)

### Step 2: Filter for pending tasks

Click the **Status** filter and select **Pending**. This shows all tasks waiting to be done.

You can also filter by:
- **Warehouse** -- to see only tasks for your zone
- **Client** -- to see only tasks for a specific client

### Step 3: Open a task

Click on a task to open it. You will see:

- **Item** -- What product to move. Example: "Organic Almond Milk 1L"
- **Quantity** -- How many to move. Example: "200 units"
- **Source Location** -- Where the goods are now. Example: "Receiving Dock"
- **Target Location** -- Where the goods should go. Example: "AMB-A-01-02-A-003"
- **Lot No** -- The batch number (if applicable)

### Step 4: Physically move the goods

1. Go to the **Source Location** (usually the receiving dock or staging area)
2. Find the item and quantity listed on the task
3. Move them to the **Target Location** (the storage bin)
4. Confirm you are at the right bin (compare the bin label with the **Target Location**)

### Step 5: Mark the task as Complete

Once the goods are in the correct bin:
1. Open the task in the system
2. Click the **Complete** button
3. The status changes to "Completed"

::: tip
Compare the bin label with the Target Location before you put the goods down. This screen does not have barcode scanning; see [Barcode & RFID](/user/barcode-rfid).
:::

## What Happens When You Complete a Task?

::: info What happens behind the scenes
When you mark a putaway task as complete, the system creates a **Stock Entry** that moves the inventory from the staging warehouse to the storage bin. This updates the stock levels so reports show the correct location for each item.
:::

## Common Situations

### Target bin is full

If you get to the bin and it is already full:
1. Do not complete the task yet
2. Contact your supervisor or warehouse manager
3. They can reassign the task to a different bin

### Cannot find the item at the source

If the item is not at the receiving dock:
1. Check if another worker already moved it
2. Check if the receiving record has the correct quantity
3. Contact your supervisor if the item is missing

### Wrong item at the source

If the item at the source does not match the task:
1. Do not move it
2. Report the mismatch to your supervisor
3. There may have been a receiving error

::: warning
Always verify the item and quantity before completing a putaway task. Moving the wrong item to a bin causes stock discrepancies that are hard to fix later.
:::

## Putaway Task Statuses

| Status | What It Means |
|---|---|
| **Pending** | Task created, waiting for someone to do it |
| **In Progress** | Someone has started working on this task |
| **Completed** | Goods have been moved to the target bin |
| **Cancelled** | Task was cancelled (e.g., receiving was reversed) |

## What Happens Next?

After putaway is complete:
- The goods are now in their storage bins and available for [picking](/user/pick-pack)
- Stock reports will show the correct bin locations (see [Reports](/user/reports))
- When a [Client Order](/user/client-order) comes in, the system knows where to find the items
