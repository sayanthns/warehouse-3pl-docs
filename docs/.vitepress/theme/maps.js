// Content of the workflow diagrams. Each row runs left to right, then continues in the row below.
// Up to 5 steps per row. auto: done by the system. charge: logs a billing transaction.
// wide: one full-width step. join: every step above points down to this row.

const L = (p) => `/user/${p}.html`
const asn = { icon: 'asn', title: 'ASN', sub: 'Office', link: L('asn') }
const receive = { icon: 'receive', title: 'Receiving', sub: 'Dock', link: L('receiving'), charge: true }
const putaway = { icon: 'putaway', title: 'Putaway', sub: 'Operator', link: L('putaway') }
const stock = { icon: 'item', title: 'Stock in bin', sub: 'Automatic', auto: true }
const order = { icon: 'order', title: 'Client order', sub: 'Office', link: L('client-order') }
const wave = { icon: 'wave', title: 'Wave', sub: 'Office', link: L('wave') }
const pick = { icon: 'pick', title: 'Pick', sub: 'Picker', link: L('pick-pack'), charge: true }
const pack = { icon: 'pack', title: 'Pack', sub: 'Packer', link: L('pick-pack'), charge: true }
const note = { icon: 'ship', title: 'Delivery note', sub: 'Dispatch', link: L('pick-pack'), charge: true }

const setup = {
  name: 'Set-up', tone: 'setup',
  nodes: [
    { icon: 'client', title: 'Client account', sub: '3PL customer', link: L('client-setup') },
    { icon: 'item', title: 'Items', sub: 'Client SKUs', link: L('items') },
    { icon: 'warehouse', title: 'Warehouses', sub: 'Zones and bins', link: L('warehouse') },
    { icon: 'policy', title: 'Inventory policy', sub: 'Stock rules', link: L('inventory-policy') },
    { icon: 'rate', title: 'Rate card', sub: 'Your prices', link: L('rate-card') },
  ],
}
const job = {
  name: 'Job', tone: 'setup', wide: true,
  nodes: [{ icon: 'job', title: 'Warehouse Job Record', sub: 'Links every document below and shows stock, charges and profit', link: L('warehouse-job') }],
}
const inbound = { name: 'Inbound', tone: 'inbound', nodes: [asn, receive, putaway, stock] }
const outbound = { name: 'Outbound', tone: 'outbound', nodes: [order, wave, pick, pack, note] }

export const maps = {
  endToEnd: {
    title: 'Workflow from set-up to invoice',
    rows: [setup, job, inbound, outbound, {
      name: 'Billing', tone: 'billing',
      nodes: [
        { icon: 'bill', title: 'Review charges', sub: 'Office', link: L('billing') },
        { icon: 'invoice', title: 'Sales invoice', sub: 'Office', link: L('billing') },
        { icon: 'report', title: 'Job profit', sub: 'Automatic', auto: true, link: L('warehouse-job') },
      ],
    }],
  },
  inbound: { title: 'Inbound workflow', rows: [inbound] },
  inboundJob: { title: 'Inbound workflow from the job record', rows: [job, inbound] },
  outbound: { title: 'Outbound workflow', rows: [outbound] },
  outboundJob: { title: 'Outbound workflow from the job record', rows: [job, outbound] },
  day: {
    title: 'A typical day in the warehouse',
    rows: [
      { ...inbound, name: 'Morning' },
      { ...outbound, name: 'Afternoon' },
      {
        name: 'Evening', tone: 'billing',
        nodes: [
          { icon: 'bill', title: 'Check billing', sub: "Day's charges", link: L('billing') },
          { icon: 'report', title: 'Check reports', sub: 'Stock levels', link: L('reports') },
        ],
      },
    ],
  },
  charge: {
    title: 'How an activity becomes an invoice',
    rows: [{
      tone: 'billing',
      nodes: [
        { icon: 'goods', title: 'Activity done', sub: 'Such as a pick' },
        { icon: 'rate', title: 'Rate lookup', sub: 'Automatic', auto: true, link: L('rate-card') },
        { icon: 'bill', title: 'Charge', sub: 'Automatic', auto: true, link: L('billing') },
        { icon: 'invoice', title: 'Sales invoice', sub: 'Office' },
      ],
    }],
  },
  policy: {
    title: 'How the system chooses an inventory policy',
    rows: [
      {
        name: 'Checked left to right', tone: 'setup',
        nodes: [
          { icon: 'search', title: ['Client, group', 'and zone'] },
          { icon: 'search', title: ['Client', 'and group'] },
          { icon: 'search', title: ['Client', 'and zone'] },
          { icon: 'search', title: ['Client', 'only'] },
          { icon: 'policy', title: ['System', 'default'] },
        ],
      },
      { tone: 'outbound', wide: true, join: true, nodes: [{ icon: 'pick', title: 'The first match is used', sub: 'No match moves on to the next check' }] },
    ],
  },
}
