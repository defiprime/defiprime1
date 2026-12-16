---
layout: blog
title: "Coinflow raises $42 million to expand global payment rails"
url: /coinflow-42m-strategic-round.html
h1title: "Coinflow raises $42 million to expand global payment rails"
pagetitle: "Coinflow raises $42 million for global payments expansion"
metadescription: "HSG leads Coinflow's $42 million round as the payments company expands local rails and payouts, with live stablecoin cash-outs and merchant cards."
category: blog
featured-image: /images/blog/coinflow-42m-strategic-round-ogp.png
intro: "Coinflow raised $42 million in an HSG-led strategic round to expand the payment networks and payout destinations available through its existing merchant integration."
author: sawinyh
tags: ["News"]
date: 2026-12-16T17:30:38+00:00
---

On December 16, 2026, Coinflow announced a [$42 million strategic round led by HSG](https://coinflow.cash/blog/42m-strategic-round), with participation from Cohen Private Ventures, Lightspeed Faction and existing investors. The financing brings total capital raised above $70 million and funds expansion across the United States, Europe, Asia and other markets.

The company says merchants will get more local payment methods and payout destinations through their existing integration. Coinflow already accepts payments and sends payouts. Its live services include a route from Samsung Wallet stablecoin balances to bank accounts and debit cards, one of the operating payment flows the new financing will support.

## What the round is financing

Coinflow reports pay-ins in more than 160 countries and payouts in more than 40 through a single API and ledger. It advertises settlement five seconds after a transaction, around the clock, and an approvals lift of three to seven percent compared with traditional processors. These are Coinflow's performance claims. The funding announcement attributes the approval improvement to how the company routes transactions for approval, cost and speed.

Coinflow says annualized payment and payout volume passed a $12 billion run-rate in October. Monthly volume grew eighteenfold year over year, monthly revenue grew sevenfold, and the number of merchants processing through the company tripled. It also reports crossing a nine-figure annualized revenue run-rate earlier in 2026. The annualized figures express the pace of payment activity and revenue; they are not totals for a completed year.

The [company's Business Wire release](https://www.businesswire.com/news/home/20261216506929/en/Coinflow-Raises-%2442M-Strategic-Round-as-It-Expands-Global-Payments-Infrastructure) places the financing just over a year after its initial Series A. Coinflow says its valuation grew approximately fivefold during that period but gives no absolute valuation. The HSG-led round will extend the company's existing United States and European footprint, with Asia also named among the regions for expansion.

## Settlement inside the platform, payouts outside it

Coinflow describes three parts to its infrastructure. A unified ledger reconciles transactions across cards, ACH, Venmo, Apple Pay and RTP in real time. Its liquidity engine releases funds at capture instead of waiting for network batches. Incoming and outgoing flows net against each other as volume grows. A real-time fraud and compliance layer decides whether to approve each transaction.

That approval decision determines chargeback coverage. The announcement says Coinflow covers fraud and chargebacks on approved card-not-present transactions. A merchant's integration alone does not establish coverage: the protection applies to the transactions Coinflow approves.

The [public documentation](https://docs.coinflow.cash) names a Coinflow-managed account associated with the merchant account as the default destination for settled funds. Merchants can see those funds in the dashboard and use them directly for payouts. They can also request a daily push to their company bank account. Funds accumulate during the day and sweep out at the end of it, putting arrival at an external bank on a different schedule from settlement inside Coinflow.

The documentation lists software businesses, marketplaces, gaming platforms and consumer apps as existing users. Merchants can offer stablecoin and cryptocurrency pay-ins as optional payment rails, with availability varying by region. A hosted checkout uses a signed URL embedded in the merchant's page. Its card fields, validation and submission run inside a PCI-compliant iframe, so developers can integrate checkout without building the payment interface themselves.

Developers can also embed Coinflow's pre-built SDK components in web and mobile applications. The documentation supplies sandbox credentials and test payment methods to check an integration before launch. Webhooks send real-time notifications of payment events, status changes and settlement updates. Developers can cryptographically sign checkout session parameters on the server to prevent end users from tampering with them.

Coinflow says a forward-deployed engineer co-builds each integration and stays involved after launch. The company advertises deployment in weeks rather than quarters. The funding announcement also names existing payment flows for software agents: Coinflow powers MPP Credits with Tempo, which lets developers fund agents using a card. It handles pay-ins for Versine, an agentic money-transfer application. Both services already use the network.

## A live stablecoin exit through Samsung Wallet

Coinflow's [Samsung Wallet payout announcement](https://coinflow.cash/blog/coinflow-bastion-samsung-wallet-partnership) describes how users can cash out stablecoin balances held in the wallet. Bastion is the licensed stablecoin custodian and an infrastructure partner. Coinflow converts the funds to United States dollars and delivers them to bank accounts or debit cards through its network of licensed partners, including Bastion.

Users verify their identity inside Samsung Wallet, link a bank account or debit card, enter the amount they want to receive and confirm the payout. Coinflow says eligible United States Samsung Wallet users can use the service. The payout starts with a stablecoin balance in the wallet and ends in an ordinary bank account or on a debit card.

The available payout methods are push-to-card, RTP and ACH. Arrival depends on the method the user selects and the receiving institution. ACH follows standard banking windows. Coinflow's advertised seconds-level settlement applies alongside these separate payout schedules: the Samsung Wallet announcement makes final delivery to the user subject to the method and institution involved.

## Merchant balances can fund spending too

Merchants can also spend settled revenue through [Coinflow Spend, which launched on November 17](https://coinflow.cash/blog/coinflow-spend). Rain issues its virtual business cards under a Visa license. Eligible merchants request access through their account team and can use the cards wherever Visa is accepted.

Finance teams issue employee cards with individual spending limits and top them up from the Coinflow balance. They can make those top-ups manually or automatically. The documented uses include advertising, software, cloud services and suppliers. Teams can export card transactions for accounting alongside revenue, keeping the source of the funds and the spending records in the same operating system.

The launch offer pays 2% cash back on qualifying purchases through March 31, 2027. There is no cap, and the cash back goes directly into the merchant's Coinflow balance. These terms were already in place before the funding announcement. Spend and the Samsung Wallet payout service both use the incoming and outgoing payment flows that Coinflow says its liquidity engine serves.

The funding announcement names regions for expansion but gives no country-by-country launch schedule or list of the next local payment methods to go live.
