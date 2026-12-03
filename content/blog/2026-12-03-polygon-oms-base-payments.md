---
layout: blog
title: "Polygon OMS adds Base for bank-funded stablecoin payments"
url: /polygon-oms-base-payments.html
h1title: "Polygon OMS adds Base for bank-funded stablecoin payments"
pagetitle: "Polygon OMS adds Base for bank-funded stablecoin payments"
metadescription: "Polygon adds Base to Open Money Stack, connecting bank funding, wallets and USDC payouts with network-specific routing and settlement times."
category: blog
featured-image: /images/blog/polygon-oms-base-payments-ogp.png
intro: "Polygon Open Money Stack now supports Base, letting businesses connect bank funding, wallets and stablecoin payouts through the same integration."
author: sawinyh
tags: ["Stablecoins", "Payments", "News"]
date: 2026-12-03T14:29:53+00:00
---

On December 3, 2026, Polygon added Base to its Open Money Stack, giving businesses a way to collect payments, hold funds and pay merchants on the network. The [operator’s announcement](https://polygon.technology/blog/polygon-oms-supports-base) brings fiat onramps and offramps, wallets, routing and settlement into the same integration.

The change extends an existing payments product to recipients who already use Base. Polygon previously added [Solana accounts and fiat payment flows](/polygon-oms-solana-payment-accounts.html). A marketplace using the Base connection can fund a payout from a dollar account and deliver $USDC to a seller on the network, while keeping its existing bank-payment infrastructure.

Polygon uses that marketplace flow as an example. It names no customer using it. The release describes the components available now but gives no Base-specific payment volume or new contract address.

## Bank funding and Base payouts

Polygon’s release divides the payment flow into funding, holding funds, routing and payout. Fiat onramps connect bank dollars to stablecoins on Base, and wallet infrastructure manages those balances within the business’s payment product. When a recipient uses another supported network, OMS handles the route between the networks.

The payout can end in $USDC on Base or pass through a fiat offramp to bank money. Polygon says businesses can adopt only the components they need alongside their existing infrastructure. A company starting on Base can add another supported network and keep the same provider for its wallets and settlement.

The operator points to existing routes into Base as its reason for adding support. Coinbase customers can move $USDC onto the network. Eligible Shopify Payments merchants can accept it through the checkout protocol Shopify built with Coinbase. Polygon’s product gives payment providers a route to those balances. The release cites these checkout examples as context for Base usage, not as newly announced OMS customers.

Polygon’s [product documentation](https://docs.polygon.technology/oms/overview) lists Send, Receive, Convert, Hold, Ramp and Identify as the primitives currently exposed through the OMS API. Underneath them are resources for customers, wallets, quotes, transactions, cash-ins, deposit addresses and virtual accounts. These are the public product components behind the announcement’s claim that businesses can use a single integration.

The [operator’s API explainer](https://polygon.technology/blog/one-api-for-any-payment-polygon-oms) describes how reusable accounts connect those steps. A virtual account gives a customer a bank account number. Incoming fiat can convert to a stablecoin when it arrives or stay as a dollar balance, allowing a business to hold the dollars until it chooses to convert them.

A deposit address performs the corresponding role for crypto payments. The business can reuse it and configure it to trigger a payout to a registered bank account when funds arrive. An integrator can use that persistent destination for recurring transfers without issuing a fresh address for every payment.

## Settlement times and wallet control

The product’s published settlement estimates separate the bank leg from the blockchain leg. Polygon lists about five minutes for Ethereum or Base, compared with about one minute for Polygon. These are estimates for the OMS rails, not measurements of the new connection or claims about the networks’ block times.

On the fiat side, the same explainer gives RTP about one minute, ACH the next business morning and same-day ACH the same business day. It lists domestic wire at about an hour. SWIFT transfers to an IBAN account or Canadian bank take the same or next business day, according to the explainer. The published timing for a payout depends on which of these routes it takes.

Each payment uses a quote that locks a rate, includes a full fee breakdown and expires if unused. The transaction records the quoted movement. Webhook events track its progress from processing through completion. The model also distinguishes a customer from a counterparty: a counterparty can be a third-party recipient who has not onboarded as a customer.

Custody depends on the wallet model the business selects. Polygon describes noncustodial wallets in which users hold their keys. With its custodial wallets, a licensed custody partner holds the keys while the business controls the product experience. The Base announcement leaves that choice to the integration rather than prescribing one model for every business.

For noncustodial wallets, the product explainer describes smart contract wallets with sponsored gas, batched transactions and Smart Sessions. A user authorizes a permitted scope once. The application can then act within that scope without asking for approval at every step. The wallet configuration sets those permissions; the announcement supplies no new Base deployment address to inspect.

## Network coverage is not uniform

OMS’s general product explainer lists routing across Ethereum, Polygon, Base and Solana, but says asset and feature availability varies by network. It directs teams to check a live network catalog for routability before building. Polygon remains the recommended default. The stack selects the chain, bridge and liquidity source for a route.

A payment that settles on Base generates no fee in $POL, according to Polygon Labs CEO Marc Boiron’s [interview with CoinDesk](https://www.coindesk.com/business/2026/12/03/polygon-brings-payments-to-rival-base-even-though-its-pol-token-gets-no-fees). Boiron said the payment “doesn’t pay Polygon validators.” Base payment activity through OMS therefore brings no such fee revenue to Polygon’s validators or its blockchain token.

“I don’t think one chain is going to win all of the payments, and we didn’t build the business on that assumption,” Boiron told the outlet. He said the business wanted to reach recipients on the network they already use.

Compliance checks remain part of the payment flow. The API explainer says KYC and KYB checks route to the appropriate regional vendor, while sanctions and AML screening run on every flow. Polygon Labs operates the technology. Licensed partners handle verification, custody, virtual-account issuance and money transmission.

The release says features and examples may not be available in every jurisdiction. It leaves supported corridors and Base-specific customer deployments unspecified, so an integrator still needs to confirm those details before committing a production payment flow.
