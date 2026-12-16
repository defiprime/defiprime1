---
layout: blog
title: "Initia reports L1 halt and $USDC theft"
url: /initia-movevm-halt.html
h1title: "Initia reports L1 halt and $USDC theft"
pagetitle: "Initia reports L1 halt and $USDC theft"
metadescription: "Initia reports an L1 halt and a preliminary MoveVM vulnerability finding after a $USDC theft, with funds converted to $DAI on Ethereum."
category: blog
featured-image: /images/blog/initia-movevm-halt-ogp.png
intro: "Initia disclosed a preliminary MoveVM vulnerability finding after a reported theft of approximately 3.5 million in $USDC and a halt of its L1."
author: sawinyh
tags: ["News"]
date: 2026-12-16T15:34:16+00:00
---

On December 16, 2026, Initia said its L1 halted at 12:56:45 UTC after an attacker stole approximately 3.5 million in $USDC. Its [preliminary disclosure](https://x.com/initia/status/2133209890445463918) attributed the incident to a vulnerability in Initia's MoveVM that allowed address impersonation. Several rollups had also halted by the time of the announcement.

Initia said the attacker impersonated the governance address, lifted outbound rate limits on the affected $USDC route and transferred funds to Ethereum. The funds were then converted to $DAI. Ethereum receipts corroborate conversions by the address Initia named, and a historical balance reading shows $DAI at that address at the time given in the disclosure. The vulnerability and governance impersonation account remains the team's preliminary finding.

## What Initia disclosed

The vulnerability allowed the attacker to impersonate any on-chain address, according to Initia. The team described the affected code as audited and unchanged since genesis. Its announcement did not identify the vulnerable function, publish a patch or name an auditor. It gave an initial account of the incident but left the technical details of how the attacker executed the impersonation undisclosed.

Initia attributed the rate-limit change to the attacker's use of the governance address. The change covered the affected $USDC route; the team did not report that outbound limits had been lifted across every route. It identified Ethereum as the destination and said the converted funds were held at `0xf206d92e23036fd89a7afbf2e5534f98d2aa941a` as of 12:52:11 UTC.

The shutdown notice was brief: “The Initia L1 halted at 12:56:45 UTC. Several rollups have since been halted.” Initia did not name those rollups. The announcement confirmed a halt across the L1 and an unspecified group of rollups, leaving the full list of affected applications and assets undisclosed.

## Ethereum receipts show the conversions

The [first verified receipt](https://etherscan.io/tx/0x3c7563ec5662bf99bcf8feb5cea855dd393cc04f6fd8e72d8d9e4edd6ce6dd36), in block 26642996, records 1,000,000 USDC leaving the named address and 999,960.938918031844633079 DAI returning to it. The transaction succeeded. The selected token-transfer logs support the conversion; they are not a complete inventory of transfers within the transaction.

The [next receipt](https://etherscan.io/tx/0xaaab3f8e68f3afd24535f2ab8be60da225ef8304fd6f633b3bc754805dd5f751), in block 26642999, records another 1,000,000 USDC leaving and 1,000,000 DAI returning. The transaction sender is the address Initia identified in its announcement. A [separate conversion](https://etherscan.io/tx/0x9af9713622854410de3a0e8a6963f84d9f678961a271e2e8dadb89c250eb6961), in block 26643001, shows the same outgoing and incoming token amounts in a distinct receipt.

The [final receipt examined](https://etherscan.io/tx/0x6d704239a35997b78782ecc382e4407e9451f50c8e307d32b8a8d6b43f58f77b), in block 26643004, records 474,666.331670 USDC leaving the address and 474,666.331670 DAI returning. In each receipt, the incoming $DAI transfer came from `0x6a000f20005980200259b80c5102003040001068`. The readings identify that address as the transfer counterparty. They neither identify its protocol nor establish that it participated in the reported Initia exploit.

The transfer units were checked against the token contracts at pinned blocks. The Ethereum $USDC proxy at `0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48` returned the name USD Coin and 6 decimals at block 26642996. The $DAI contract at `0x6b175474e89094c44da98b954eedeac495271d0f` returned Dai Stablecoin and 18 decimals at block 26643004. Those readings supplied the denominations used to decode the raw transfer amounts.

A historical `balanceOf` call on the $DAI contract returned 3,474,627.270588031844633079 DAI for the [named destination address](https://etherscan.io/address/0xf206d92e23036fd89a7afbf2e5534f98d2aa941a) at block 26643004. The block's timestamp was December 16, 2026, at 12:52:11 UTC, matching the time Initia supplied. The reading establishes the balance at that historical block, not the funds' current location.

## The L1 sits in the withdrawal path

Initia's [architecture documentation](https://docs.initia.xyz/home/core-concepts/initia-and-rollups/initia-l1) describes the L1 as the central coordination layer for Interwoven Rollups, built on the Cosmos SDK. Rollups use its security for token bridging, state commitments and fraud proofs. The L1 also routes communication and state transitions between rollups and the broader blockchain ecosystem.

InitiaDEX runs on that L1 as the ecosystem's liquidity hub for tokens, cross-rollup bridging and swaps. The halted chain is part of the system's trading and transfer infrastructure. Initia's documentation sets out these functions, while the incident disclosure leaves losses at InitiaDEX unquantified and does not identify additional affected assets.

The documented withdrawal process requires L1 confirmation. According to the [Bridge Executor documentation](https://docs.initia.xyz/home/core-concepts/interwoven-stack/opinit-framework/components/executor), a user first submits a withdrawal transaction on a rollup. Once it is confirmed, the executor retrieves the relevant block data from the rollup node and submits a message to the Initia L1 node to finalize the withdrawal.

A withdrawal period follows, during which the transaction can be challenged and potentially canceled. If no challenge is submitted by the end of that period, the user can claim the withdrawal on Initia L1. This is the documented procedure under normal operation. The incident disclosure has not identified the OPinit Bridge as the exploited route or announced that withdrawals have resumed.

Deposits begin on the L1. A user submits a deposit transaction there, and the Bridge Executor retrieves the block data after confirmation. It then sends a message to the rollup node to finalize the deposit. Once that node confirms the finalized deposit, it mints the corresponding opINIT tokens on the specified rollup.

The [OPinit Bridge documentation](https://docs.initia.xyz/home/core-concepts/interwoven-stack/opinit-framework/components/opinit-bridge.md) places bridge management in the OPhost module on Initia L1. That module creates, updates and manages bridges and handles the finalization of rollup output proposals. Its counterpart, OPchild, is integrated into Interwoven Rollup implementations. OPchild processes messages from the L1, manages the addition and removal of rollup operators, and handles oracle price feed updates relayed by the executor. The executor normally handles actions related to both modules.

A separate [Challenger process](https://docs.initia.xyz/home/core-concepts/interwoven-stack/opinit-framework/components/challenger.md) monitors the executor's output proposals and challenges invalid submissions. Its deposit checks match an initiated deposit with the corresponding finalized deposit and check that relaying occurred within the required time frame. For output proposals, the challenger replays up to the rollup block number and checks whether the resulting output root matches the submitted root. It also checks that subsequent proposals arrive within the expected time frame. These checks cover rollup communication and state. Initia's statement does not identify a failure in the challenger process or explain how these checks relate to the address-impersonation vulnerability.

Initia said it was already working with law enforcement, security teams, validators and exchanges. It warned: “Please remain cautious of unofficial links, messages, or claims.” The team said it would share more details as they became available. Its disclosure gave no restart date or reimbursement plan.
