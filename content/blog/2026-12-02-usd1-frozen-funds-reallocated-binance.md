---
layout: blog
title: "$USD1 administrator reallocates frozen funds tied to Binance theft"
url: /usd1-frozen-funds-reallocated-binance.html
h1title: "$USD1 administrator reallocates frozen funds tied to Binance theft"
pagetitle: "$USD1 administrator reallocates frozen funds tied to Binance theft"
metadescription: "Ethereum records show 27.8 million USD1 moved from a frozen address in a Binance theft court order. The transfer's legal authority remains unverified."
category: blog
featured-image: /images/blog/usd1-frozen-funds-reallocated-binance-ogp.png
intro: "An Ethereum transaction moved the full balance from a frozen $USD1 address named in court proceedings over the Binance theft, while leaving its freeze in place."
author: sawinyh
tags: ["Analysis"]
date: 2026-12-02T14:33:54+00:00
---

At 21:24:59 UTC on December 1, 2026, an Ethereum transaction reallocated 27,824,039.94 USD1 from a frozen address named in court proceedings over the Binance theft. The [transaction in block 26,537,935](https://etherscan.io/tx/0x531f33a0f688e31f384a3f70635efe484d6f34fe02140a74d2d0bb7d9566f556) emptied that address's $USD1 balance. Its frozen status remained in place.

The token contract recorded its owner address as the caller. The address whose funds moved did not initiate the reallocation. The court record connects that source address to the theft: it lists the address and the same rounded token amount under BitGo Bank & Trust, National Association.

The documents reviewed do not identify the agreement or subsequent order authorizing this transfer, or establish the receiving wallet's legal status. The token transfer is complete; whether it constitutes a completed legal recovery remains unverified.

## The frozen balance moved in full

The transfer came from `0x5227f603c1ee34ce3c06efe6477003bdfccb2f8c` and went to `0xd9fd39103674cb061d64d9c3b73b878dbe610b80`. Both addresses appear in the receipt's Transfer event, emitted by the [Ethereum $USD1 proxy](https://etherscan.io/address/0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d). The receipt reports successful execution.

Historical balance calls show what changed. At block 26,537,934, immediately before the execution block, the source held 27,824,039.936896471320891162 USD1. At block 26,537,935, its balance was zero. The recipient went from zero to that exact amount over the same pair of blocks. The opening figure is rounded to two decimal places; the token uses 18 decimals.

The historical `frozen(address)` call returned true for the source at both blocks. No change to its freeze status appears in those block-end readings. The receipt also contains a `FrozenFundsReallocated` event identifying the caller, source, destination and amount. It records `0xee9b1a09aedaced9dcda74964ea447feb93861c2` as the caller, the same address returned by the token's `owner()` at both pinned blocks.

The transaction itself was submitted by `0x74c6551defb2e44fe888ed23818986d4fce23dea` to `0x0d190b74308669e8f4fe7dbce3466169b285289d`. Neither is an account that lost or received the tokens. The outer transaction's sender and recipient identify a different part of the execution from the balance movement recorded inside the token contract.

The [implementation contract's interface](https://etherscan.io/address/0x694aa534bdef8ed63244eb902e7914e527891f08) exposes `reallocate`, which takes a source address, destination address and amount. Its function selector appears in the transaction input. The interface also defines the `FrozenFundsReallocated` event found in the receipt. The input and event identify the token's reallocation operation, rather than an ordinary payment initiated by the debited account.

The proxy's implementation storage slot points to that same implementation before and after the execution block. The owner address is also unchanged. At the sampled blocks, the operation used the existing implementation; the readings show no implementation replacement accompanying the transfer. All balances and token metadata were read from the proxy, where the live token state resides.

The token's global `paused()` flag was false at both blocks, while the source account's frozen flag was true. Total supply was identical at both snapshots: 667,177,520.003008 USD1 as displayed by the chain-reading tool. The redistribution between accounts produced no net supply change across those blocks. These readings cover the Ethereum contract, not supply on every supported chain.

## What the court order actually permits

The [published court bundle](https://public.bnbstatic.com/static/pdf/Combined_Service_Orders_and_Claim.pdf) concerns unauthorized transfers on or about October 29, 2026, from wallets operated on Binance by Nest Clearing and Custody Limited. Nest is the claimant. The court issued the proprietary injunction and delivery-up order on November 18 in proceedings ADGMCFI-PCA 2026-007.

Its schedule lists BitGo Bank & Trust, National Association alongside $USD1 on Ethereum, the source address in this transaction and 27,824,039.94 USD1. The matching address links the transaction to the case through the primary document. The schedule gives a separate approximate dollar valuation; the token quantity is not a guaranteed cash recovery.

The order expressly records that no allegation of wrongdoing is made against the named freezing respondents covered by that statement. BitGo appears in its role preserving restricted assets. Its inclusion is not an accusation that the issuer participated in the original theft.

The initial preservation obligation prohibits the freezing respondents from lifting a freeze or blocklisting, or transferring, burning or reissuing frozen tokens, other than as the court may order. The November injunction alone is therefore insufficient to establish that the court authorized this subsequent issuer transfer.

A separate clause permits agreed dealings. A written agreement between the claimant's legal representatives and a respondent or its lawyers can vary the order or permit that respondent to deal with an asset. The parties need no court approval before concluding the agreement, but must file it with the court afterward. The clause provides a possible route for the December transfer; the reviewed documents do not show whether the parties used it.

The order treats the categories of respondent differently. It adjourned the application for delivery-up orders against the freezing respondents to the return date. The hearing was scheduled for December 1, when the court would consider continuation of the injunction and applications to vary or discharge it. The bundle records the scheduled date, but gives no account of that hearing or the terms of any later ruling.

The claimant must keep assets delivered under the order separately identified and segregated from its other assets pending final determination or further order. The delivery-up provisions are interim. The document states that nothing in the order finally determines ownership of the misappropriated assets or their traceable proceeds. Moving them into a new account leaves that ownership question pending.

A nominated address, under the order, must be controlled by the claimant, segregated from its other assets and notified in writing by the claimant's lawyers. The Ethereum receipt supplies the destination address, but no such notification. The recipient is identified here by its on-chain address. An exchange label would not establish that it is the court-defined nominated address.

Conflicting United States orders take precedence for as long as they remain in force. Affected parties can also apply to vary or discharge the ADGM order without showing changed circumstances, after informing the claimant's lawyers. These provisions allow several possible legal routes for dealing with restricted tokens. The transaction receipt does not identify which, if any, authorized this operation.

## Mistaken entries and good-faith purchasers

The order's tracing framework extends beyond the original schedule. Its Living List covers addresses that the claimant's tracing identifies as holding the misappropriated assets or their proceeds, checked against prevailing Elliptic data when published. Adding an address later can bring a new holder into the preservation framework even if the address was absent from the initial court schedule.

When the list is updated, the resulting obligations under the proprietary injunction take effect only after 24 hours have passed following notification to the relevant freezing respondents, stablecoin issuers, exchanges and other intermediaries. The order also requires prompt removal of an address listed in error. The claimant must notify known affected people of the removal and of its undertaking in damages. An intermediary checking a newly circulated address list must account for the notification period and any removal of an erroneous entry.

A Category C respondent claiming to have bought assets for value in good faith can file an affidavit within 14 days of service, setting out the basis and evidence for the claim. Filing stays the delivery-up obligation until the hearing that decides the issue. The proprietary injunction continues meanwhile, so a holder contesting compulsory delivery still lacks permission to trade or move the restricted assets while the dispute is pending.

## Self-custody still carries issuer restrictions

[BitGo's issuer terms](https://bitgo.com/en-in/usd1-terms/) set out the parties' roles. World Liberty Financial and its affiliates own the $USD1 brand and provide certain services. BitGo processes initial purchases and redemptions and provides related technical infrastructure. The terms distinguish brand ownership from the arrangements for operating the token.

The terms apply to people holding or using $USD1 even if they are not BitGo customers. They reserve BitGo's right to freeze and upgrade the token wherever it is held, including in an independently controlled address. BitGo promises commercially reasonable efforts to give prior notice of a material freeze or upgrade, but does not guarantee that users will receive notice before it happens.

The freezes-and-seizures section covers both tokens and associated reserve assets. It permits restrictions with or without advance notice when required by law, under specified contractual notifications, or when BitGo or a third-party service provider deems them necessary or advisable. These restrictions apply to the asset itself, including when held as collateral or liquidity, beyond the conditions governing access to an exchange account.

Direct redemption with BitGo requires the holder to become an accountholder. The terms also allow BitGo to deny exchange after an investigation finds illegal or sanctioned activity. Affected tokens and reserves may be forfeited when presented for redemption. Tokens subject to legal restrictions may become permanently unrecoverable or unusable and, in appropriate circumstances, be destroyed.

The transaction does not identify the people who approved the operation. The reviewed evidence still lacks the specific legal authorization and a notice establishing the recipient as the claimant's nominated recovery address.
