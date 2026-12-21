# SellerKit India

[Open SellerKit India](https://anonymous020786-dotcom.github.io/sellerkit-india/) · [Seller guides](https://anonymous020786-dotcom.github.io/sellerkit-india/blog.html) · [XML sitemap](https://anonymous020786-dotcom.github.io/sellerkit-india/sitemap.xml)

Browser-based ecommerce tools for Indian sellers. Compare a product across Amazon India, Flipkart and Meesho, turn variants into labels, then track orders and daily profit.

**47 tools** · **69 pages** · **6 seller guides** · **No build step**

![SellerKit India homepage with tool search and marketplace calculators](preview/desktop.png)

## Run locally

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory public
```

Open [localhost:8080](http://localhost:8080/). Use the same browser profile, hostname and port to keep access to local store records.

## Explore the toolkit

| Workflow | Start here | What you can do |
| --- | --- | --- |
| Marketplace costs | [Comparison](public/compare-marketplaces.html) | Compare fee estimates, shipping zones and fulfilment assumptions |
| Product pricing | [Calculators](public/calculators.html) | Estimate GST, discounts, freight, profit and target prices |
| Returns | [RTO calculator](public/returns-rto.html) | Model failed deliveries and customer returns separately |
| Catalogue review | [Bulk SKU checker](public/bulk-sku-profit.html) | Check up to 1,000 CSV rows for loss-making variants |
| Packing and dispatch | [Documents](public/documents.html) | Create A4 invoices, barcode sheets, SKU lists and 4 × 6 inch shipping labels |
| Store operations | [Inventory](public/inventory.html) | Track order status, low stock and daily performance with Excel and PDF exports |
| Sample data | [Generators](public/generators.html) | Generate identifiers, addresses, dates and developer test data |
| Seller education | [Blog](public/blog.html) | Follow worked examples with links to the relevant tools |

## Validate and package

The checker uses the Python standard library. With Node.js available it also checks the syntax of every JavaScript file. The optional package command creates a ZIP with the homepage at its root.

```sh
python scripts/check.py
python scripts/check.py --package
```

## Deploy

GitHub Pages serves the root of the `gh-pages` branch. After validating and committing changes on `main`, run `git subtree push --prefix=public origin gh-pages` to publish a new version.

For other hosting, publish the contents of [public/](public/) to the web root of a static host. No application server, database or package install is required. The site uses relative page links. Its canonical URLs, structured data, robots.txt and sitemap target [the GitHub Pages project URL](https://anonymous020786-dotcom.github.io/sellerkit-india/). For a different domain, update that metadata and the contact address before publishing.

The [contact form](public/contact-us.html) sends messages to **contact@zestcommerce.in** via FormSubmit over HTTPS. The recipient must activate the form once. The site contains no mailbox password or API key. When changing domains or recipients, verify the destination and contact-page security policy, then test delivery from the deployed page. The copy option works independently of delivery.

## Data and assumptions

- Inventory and saved calculations use browser storage. Export an Excel backup before clearing site data, changing device or moving to another origin. No account synchronisation is provided.
- Marketplace rates are snapshots. Check your live seller agreement, category and fulfilment terms. The calculators are estimates, and the invoice maker does not issue government e-invoice registration numbers.
- Generated product identifiers are for testing. Use assigned codes for real listings. The optional public IP lookup contacts ipify when requested.
- The HTML, CSS and JavaScript under `public/` are the deployable source. Calculation tables and application logic live in `tools.js`. The offline MAC prefix data lives in `registry.js`. The directory and blog use `search.js` and `editorial.js`.

See [third-party notices](THIRD_PARTY_NOTICES.md) for library versions, licences and data attribution.

![Seller guides with worked examples](preview/blog.png)
