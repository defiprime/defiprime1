---
layout: blog
title: "Metis confirms unauthorized minting as bridge stays suspended"
url: /metis-bridge-minting-reserve-shortfall.html
h1title: "Metis confirms unauthorized minting as bridge stays suspended"
pagetitle: "Metis confirms unauthorized minting and bridge shortfall"
metadescription: "Metis disclosed unauthorized minting on Andromeda and a bridge reserve shortfall. The bridge remains suspended, with no reopening date."
category: blog
featured-image: /images/blog/metis-bridge-minting-reserve-shortfall-ogp.png
intro: "Metis confirmed unauthorized minting on Andromeda while its official bridge remains suspended and its reserve reconciliation continues."
author: sawinyh
tags: ["News", "DeFi"]
date: 2026-12-20T22:23:57+00:00
---

Metis confirmed unauthorized asset minting on Andromeda in its December 20, 2026 [security incident update](https://www.metis.io/blog/metis-andromeda-security-incident-update), while keeping its official bridge suspended. The team estimates a reserve shortfall under full redemption and is still assessing the effect on users and affected protocols.

Andromeda continues producing blocks and processing transactions. Metis says holders need not migrate or exchange assets for the upgrade. Anyone waiting on a cross-chain transfer should retain their transaction records and not resubmit the transaction. The team has given no date for bridge service to resume.

The disclosure revises the assessment in the [December 15 suspension notice](https://www.metis.io/blog/metis-bridge-temporary-suspension-notice). That notice described a chain reorganization found during routine monitoring. Metis halted the bridge as a precaution while it investigated and reported no indication of asset loss or compromise. The new update confirms unauthorized minting and says some of the affected $METIS has moved out.

## A pause and a supply reduction

Metis says investigators found Andromeda transactions with no matching valid cross-chain requests on Ethereum. During some block imports, checks on transaction origins and senders fell short. The team also identified sequencer-signature and authorization issues. It is still investigating how those issues relate to the incident, and the disclosure does not give a complete account of what caused it.

The team took containment steps on both chains. On December 16, it revised validation rules after additional bridged assets were minted without authorization and withdrawal requests followed. On December 17, it paused the Ethereum cross-chain message contract. On December 18, it restricted historical records with state discrepancies from being used as the basis for cross-chain payments.

A pinned contract reading independently confirms the messenger pause. At Ethereum block 26,669,548, the canonical [messenger proxy](https://etherscan.io/address/0x081d1101855bd523ba69a9794e0217f0db6323ff) returned `paused = true`. The project's [contract registry](https://docs.metis.io/andromeda/network/contracts/predeploys) identifies that address as the proxy and lists the messenger implementation separately. The reading used the proxy, where the live state resides.

Metis says its Security Council multisig reviewed and executed the Ethereum containment actions. These included activating the bridge pause, blocking messages and an identified recipient, rejecting affected historical batch headers, and executing sequencer containment upgrades. The independent reading verifies the pause flag at the pinned block. Metis's disclosure is the source for the rest of that account.

The December 20 upgrade cleared balances associated with the unauthorized minting. Metis places the operation at Andromeda block 23,552,355 and reports an equivalent reduction in token supply. Independent calls to the native-token predeploy through the [official Andromeda RPC](https://andromeda.metis.io/?owner=1088) show that supply fell by 13,920.86 METIS, rounded, between that block and its immediate predecessor. The token's decimals were read at the same pinned upgrade block.

The aggregate reduction matches the amount in the disclosure. The supply comparison verifies the change across the upgrade; ownership of the affected addresses and individual transfers remain outside that check. Metis says some cleared addresses received minting proceeds directly, while others received subsequent transfers. It cautions that those movements alone do not establish that the holders took part in the unauthorized minting.

## Reserves and pending withdrawals

Metis estimates that the amount requiring redemption exceeds the $METIS deposits recorded on Ethereum for Andromeda by approximately 12,025.04 METIS. The estimate comes from the operator's reserve reconciliation, which assumes that all $METIS on Andromeda must be redeemable. Defiprime has not independently reproduced the reserve accounting, and the team is still assessing actual losses.

The reconciliation includes withdrawal requests for which tokens have already been burned on Andromeda but payment has neither been made nor blocked on Ethereum. It also accounts for an existing accounting surplus and excludes requests already blocked. Those adjustments explain why the estimated shortfall differs from the amount of unauthorized minting that remains uncleared. Metis warns against adding those amounts together.

The amount recoverable is also unresolved. Metis says additional receiving addresses held balances before receiving transfers linked to the unauthorized minting. An incoming transfer amount cannot be treated as the address's current balance or as an amount certain to be recovered. The team is still checking who owns those addresses, where the assets moved afterward, and settlement with third parties.

Other bridged assets were also minted without authorization, according to the disclosure. Those assets were burned in equivalent amounts within the same block when withdrawal requests were initiated. Payment on Ethereum required separate verification. Metis says the related blocked messages did not execute on Ethereum and warns against counting the withdrawal requests again on top of the unauthorized minting.

Pending cross-chain requests await reconciliation while Andromeda continues processing transactions and the official bridge remains suspended. The supply reduction is complete, but Metis still lists reserve remediation and review of outstanding withdrawals as work required before bridge service can resume. The update gives no instruction to exchange an existing balance for a replacement asset.

## Recovery instructions remain limited

Metis says it will continue reconciling historical records across the chains and reviewing withdrawals and reserves. It also plans to address the shortfall, check state consistency after the node upgrade, and trace assets that moved out. The published accounting remains an investigation update, with ownership and settlement questions still outstanding.

The team warns about links offering asset migration, fund unfreezing or compensation registration. It says it will never request private keys or seed phrases and directs people who need help to the technical support channel on its official website. Its instruction to users with pending transfers is to preserve their transaction records, not to initiate a new recovery transaction.

Metis has not set a bridge reopening date. It says further arrangements for pending cross-chain transactions will be announced through its official channels.
