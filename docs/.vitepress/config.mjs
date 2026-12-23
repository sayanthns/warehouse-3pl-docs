import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'Warehouse 3PL',
  description: '3PL Warehouse Management System Documentation',
  base: '/',
  markdown: {
    mermaid: true,
  },
  mermaid: {},
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'User Guide', link: '/user/' },
      { text: 'Developer Guide', link: '/guide/overview' },
      { text: 'Workflows', items: [
        { text: 'End-to-End Flow', link: '/guide/end-to-end-flow' },
        { text: 'Inbound', link: '/guide/inbound-workflow' },
        { text: 'Outbound', link: '/guide/outbound-workflow' },
      ]},
      { text: 'Reference', items: [
        { text: 'Master Data', link: '/guide/master-data' },
        { text: 'Billing', link: '/guide/billing' },
        { text: 'Policy Engine', link: '/guide/policy-engine' },
      ]},
    ],
    sidebar: {
      '/user/': [
        {
          text: 'User Guide',
          collapsed: false,
          items: [
            { text: 'Home', link: '/user/' },
          ]
        },
        {
          text: 'Setup (One-Time)',
          collapsed: false,
          items: [
            { text: 'Client Setup', link: '/user/client-setup' },
            { text: 'Items & Client Items', link: '/user/items' },
            { text: 'Warehouses & Locations', link: '/user/warehouse' },
            { text: 'Inventory Policies', link: '/user/inventory-policy' },
            { text: 'Rate Cards (Pricing)', link: '/user/rate-card' },
          ]
        },
        {
          text: 'Job Management',
          collapsed: false,
          items: [
            { text: 'Warehouse Job Record', link: '/user/warehouse-job' },
          ]
        },
        {
          text: 'Inbound (Receiving)',
          collapsed: false,
          items: [
            { text: 'ASN (Incoming Goods Notice)', link: '/user/asn' },
            { text: 'Receiving Goods', link: '/user/receiving' },
            { text: 'Putaway Tasks', link: '/user/putaway' },
          ]
        },
        {
          text: 'Outbound (Shipping)',
          collapsed: false,
          items: [
            { text: 'Client Orders', link: '/user/client-order' },
            { text: 'Waves (Batch Processing)', link: '/user/wave' },
            { text: 'Picking & Packing', link: '/user/pick-pack' },
          ]
        },
        {
          text: 'Billing & Reports',
          collapsed: false,
          items: [
            { text: 'Billing & Charges', link: '/user/billing' },
            { text: 'Reports & Stock Checks', link: '/user/reports' },
          ]
        },
        {
          text: 'Tools',
          collapsed: false,
          items: [
            { text: 'Mobile App', link: '/user/mobile-app' },
            { text: 'Excel Import & Export', link: '/user/excel-import-export' },
            { text: 'Barcode & RFID', link: '/user/barcode-rfid' },
          ]
        }
      ],
      '/guide/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Overview', link: '/guide/overview' },
            { text: 'End-to-End Flow', link: '/guide/end-to-end-flow' },
            { text: 'Master Data Setup', link: '/guide/master-data' },
          ]
        },
        {
          text: 'Workflows',
          items: [
            { text: 'Inbound: ASN → Receiving → Putaway', link: '/guide/inbound-workflow' },
            { text: 'Outbound: Order → Wave → Pick → Pack → Ship', link: '/guide/outbound-workflow' },
          ]
        },
        {
          text: 'Reference',
          items: [
            { text: 'Billing & Pricing', link: '/guide/billing' },
            { text: 'Inventory Policy Engine', link: '/guide/policy-engine' },
            { text: 'How-To Guides', link: '/guide/how-to' },
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/sayanthns/warehouse_3pl' }
    ],
    footer: {
      message: 'Built on Frappe/ERPNext',
      copyright: '© 2026 Warehouse 3PL'
    },
    search: {
      provider: 'local'
    }
  }
}))
