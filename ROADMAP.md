# Moses' Hub — Development Roadmap

Last reviewed: 26 December 2026  
Live site: https://mosesxd.github.io/  
Official repository: https://github.com/MosesXD/mosesxd.github.io

This is the detailed development checklist. The public-facing summary is at https://mosesxd.github.io/roadmap.html. Repository implementation and real-device verification are tracked separately.

## Completed in the repository
- [x] Multi-page site, shared navigation, themes, motion effects, and custom 404 page.
- [x] Partners page, labelled ad system, Services page, and Support options.
- [x] Privacy and Terms pages published; common page footers now link to them.
- [x] Sitemap includes the Anime, Privacy and Terms pages.
- [x] Search/share metadata, sitemap, robots.txt, and license.
- [x] Projects showcase with clearer statuses and separate official/concept links.
- [x] About gaming library, including the “Need to play again” shelf.
- [x] Services “How it works” redesign and WiPay QR support option.
- [x] GitHub profile README and repository README refreshed.
- [x] Moses' Hub case study published in HTML and Markdown formats.
- [x] Public roadmap linked from navigation, footer, and Updates.
- [x] Updates page and Changelog synchronized through v2.8.0.
- [x] Compared main, dev, and Features; older branches had no unique commits ahead of main at the time of review.

## Needs testing or verification
- [ ] Complete accessibility verification: test menu state, focus visibility, larger text, and the theme panel on small screens. Shared navigation now supports Escape and outside-click closing; keyboard skip navigation and focus styling have been added.
- [ ] Test every page and internal link on a real phone and desktop.
- [ ] Test keyboard navigation and visible focus states.
- [ ] Test landscape layout, larger text settings, theme panel, and mobile menu on a real device.
- [ ] Verify Discord, Instagram, PayPal, and WiPay flows, including QR scanning from a second device.
- [ ] Prepare and review a separate client agreement covering scope, price/currency, delivery, revisions, deposits, final payment, cancellation/refunds, ownership/licensing, hosting/domain access, and post-launch support.
- [ ] Confirm the actual payment method(s), invoice/receipt process, and payment-provider fees before accepting a deposit.
- [ ] Test the client enquiry path from the live Services page and prepare a simple project-brief checklist.
- [ ] Confirm Trinidad and Tobago business-registration, tax and record-keeping requirements before trading; obtain local professional advice where needed.
- [ ] Review the Privacy Policy against the actual client-information and payment workflow before collecting client details.
- [x] Confirm the Last.fm feature's current availability requirement with the owner: it depends on the Vercel Pro plan. The feature is expected to be unavailable when that plan is not active; preserve the existing API setup and credentials. Do not treat this plan-dependent behaviour as a code defect or change the integration without new evidence.
- [ ] Recheck official and concept repository links as the projects evolve.

## Planned or optional
- [ ] Capture real screenshots when ready; they are not required for this portfolio update.
- [ ] Decide whether a demo video is worthwhile; no video is required.
- [ ] Revisit the Swarm Studio cursor effect after that experiment is stable and ready to publish.
- [ ] Decide whether the dashboard should remain a preview or become a real data-backed feature.

## Branch policy and release notes
- main is the official source of truth for the GitHub Pages site.
- Do not merge older branches simply because they exist; compare their changes first.
- Release notes are added only after changes are merged and published.
- The current documented release is **v2.8.0**.
