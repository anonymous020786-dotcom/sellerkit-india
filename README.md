# SellerKit India

[Open SellerKit India](https://anonymous020786-dotcom.github.io/sellerkit-india/) · [Seller guides](https://anonymous020786-dotcom.github.io/sellerkit-india/blog.html) · [XML sitemap](https://anonymous020786-dotcom.github.io/sellerkit-india/sitemap.xml)

Browser-based ecommerce tools for Indian sellers. Compare a product across Amazon India, Flipkart and Meesho, turn variants into labels, then track orders and daily profit.

**47 tools** · **69 pages** · **6 seller guides** · **React 19 + Vite**

![SellerKit India homepage with tool search and marketplace calculators](preview/desktop.png)

## Run locally

Use Node.js 22.12+ or 24 LTS. From the repository root run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. This command builds and previews the static site. Restart after source edits. Keep the same browser profile, hostname and port for local store records.

## Project structure

- React page components in `src/pages/` and `src/interactive/` render to HTML at build time. The latter also hydrate for search and contact actions.
- The tool workspace loads its calculator, generator, document or store module on demand. Shared modules and calculation tables are in src/tools. MAC address data loads only for the two vendor tools.
- src/metadata.json contains the page heads, canonical URLs, schema and route IDs. src/chrome.jsx provides site navigation and the footer. The static folder holds styles, the sitemap, favicon and robots.txt.

## Explore the toolkit

| Workflow | Start here | What you can do |
| --- | --- | --- |
| Marketplace costs | [Comparison](https://anonymous020786-dotcom.github.io/sellerkit-india/compare-marketplaces.html) | Compare fee estimates, shipping zones and fulfilment assumptions |
| Product pricing | [Calculators](https://anonymous020786-dotcom.github.io/sellerkit-india/calculators.html) | Estimate GST, discounts, freight, profit and target prices |
| Returns | [RTO calculator](https://anonymous020786-dotcom.github.io/sellerkit-india/returns-rto.html) | Model failed deliveries and customer returns separately |
| Catalogue review | [Bulk SKU checker](https://anonymous020786-dotcom.github.io/sellerkit-india/bulk-sku-profit.html) | Check up to 1,000 CSV rows for loss-making variants |
| Packing and dispatch | [Documents](https://anonymous020786-dotcom.github.io/sellerkit-india/documents.html) | Create A4 invoices, barcode sheets, SKU lists and 4 × 6 inch shipping labels |
| Store operations | [Inventory](https://anonymous020786-dotcom.github.io/sellerkit-india/inventory.html) | Track order status, low stock and daily performance with Excel and PDF exports |
| Sample data | [Generators](https://anonymous020786-dotcom.github.io/sellerkit-india/generators.html) | Generate identifiers, addresses, dates and developer test data |
| Seller education | [Blog](https://anonymous020786-dotcom.github.io/sellerkit-india/blog.html) | Follow worked examples with links to the relevant tools |

## Validate and package

The checker uses the Python standard library. With Node.js available it also checks the syntax of every JavaScript file. The optional package command creates a ZIP with the homepage at its root.

```sh
npm test
npm run build
python scripts/check.py
python scripts/check.py --package
python scripts/browser.py  # optional, uses Chrome with a temporary profile
```

## Deploy

Build first. Publish only the contents of dist/ at the root of the gh-pages branch. The build is suitable for static hosting with no application server. Keep the assets folder and .nojekyll file. The site uses relative page links. Its canonical URLs, structured data, robots.txt and sitemap target [the GitHub Pages project URL](https://anonymous020786-dotcom.github.io/sellerkit-india/). For a different domain, update that metadata and the contact address before publishing.

The [contact form](https://anonymous020786-dotcom.github.io/sellerkit-india/contact-us.html) sends messages to **contact@zestcommerce.in** via FormSubmit over HTTPS. The recipient must activate the form once. The site contains no mailbox password or API key. When changing domains or recipients, verify the destination and contact-page security policy, then test delivery from the deployed page. The copy option works independently of delivery.

## Data and assumptions

- Inventory and saved calculations use browser storage. Export an Excel backup before clearing site data, changing device or moving to another origin. No account synchronisation is provided.
- Marketplace rates are snapshots. Check your live seller agreement, category and fulfilment terms. The calculators are estimates, and the invoice maker does not issue government e-invoice registration numbers.
- Generated product identifiers are for testing. Use assigned codes for real listings. The optional public IP lookup contacts ipify when requested.

See [third-party notices](THIRD_PARTY_NOTICES.md) for library versions, licences and data attribution.

![Seller guides with worked examples](preview/blog.png)
