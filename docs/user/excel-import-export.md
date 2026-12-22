# Excel Import & Export

You can export records to Excel at every stage, and create ASNs or bin locations from an Excel file.

## Export to Excel

### Which stages can be exported

| Stage | Where to export from |
|---|---|
| ASN | **ASN** list |
| GRN | **Receiving** list |
| Putaway | **Putaway Task** list |
| Stock | **Stock Balance** report, or **3PL Stock by Pallet-Box-Pcs** where it is installed |
| Orders | **Client Order** list |
| Picking | **Pick Task** list |
| Packing | **Pack Task** list |
| Dispatch | **Delivery Note** list |
| Billing | **Billing Transaction** list |

### Export from a list

1. Open the list, for example **ASN**
2. Filter the list if needed, then tick the records you want
3. Click **Actions → Export**
4. Set **File Type** to **Excel** (it opens as CSV)
5. Tick the fields you want. Only the required fields are ticked at first; click **Select All** for everything, including item lines
6. Click **Export**

![Export dialog](/screenshots/user_export_dialog.png)

### Export from a report

1. Open the report and set the filters
2. Click the **...** menu at the top right
3. Click **Export** and choose **Excel**

## Import ASNs from Excel

One file can create several ASNs, each with many items.

**Sample file:** <a href="/downloads/ASN-Import-Sample.xlsx" download>ASN-Import-Sample.xlsx</a>. The client and item names in it are examples; replace them with your own.

### Step 1: Start the import

Open the **ASN** list, click the **...** menu at the top right and choose **Import**.

![Import in the ASN list menu](/screenshots/user_asn_import_menu.png)

### Step 2: Choose the import type

Set **Import Type** to **Insert New Records** and click **Save**. Leave **Submit After Import** unticked, so you can review the ASNs before submitting them.

![New Data Import](/screenshots/user_data_import_new.png)

### Step 3: Get the template

Click **Download Template**, or use the sample file above.

### Step 4: Fill in the file

| Column | Required | Notes |
|---|---|---|
| Client | Yes | Exact client name. Must be marked as a 3PL client |
| Expected Date | Yes | Format `2027-01-10` |
| Supplier Ref | No | The client's own reference |
| Item Code (Items) | Yes | The item must already exist |
| Expected Qty (Items) | Yes | More than 0 |
| UOM (Items) | Yes | For example `Pcs` |
| Lot No (Items) | No | |
| Expiry Date (Items) | No | Format `2028-06-30` |

To add more items to the same ASN, put them on the rows below and leave **Client**, **Expected Date** and **Supplier Ref** blank. A row with a client starts a new ASN.

| Client | Expected Date | Item Code (Items) | Expected Qty (Items) | UOM (Items) |
|---|---|---|---|---|
| Client A | 2027-01-10 | ITEM-1 | 500 | Pcs |
| | | ITEM-2 | 240 | Pcs |
| Client B | 2027-01-12 | ITEM-3 | 300 | Pcs |

This example creates two ASNs: Client A with two items, and Client B with one.

### Step 5: Upload and import

1. Attach the file under **Import File** and save
2. Check the **Preview**. Wrong item codes or client names are listed as warnings; fix them in the file and attach it again
3. Click **Start Import**
4. The **Import Log** shows a link to each ASN created

The ASNs are created as **Draft**. Open each one, check it and click **Submit**. See [ASN](/user/asn).

## Import bin locations from Excel

**Sample file:** <a href="/downloads/BIN-Import-Sample.xlsx" download>BIN-Import-Sample.xlsx</a>

### Add new bins

Follow the same steps from the **Warehouse Location** list, with **Import Type** set to **Insert New Records**.

| Column | Required | Notes |
|---|---|---|
| Warehouse | Yes | Exact warehouse name. It must already exist |
| Zone, Aisle, Rack, Level, Bin Code | Yes | Together these make the bin ID, for example `PF-Z-R01-L1-B01` |
| Location Type | Yes | Pick Face, Reserve, Staging, Dock, QC Hold, Shipping Dock or Receiving Dock |
| Status | Yes | Available, Occupied, Blocked or Maintenance |
| Temperature Zone | No | Frozen, Refrigerated, Cool, Controlled Ambient or Ambient |
| Owning Client | No | Fill in only if the bin is reserved for one client |
| Max Weight (kg), Max Volume (cbm) | No | Capacity of the bin |
| Barcode | No | Leave blank to use the bin ID as the barcode |

### Update existing bins

1. In the **Warehouse Location** list, export the bins you want to change, including the **ID** column
2. Change the values in the file. Keep **ID** as it is
3. Import the file with **Import Type** set to **Update Existing Records**

::: warning
In an update file, a row with no changes is reported as failed with "No changes to update". The other rows are still updated.
:::

## If you cannot see Import

Import must be switched on by an administrator, once for each site. For both **ASN** and **Warehouse Location**:

1. Open **Customize Form**, select the form, tick **Allow Import** and click **Update**
2. Open **Role Permissions Manager**, select the form and tick **Import** for the roles that will upload files

Without the second step, a user can see the Import menu but gets a permission error when saving the import.
