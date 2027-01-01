# v202 · Marketing and billing review

**Draft only. Do not merge.** Main deploys automatically. This overlay builds from v201 at d031263531a84e10a7a0d5fb3d419ae8fadc1545. Use bash build.sh, then python3 website-updates/v202/verify.py. The build copies only the files in the manifest. The separate presentation revision is v42, fc673db9. Neither project changes the demo service, dealership application, payment configuration, domain or routes.

## Evidence and limits

| Topic | Evidence used | Public boundary |
| --- | --- | --- |
| Inventory and listing eligibility | Prior /inventory.html, /marketing.html and presentation v41 inventory and marketing examples | Staff confirm eligible stock, photos and authorized price. Publication and verification remain staff actions. |
| Auto Sync | Prior /marketing.html Marketplace walkthrough and /pricing.html desktop Chrome requirements | Supported signed-in setups with the listings tab open. Approved price changes on linked ads only. Check exceptions. No autonomous posting, deletion, retry or universal account coverage claimed. Confirm the extension in the target environment before enabling. |
| Sold | Existing Marketplace example, confirmed sale | Human checks status and removes or marks the saved ad sold. A missing record is insufficient. |
| Incoming | Authorized presentation v41 sample stock DF1004 in presentation-assets/samples.js and GX image gx550-front-df30.webp, Waitlist and buyer examples | Sofia’s requested trim and colour, the rep and callback time are a fictional sales exercise. Staff compare the authorized record. No confirmed allocation, reservation, arrival date or proof of delivery. |
| Follow-up and management | Presentation v41 customer, appointment, inbox and team views. Current /follow-up.html and /teams-dealerships.html | Show owner, due action and review. Connection example limited to 180 as demonstrated. No universal DMS claim. |
| AI and ads | Prior /ai.html language controls, /follow-up.html, presentation message examples, existing pricing exclusions | Review drafts in the demonstrated languages. Simple acknowledgements depend on configuration. No autonomous negotiation, delivery guarantee, response time or ad-performance claims. |
| ROI | Replaces legacy listing-time estimates on /pricing.html. No preset results or telemetry in the calculator. | Staff time is capacity. Only actual avoided spend counts as cash. Separate assumed conversion from observed gross differences. Before/after is not causation. |
| Customer outcomes | Three unfilled slots outside files/ | Require signed approval, baseline, observation window, methodology, evidence, results, limitations, channel rights and approval expiry review. Keep private evidence outside this repository. No automatic publication. |

Hold any source-only automation, connections or languages outside these examples until demonstrated and approved. No live dealer data was used or external listing modified. The authenticated demo was not used to verify infrastructure. Coordinate presentation approval with the website release.

## Release checks

- Confirm seller contact address, phone, monitored cancellation and privacy mailbox and privacy officer. Confirm contracting name and trading style on orders, invoices and notices. Set effective dates only after review. Replace both draft labels and regenerate hashes when ready.
- Confirm setup fee or waiver, cutoffs, order and acceptance evidence, advance invoicing timing, renewal notices, refunds and consent before launch. The proposed seven-day invoicing target and blanket setup waiver are withheld. Confirm how to treat pending offers. Preserve accepted subscriptions.
- Verify provider, secure payment page, who can see which fields, retention, processing locations, refund logs, recurring mandate and revocation. No processor has been selected here. Run actual payment tests in a sandbox including cancellation and declined payments. No change to billing code.
- Check GST/HST registration, time of supply including advances, invoice fields and credit notes. Check BC PST on software, location and mixed services. Review Manitoba RST on cloud software before taking a Manitoba order. Confirm any applicable consumer, renewal, privacy and distance-sales obligations and non-waivable rights with advisers.
- Review the BC Business Practices and Consumer Protection Act, BC PIPA and Provincial Sales Tax Act, Manitoba Internet Agreements Regulation 176/2000 and Manitoba Finance Bulletin 033. Verify applicability to individual business or consumer orders. This checklist is not legal or tax sign-off.

## Test scope

Verify the ten changed pages at 320, 390, 768, 844 landscape, 1024, 1280 and 1440 px widths. Check local links, navigation, manual and automated listing instructions, ROI currency and blank state, adverse and zero-cost scenarios, reset, comparable periods, and legal cross-links. The six calendar examples are independent tests of the proposed terms. They never initiate a charge.
