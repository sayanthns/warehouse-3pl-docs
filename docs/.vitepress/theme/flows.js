// Content of every process flow in the docs. Edit the wording here, not in the pages.
// tone: setup | inbound | outbound | billing. icon: a key of icons.js.

const setup = {
  name: 'Set-up', note: 'Done once', tone: 'setup',
  steps: [
    { icon: 'client', title: 'Create the client account', link: '/user/client-setup.html', text: 'A customer marked as a 3PL client' },
    { icon: 'item', title: 'Add items and client SKUs', link: '/user/items.html', text: 'Your items, linked to the codes the client uses' },
    { icon: 'warehouse', title: 'Set up warehouses and bins', link: '/user/warehouse.html', text: 'Zone, aisle, rack, level and bin', auto: ['Fills in the bin ID and barcode value'] },
    { icon: 'policy', title: 'Configure the inventory policy', link: '/user/inventory-policy.html', text: 'Stock rules for the client' },
    { icon: 'rate', title: 'Create the rate card', link: '/user/rate-card.html', text: 'Price for each activity' },
  ],
}

const job = {
  name: 'Job', note: 'One per shipment or contract', tone: 'setup',
  steps: [{ icon: 'job', title: 'Create a Warehouse Job Record', link: '/user/warehouse-job.html', text: 'Ties the documents below together', auto: ['Shows stock, charges and profit for the job'] }],
}

const inbound = {
  name: 'Inbound', note: 'Goods coming in', tone: 'inbound',
  steps: [
    { icon: 'asn', title: 'Create the ASN', who: 'Office', link: '/user/asn.html', text: 'What the client is sending, and when', auto: ['ASN confirmed on submit'] },
    { icon: 'receive', title: 'Receive the goods', who: 'Dock', link: '/user/receiving.html', text: 'Count what arrived against the ASN', auto: ['Stock added at the staging dock', 'Putaway task created for each item', 'Receiving charge logged'] },
    { icon: 'putaway', title: 'Put the goods away', who: 'Operator', link: '/user/putaway.html', text: 'Move each item to its suggested bin', auto: ['Stock moved from the dock to storage'] },
  ],
}

const outbound = {
  name: 'Outbound', note: 'Goods going out', tone: 'outbound',
  steps: [
    { icon: 'order', title: 'Create the client order', who: 'Office', link: '/user/client-order.html', text: 'Items, quantity and ship-by date', auto: ['Stock allocated on submit', 'Warns if stock is short; the order stays Confirmed'] },
    { icon: 'wave', title: 'Release a wave', who: 'Office', link: '/user/wave.html', text: 'Group orders to pick together', auto: ['Pick task created for each order'] },
    { icon: 'pick', title: 'Pick the items', who: 'Picker', link: '/user/pick-pack.html', text: 'Collect the quantity from each location', auto: ['Pack task created', 'Picking charge logged'] },
    { icon: 'pack', title: 'Pack the order', who: 'Packer', link: '/user/pick-pack.html', text: 'Check the items, cartons and weight', auto: ['Order marked Packed', 'Packing charge logged'] },
    { icon: 'ship', title: 'Ship the order', who: 'Dispatch', link: '/user/pick-pack.html', text: 'Create the delivery note when the goods leave', auto: ['Stock reduced', 'Order marked Shipped', 'Shipping charge logged'] },
  ],
}

const billing = {
  name: 'Billing', note: 'Charges from the rate card', tone: 'billing',
  steps: [
    { icon: 'bill', title: 'Review the charges', who: 'Office', link: '/user/billing.html', text: 'Everything logged for the client' },
    { icon: 'invoice', title: 'Create the sales invoice', who: 'Office', link: '/user/billing.html', text: 'From the logged charges', auto: ['Job profit updated'] },
  ],
}

