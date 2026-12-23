# Warehouse 3PL Docs - Agent Context

## What This Is

Documentation site for the **Warehouse 3PL** Frappe/ERPNext app. Built with VitePress and deployed on Vercel.

**Live URL:** https://docs-site-brown-six.vercel.app
**App Repo:** https://github.com/sayanthns/warehouse_3pl

## Tech Stack

- **Static Site Generator:** VitePress v1.6.4
- **Diagrams:** Mermaid (via vitepress-plugin-mermaid)
- **Hosting:** Vercel (auto-deploys on push to `master`)
- **Package Manager:** npm

## Quick Start

```bash
cd /Users/sayanthns/Documents/Warehouse\ 3PL/docs-site
export PATH="/opt/homebrew/bin:$PATH"
npm install
npm run docs:dev     # Dev server at localhost:5173
npm run docs:build   # Production build
npm run docs:preview # Preview built site
```

## Structure

```
docs/
├── index.md                    # Landing page
├── .vitepress/config.mjs       # VitePress config (nav, sidebar, theme)
├── public/screenshots/         # App screenshots (user_*.jpg = current look, demo site)
├── public/downloads/           # Sample import files, flowchart PDF, demo APK
├── public/videos/              # How-to videos (source: Tools/Video Generator/projects/wms-mobile-app)
├── guide/                      # Developer / Architecture docs (8 pages)
│   ├── overview.md             # System architecture, doctype list
│   ├── end-to-end-flow.md      # Full workflow with Mermaid diagrams
│   ├── inbound-workflow.md     # ASN → Receiving → Putaway
│   ├── outbound-workflow.md    # Order → Wave → Pick → Pack → Ship
│   ├── master-data.md          # Setup: clients, items, warehouses
│   ├── billing.md              # Rate cards, billing transactions
│   ├── policy-engine.md        # FIFO/FEFO allocation rules
│   └── how-to.md               # Practical implementation guides
└── user/                       # User operation guides (18 pages)
    ├── index.md                # Quick nav table + workflow overview
    ├── client-setup.md         # Creating 3PL client accounts
    ├── items.md                # Adding items and SKU mapping
    ├── warehouse.md            # Warehouse and bin setup
    ├── inventory-policy.md     # Allocation rule configuration
    ├── rate-card.md            # Per-client pricing
    ├── warehouse-job.md        # Central job record usage
    ├── asn.md                  # Advance Shipment Notice
    ├── receiving.md            # Goods receipt
    ├── putaway.md              # Bin assignment
    ├── client-order.md         # Customer orders
    ├── wave.md                 # Batch wave planning
    ├── pick-pack.md            # Picking and packing
    ├── billing.md              # Billing transactions
    ├── reports.md              # Stock reports
    ├── excel-import-export.md  # Export at each stage, ASN and bin import
    ├── mobile-app.md           # Phone app: video, APK download, five steps
    └── barcode-rfid.md         # Barcode and RFID scope
```

## Content Guidelines

- **User guides** are written for warehouse operators — simple language, step-by-step, with screenshots
- **Developer guides** explain architecture, use Mermaid diagrams, and reference code paths
- Screenshots are in `docs/public/screenshots/` and referenced as `/screenshots/filename.jpg` in markdown
- Workflow diagrams use `<FlowMap name="..." />` (content in `theme/maps.js`), followed by the matching step list
- Step lists use `<Flow name="..." />` and status paths `<StatusTrack name="..." />`; wording lives in `docs/.vitepress/theme/flows.js`
- Use ```mermaid only for technical maps, without `style` lines or emoji (colours come from `theme/flows.css`)
- The sidebar structure is defined in `config.mjs` under `sidebar`

## How to Add a New Page

1. Create `docs/user/new-page.md` or `docs/guide/new-page.md`
2. Add frontmatter: `# Page Title` at the top
3. Add to the sidebar in `docs/.vitepress/config.mjs`
4. Add screenshots to `docs/public/screenshots/` if needed
5. Commit and push — Vercel auto-deploys

## Deploying

Pushes to `master` auto-deploy via Vercel. Manual deploy:

```bash
vercel --prod
```

## Related

- **App repo:** https://github.com/sayanthns/warehouse_3pl (Frappe app code)
- **Frappe docs:** https://frappeframework.com/docs
- **ERPNext docs:** https://docs.erpnext.com
- **VitePress docs:** https://vitepress.dev
