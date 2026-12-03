---
layout: blog
title: "Goldfish raises $1 million from Vandergrid in token and equity deal"
url: /goldfish-vandergrid-million-investment.html
h1title: "Goldfish raises $1 million from Vandergrid in token and equity deal"
pagetitle: "Goldfish raises $1 million from Vandergrid"
metadescription: "Vandergrid backs Goldfish with a $1 million token and equity investment; product documents show unmined-gold backing and conflicting redemption minimums."
category: blog
featured-image: /images/blog/goldfish-vandergrid-million-investment-ogp.png
intro: "Goldfish disclosed a $1 million investment from Vandergrid combining treasury tokens and minority equity in the manager of its Ethereum gold product."
author: sawinyh
tags: ["News"]
date: 2026-12-03T17:34:27+00:00
---

Goldfish announced a $1 million investment from Vandergrid Ventures on December 1, 2026, combining a private purchase of 250,000 GGBR from its treasury with a minority equity stake in GGBR Inc. The [announcement](https://www.globenewswire.com/news-release/2026/12/01/3412709/0/en/vandergrid-takes-1-million-position-in-goldfish-acquiring-250-000-ggbr-and-an-equity-stake.html) describes the amount as an aggregate investment in the tokenized-gold business, whose existing product runs on Ethereum.

The release gives neither the allocation between tokens and equity nor the size of the minority shareholding. The disclosed amount covers both parts of the deal; it cannot be treated as the price paid for the tokens alone. Goldfish [confirmed the same structure](https://x.com/goldfishggbr/status/2128142217021882771), naming the treasury as the source of the tokens and GGBR Inc. as the company behind the platform.

Vandergrid Ventures is Vandergrid's investment arm. According to the release, the companies had worked together for several months before the investment. The deal brings capital and strategic support for Goldfish's plans to add blockchains, integrate wallets and neobanks, and introduce a branded card. The release gives no launch dates for those products.

## Equity in the manager, tokens backed by a trust

Goldfish describes each $GGBR as representing 1/1,000 of a troy ounce of gold. Its [product FAQ](https://goldfishgold.com/faq) identifies the companies involved: GGBR Inc., based in Wyoming, manages Goldfish; GGBR Ltd., in the British Virgin Islands, issues the token; and GGBR Holdings Inc. supplies the Happy 2 claims to the GGBR Trust. Vandergrid's equity stake is in the manager named in the release. The tokens fall under the product's separate trust arrangement.

The underlying gold remains underground at the Happy 2 claims in Pinal County, Arizona. Goldfish reports 1,000,000 troy ounces of in-situ gold held by the trust for token holders. This is a company-reported quantity, not a bullion inventory independently verified for this article. Token buyers hold an interest under the stated reserve and trust model, without taking possession of a particular bar.

Goldfish describes every holder as a trust beneficiary to whom the trustee owes fiduciary duties. Its FAQ says the governing documents determine legal rights, jurisdiction, enforcement and limitations. The [transparency page](https://goldfishgold.com/transparency) lists the trust instrument, title records and Qualified Person's geological report as available on request. Assessing the legal and geological claims requires those documents; the token's transaction history does not establish them.

For physical delivery, Goldfish says regulated dealers supply bullion when holders redeem tokens. They do so without extracting gold from Happy 2, and the surrendered tokens are burned. Physical redemption depends on this external dealer arrangement alongside the holder's rights under the trust that holds the underground reserve.

## The purchase and redemption terms

The existing purchase service accepts cards, bank transfers and crypto. Users can sign in by email or connect a wallet, while large or institutional buyers can seek execution through the OTC desk. The FAQ requires identity verification for all crypto-to-crypto purchases and purchases in dollars or euros above $500. Bank flags and random security checks can also trigger verification before settlement.

Goldfish says it uses gold-price references, managed liquidity and arbitrage to support price alignment. It explicitly declines to guarantee execution prices, market depth or an immediate sale of a particular amount. The gold reference and the price available to a seller are separate inputs to an exit decision.

The public pages disagree on the minimum for physical redemption. The FAQ specifies 10,000 GGBR, equivalent to 10 troy ounces, while the transparency page says physical gold is available from 8,287 GGBR. The signed-out [redemption application](https://app.goldfishgold.com/redemption) displays a minimum of 1000 GGBR. That screen labels itself preview mode and requires sign-in to redeem. Its displayed minimum is not a verified executable quote.

The FAQ and application both display a 3% redemption fee. The application also lists identity verification, potential shipping and insurance charges, and a processing estimate of five to seven business days. The conflicting minimums leave the amount needed for an actual order unresolved. Before relying on any of those thresholds, a holder would need a confirmed quote covering eligibility, the product and delivery.

## Audited code with centralized controls

The [CertiK report linked by Goldfish](https://goldfishgold.com/26.04.07_CertiK-REP-Goldfish-Gold__final-20260407T011854Z.pdf) describes an upgradeable token with pausing, address freezing, blacklisting and administrator force transfers. An authorized minter contract handles issuance. The report documents these controls in the audited code; this article has not independently checked the live contract's roles or configuration.

The report also describes redemption as a custody-like process. User deposits stay locked in the contract while requests move through approval and processing to completion or rejection. The workflow can deduct a fee to a designated wallet and burns tokens through the factory after delivery is confirmed. A KYC registry checks eligibility before the contract accepts redemption deposits. Holders seeking physical delivery must pass through this administered workflow beyond transferring tokens between wallets.

The [Cyfrin report hosted by Goldfish](https://goldfishgold.com/Goldfish-Cyfrin.pdf) states that administrators can seize users' assets and that the protocol is highly centralized by design. It excludes centralization issues from the audit's scope. The report's disclaimer limits the review to the security of the Solidity implementation and says an audit does not endorse the underlying business or product.

Cyfrin reported one medium-severity issue and five low-severity issues, alongside informational findings and gas optimizations. It said the team successfully mitigated the findings reviewed in that engagement. The report separately warns about administrator powers, which remain part of its description of the product.

CertiK also flagged a privacy problem in the redemption interface: the contract accepts an arbitrary deliveryDetails field and persists it on-chain. The report says keeping sensitive information out of that field is an operational assumption, with no code-level mitigation. It recommends removing the field, replacing it with an opaque reference or hash, or otherwise preventing it from containing personal data. Physical delivery requires an address, but the report warns against putting that information in a public transaction or contract record.