export const flows = {
  endToEnd: { stages: [setup, job, inbound, outbound, billing] },
  inbound: { stages: [inbound] },
  inboundJob: { stages: [job, inbound] },
  outbound: { stages: [outbound] },
  outboundJob: { stages: [job, outbound] },
  day: {
    stages: [
      { ...inbound, name: 'Morning', note: 'Inbound' },
      { ...outbound, name: 'Afternoon', note: 'Outbound' },
      {
        name: 'End of day', note: 'Review', tone: 'billing',
        steps: [
          { icon: 'bill', title: 'Check billing', link: '/user/billing.html', text: "The day's charges" },
          { icon: 'report', title: 'Check reports', link: '/user/reports.html', text: 'Stock levels and activity' },
        ],
      },
    ],
  },
  charge: {
    left: 'What happens', right: 'Result',
    stages: [{
      name: 'From activity to invoice', tone: 'billing',
      steps: [
        { icon: 'goods', title: 'A warehouse activity is completed', text: 'Receiving, picking, packing or shipping', auto: ['Billing transaction created with client, activity and quantity'] },
        { icon: 'rate', title: "The client's rate card is checked", text: 'Looks for a price for this activity', auto: ['Price found: amount = quantity × rate', 'No price: no charge is created and the user sees a warning'] },
        { icon: 'invoice', title: 'The charges are invoiced', text: 'Billing transactions are collected for the client', auto: ['Sales invoice'] },
      ],
    }],
  },
  policy: {
    left: 'Checked in this order', right: 'If a policy matches',
    stages: [{
      name: 'Which policy applies', note: 'First match wins', tone: 'setup',
      steps: [
        { icon: 'search', title: 'Client, item group and temperature zone', auto: ['Used. The checks stop here'] },
        { icon: 'search', title: 'Client and item group', auto: ['Used. The checks stop here'] },
        { icon: 'search', title: 'Client and temperature zone', auto: ['Used. The checks stop here'] },
        { icon: 'search', title: 'Client only', auto: ['Used. The checks stop here'] },
        { icon: 'policy', title: 'System default', text: 'Reached only when nothing above matched' },
      ],
    }],
  },
  example: {
    right: 'Result',
    stages: [
      { name: 'Day 1', note: 'Set-up', tone: 'setup', steps: [
        { icon: 'job', title: 'Create the job record', text: 'Client: TechGear Inc' },
        { icon: 'asn', title: 'Create the ASN', text: '500 × Widget-A, 180 × Gadget-B' },
      ] },
      { name: 'Day 2', note: 'Receiving', tone: 'inbound', steps: [
        { icon: 'receive', title: 'Truck arrives, submit Receiving', text: 'Created from the ASN', auto: ['680 units in staging at $0', '2 putaway tasks', 'Receiving fee $150.00'] },
        { icon: 'putaway', title: 'Complete putaway', text: 'Widget-A to A-03-02, Gadget-B to B-01-04', auto: ['Stock moved to the bins'] },
      ] },
      { name: 'Day 3', note: 'Shipping', tone: 'outbound', steps: [
        { icon: 'order', title: 'Create the client order', text: '50 × Widget-A to Customer XYZ' },
        { icon: 'wave', title: 'Release the wave', auto: ['Pick task: A-03-02, quantity 50'] },
        { icon: 'pick', title: 'Complete the pick', auto: ['Pack task', 'Pick fee $50.00'] },
        { icon: 'pack', title: 'Complete the pack', auto: ['Pack fee charged'] },
        { icon: 'ship', title: 'Create the delivery note', auto: ['Order shipped', 'Ship fee charged. Pack and ship: $150.00'] },
      ] },
      { name: 'Result', note: 'On the job record', tone: 'billing', steps: [
        { icon: 'report', title: 'Open the job overview', auto: ['In 680, out 50, balance 630', 'Revenue $350, profit $350 (100%)'] },
      ] },
    ],
  },
}

export const tracks = {
  order: {
    steps: [
      { name: 'Draft', when: 'Order saved' }, { name: 'Confirmed', when: 'Submitted' },
      { name: 'Allocated', when: 'All stock found' }, { name: 'Picking', when: 'Wave released' },
      { name: 'Picked', when: 'Pick complete' }, { name: 'Packing', when: 'Packing started' },
      { name: 'Packed', when: 'Pack complete' }, { name: 'Shipped', when: 'Delivery note created' },
      { name: 'Closed', when: 'Billing done' },
    ],
    exit: { name: 'Cancelled', when: 'is possible from Confirmed or Allocated.' },
  },
  job: {
    steps: [
      { name: 'Created', when: 'New job' }, { name: 'Confirmed', when: 'Work begins' },
      { name: 'In Progress', when: 'Goods moving' }, { name: 'Invoiced', when: 'All work done' },
      { name: 'Completed', when: 'Payment received' }, { name: 'Closed', when: 'Archived' },
    ],
    exit: { name: 'Cancelled', when: 'is possible from In Progress.' },
  },
}
