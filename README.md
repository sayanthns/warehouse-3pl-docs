# Warehouse 3PL Documentation

Documentation site for the [Warehouse 3PL](https://github.com/sayanthns/warehouse_3pl) — a 3PL Warehouse Management System built on Frappe/ERPNext v15.

**Live site:** https://docs-site-brown-six.vercel.app

## Development

```bash
npm install
npm run docs:dev      # Start dev server
npm run docs:build    # Build for production
npm run docs:preview  # Preview production build
```

## Contents

| Section | Pages | Audience |
|---------|-------|----------|
| [User Guide](/docs/user/) | 17 pages | Warehouse operators |
| [Developer Guide](/docs/guide/) | 8 pages | Developers / admins |

### User Guide Topics
- **Setup:** Client accounts, items, warehouses, policies, rate cards
- **Inbound:** ASN, receiving, putaway
- **Outbound:** Client orders, wave planning, pick & pack
- **Billing:** Transactions, reports, stock balance
- **Tools:** Excel import and export, barcode and RFID scope

### Developer Guide Topics
- System architecture and ERPNext integration
- End-to-end workflow with Mermaid diagrams
- Inbound and outbound workflow details
- Master data setup
- Billing engine and policy engine

## Built With

- [VitePress](https://vitepress.dev) v1.6.4
- [Mermaid](https://mermaid.js.org/) diagrams via vitepress-plugin-mermaid
- Deployed on [Vercel](https://vercel.com)

## License

MIT
