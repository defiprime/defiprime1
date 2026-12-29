---
layout: blog
title: "Ethena adds $USAT for $USDe minting, redemption and backing"
url: /ethena-usat-backing-redemptions.html
h1title: "Ethena adds $USAT for $USDe minting, redemption and backing"
pagetitle: "Ethena adds $USAT to $USDe backing and redemptions"
metadescription: "Ethena enables $USAT for $USDe minting, redemption and backing. Its risk review recommends a $100 million cap and a test of issuer redemption."
category: blog
featured-image: /images/blog/ethena-usat-backing-redemptions-ogp.png
intro: "Ethena has enabled $USAT for direct $USDe minting and redemption, backing assets and Ethena Pay deposits, alongside a risk review proposing exposure limits."
author: sawinyh
tags: ["News"]
date: 2026-12-29T10:26:40+00:00
---

On December 28, 2026, Ethena [enabled $USAT](https://x.com/ethena/status/2137541681302131160) as an asset for minting and redeeming $USDe and for inclusion in its backing. Ethena Pay also accepts it as a deposit asset. The protocol linked a risk review recommending an initial $100 million exposure cap and a test of redemption with the issuer, Anchorage Digital Bank.

The product change is live, according to the announcement. The [review by Kairos Research on behalf of Ethena's Risk Committee](https://gov.ethenafoundation.com/t/proposal-usa-usat-as-a-usde-backing-asset/956) sets out recommended conditions. It does not establish that Ethena has allocated the full cap or completed the redemption test. Unless otherwise stated, the review uses data from December 18 to 23.

## Who can use the new route

Direct access remains restricted. [Ethena's documentation](https://docs.ethena.fi/) reserves minting and redemption for approved market-making counterparties that clear know-your-customer or know-your-business checks. Those counterparties transfer accepted backing assets to receive $USDe, or burn $USDe to receive backing assets. Other users can acquire or dispose of $USDe through external automated market-maker pools. The new supported asset leaves those access rules unchanged.

Ethena Pay's deposit support is a separate part of the rollout, following the service's [addition of MoonPay bank transfers](/ethena-pay-moonpay-bank-transfers.html). The announcement names no new deployment address and publishes no asset-specific operating limits. It says $USAT is available for deposits, minting, redemption and backing, but gives no figures for how much is currently held in each use.

Ethena already has a mechanism for controlling those flows. Its [mint-and-redeem contract documentation](https://docs.ethena.fi/technical-design/minting-usde/mint-and-redeem-contract-v2) describes limits by asset and asset group, subject to a global per-block maximum measured in $USDe. The committee recommends setting the new asset's minting and redemption limits to match Anchorage's daily redemption capacity.

## A proposed cap tied to the issuer's exit capacity

The proposed $100 million cap covers all chains. It counts any $USAT lent out as well as tokens held idle in backing, putting lending exposure and reserve holdings under the same ceiling. The cap would apply for the first month after approval and stay in place until the Risk Committee and Ethena Labs reassess it.

The committee estimates that only about $6 million to $7 million could be sold near the dollar peg across trading venues. It measured market depth using pool quotes and public order books on December 18. Those figures describe liquidity on the observation date, not a live exit quote. For a larger position, the review identifies direct redemption with Anchorage as the main route out.

A full exit at the proposed cap would exceed both secondary-market depth and the issuer's cash buffer, the review says. It could take until the next United States business day or longer. The committee asks Ethena to complete a test redemption of at least $1 million in the first quarter of 2027, preferably from Avalanche. The public announcement does not report that test as completed.

The committee also recommends showing $USAT on its own line on Ethena's transparency page, monitoring its market price independently, and keeping a documented pause procedure for a move away from the dollar peg. It asks Anchorage or Tether to supply the Ethereum token audit reports. The review recommends these safeguards alongside eligibility; it does not confirm that Ethena has implemented each one.

## What Anchorage promises token holders

[Anchorage's published policies](https://www.anchorage.com/usat-policies-disclosures) limit issuance and redemption to clients with a documented account relationship in good standing. Holding the token alone gives the holder no client status. Nonclients use secondary markets, where Anchorage explicitly declines to guarantee availability, pricing or liquidity.

For clients, issuance and redemption operate on a one-to-one dollar basis net of fees. The bank's [fee schedule](https://www.anchorage.com/usat-fee-schedule-anchorage-digital) makes issuance free and charges 10 bps for redemption. A client must have sufficient dollars or tokens in its Anchorage account to initiate the relevant transaction. Settlement is complete only after the bank processes the corresponding transfer.

The policy promises "commercially reasonable efforts" to process valid requests in a timely manner. Anchorage also reserves the right to delay, restrict or refuse requests for legal compliance, risk management or operational integrity. These qualifications come from the issuer's published policy. The committee separately notes that it had not confirmed certain redemption terms and reserve-counterparty details with Anchorage.

Reserves sit in an express South Dakota trust with Anchorage as trustee. The issuer says it segregates those assets from its general assets and manages them solely for the reserve trust. Tether's [launch announcement](https://tether.io/news/tether-announces-the-launch-of-usat-the-federally-regulated-dollar-backed-stablecoin-made-in-america/) identifies Anchorage as issuer and Cantor Fitzgerald as designated reserve custodian and preferred primary dealer.

The reserve policy limits lending, pledging and rehypothecation, with exceptions for legally permitted circumstances such as facilitating redemptions. Anchorage says the trust structure is intended to keep reserve assets beyond claims from its own creditors and anyone other than lawful token holders. Anchorage, as trustee, may hold the reserve in accounts at third-party depository institutions or custodians it engages.

Anchorage decides which networks it supports. The policy recognizes both native deployments and designated bridges, and allows the bank to add, change or withdraw supported blockchains at its discretion. Anchorage states that it does not own, control or operate those networks.

Holding $USAT produces no issuer-paid yield. Anchorage retains the reserve's interest and other earnings as compensation for issuance, redemption and reserve management. The review treats the asset as a redeemable dollar holding, with no additional returns from simply owning the token. Anchorage also states that it carries no federal deposit insurance or United States government guarantee.

The committee points to a shared exposure: Anchorage issues both $USAT and $USDtb and acts as trustee for both reserves. A disruption at the bank could stop redemptions of both simultaneously. The review recommends measuring the two exposures together.

The committee calls for another review if Anchorage has not applied for permitted issuer status by January 18, 2027, if an attestation fails to reconcile, or if the reserve structure or token contracts change. Ethena's launch announcement leaves completion of the requested redemption test and implementation of the recommended operating conditions unreported.
