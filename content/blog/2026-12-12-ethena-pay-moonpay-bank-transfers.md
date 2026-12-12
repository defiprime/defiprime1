---
layout: blog
title: "Ethena Pay adds MoonPay bank transfers for $USDe"
url: /ethena-pay-moonpay-bank-transfers.html
h1title: "Ethena Pay adds MoonPay bank transfers for $USDe"
pagetitle: "Ethena Pay adds MoonPay bank transfers for $USDe"
metadescription: "Ethena Pay connects bank deposits and withdrawals to $USDe through MoonPay, with eligibility, fees and settlement dependent on the payment route."
category: blog
featured-image: /images/blog/ethena-pay-moonpay-bank-transfers-ogp.png
intro: "Ethena Pay has integrated MoonPay Enterprise to convert bank deposits into $USDe and withdrawals into local currency inside its app."
author: sawinyh
tags: ["News"]
date: 2026-12-12T06:22:36+00:00
---

On December 11, 2026, Ethena Pay and MoonPay announced bank deposits and withdrawals connecting the app's $USDe balances to local currency. [Ethena's announcement](https://x.com/ethena/status/2131389402333229319) says users can fund the app by bank transfer and withdraw to a bank account without leaving Ethena Pay. MoonPay Enterprise Virtual Accounts handle conversion, foreign exchange and bank settlement.

[MoonPay describes Ethena Pay](https://x.com/moonpay/status/2131454332906205571) as a non-custodial neobank built by the Ethena team on Avalanche, combining saving, spending and international transfers. Balances remain in Ethena's synthetic dollar. The banking integration adds a funding and withdrawal route to the app, whose [Earn+ leveraged vault launched earlier](/ethena-pay-earn-plus-leveraged-vault.html). The announcement covers payment rails and includes no change to that vault's strategy.

Both operators say the function is available to users. Their posts give no Ethena Pay-specific country list, fee schedule or settlement timetable. MoonPay's public product documentation explains how the underlying infrastructure works, with conditions that depend on the customer, partner and configured route. Its general coverage is not a list of banking options available to every Ethena Pay user.

## What happens to a bank deposit

MoonPay's [virtual-account guide](https://www.moonpay.com/learn/cryptocurrency/complete-guide-virtual-accounts-moonpay-enterprise) describes dedicated bank-transfer details issued in a customer's name. Those details identify an incoming payment and connect it to a conversion route. The virtual account holds no spendable fiat balance and comes without the card or banking login of a conventional bank account. Money passes through MoonPay's banking infrastructure and arrives in the registered wallet as the configured stablecoin.

Before the app can display receiving details, it onboards the customer, registers a destination wallet and creates a conversion route through MoonPay's API. The route specifies the incoming fiat currency, along with the asset, blockchain and wallet that will receive the converted funds. MoonPay provisions the receiving details, and the app displays them after approval. Both the customer and the relevant payment rail must be active.

Incoming fiat goes through compliance and eligibility checks before conversion. MoonPay provides transaction events and status changes through webhooks, a REST API and an operations dashboard. An integrator can follow a deposit through review, conversion and payout, then reconcile it against the customer identified by the named account. A bank confirmation alone is insufficient to mark the stablecoin deposit complete. Bank transfers can still be returned under the rules of their payment rail.

Withdrawals use MoonPay's Pay Out infrastructure. Its guide describes a liquidation address attached to a configured payout route. MoonPay receives supported stablecoins at that address, converts them into fiat and sends the proceeds to the registered bank account. The payout route links the asset and blockchain to the destination account. Wallet and bank-account setup must be complete before the transfer.

MoonPay's [help-center explanation](https://support.moonpay.com/en/articles/381402-virtual-accounts-explained) says virtual accounts can route withdrawals to a user's own bank account or a third party's. The receiving bank shows a payment in the user's name. Ethena's announcement specifically promises withdrawal to the user's bank account, without listing which of MoonPay's broader third-party payout options are available inside Ethena Pay.

## Eligibility comes before funding

The general help-center guide requires identity verification and proof of address before a customer can use a virtual account. It also warns that setup steps differ by partner. Account creation can fail because the customer's location is unsupported, a bank rejects the supplied information or the selected fiat currency does not match the MoonPay account's region.

MoonPay's [USD developer documentation](https://dev.enterprise.moonpay.com/virtual-accounts/usd) sets different eligibility rules for individuals and businesses. Individuals living in the EEA or United Kingdom cannot receive its USD virtual accounts, while businesses are eligible. Individuals outside those regions are listed as eligible, subject to the customer and account requirements. These rules cover MoonPay's underlying USD product; they do not confirm that Ethena Pay serves every other jurisdiction.

A customer can pass identity verification and still be waiting for bank activation. The developer guide says USD capability can remain pending while the bank opens the account, even after the identity check has passed. Integrators receive a capability-change webhook when the rail becomes active. They should share account details only after the conversion route has been approved.

The broader consumer guide separately excludes New York, Alaska, Florida and Louisiana. It says virtual accounts must be opened from territories supported by both MoonPay and MoonPay Enterprise. Partners deliver the feature; it is unavailable in the MoonPay app itself. Whether a customer can fund Ethena Pay depends on the route offered inside the app and the eligibility checks attached to it.

## Fees and delivery remain route-dependent

MoonPay deducts fees from a deposit before conversion, according to its help center. Fees and limits depend on verification level and risk tier. Raising limits may require additional documents, and the support team cannot adjust them directly. Some regions require a larger deposit to leave a positive balance after charges. MoonPay's enterprise guide also says commercial pricing varies with the payment method, market and agreement.

Delivery runs through bank arrival, conversion and wallet settlement. MoonPay cautions that an instant bank payment does not guarantee instant delivery to the wallet. ACH and international transfers follow different processing schedules, and review can affect when funds arrive. Ethena Pay's announcement gives no guaranteed delivery time for its integration.

MoonPay's general virtual-account guide supports incoming bank transfers but excludes direct debits, Venmo, Apple Pay and other pull-style funding methods. The bank-transfer details are reusable. Its enterprise guide distinguishes them from checkout-based purchases, where the customer starts a purchase flow each time.

The general product guides describe settlement assets and chains beyond Ethena Pay, but MoonPay expressly limits each integration to its configured asset-and-chain pairing. The operators have confirmed $USDe bank conversion for Ethena Pay. Its full currency coverage, customer-specific charges and delivery commitments remain unspecified in the announcement.
