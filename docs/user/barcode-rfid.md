# Barcode & RFID

This page lists what the system supports today and what is added as part of a project.

| Feature | Status |
|---|---|
| Barcode value on every bin location | Available |
| One or more barcodes per item | Available |
| Scan items on Stock Entry, Delivery Note, Pick List and Stock Reconciliation | Available |
| Printed labels for items, bins and pallets | Needs set-up for your label size and printer |
| Scanning on the Receiving, Putaway, Pick Task and Pack Task screens | Not included; project addition |
| RFID readers and tags | Not included; separate integration |

## Bin barcodes

Each [Warehouse Location](/user/warehouse) has a **Barcode** field. If you leave it blank, the system fills it with the bin ID, for example `PF-Z-R01-L1-B01`. The field holds the barcode value; it does not print a label.

## Item barcodes

Open the item and add its codes in the **Barcodes** table.

## Scan items into a document

1. Open a Stock Entry, Delivery Note, Pick List or Stock Reconciliation
2. Click the **Scan Barcode** field
3. Scan the item. The system adds the item, or increases its quantity if it is already in the table

A USB or Bluetooth scanner that types like a keyboard is enough.

## Plan labels or RFID

Have these details ready before asking for either:

- **Labels:** label size, printer model, and what to print on each label
- **RFID:** reader and tag models, and where they will be used (gate, receiving or stock count)
