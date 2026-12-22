---
layout: blog
title: "Eclipse winds down mainnet, sets February withdrawal deadlines"
url: /eclipse-mainnet-shutdown-withdrawal-deadlines.html
h1title: "Eclipse winds down mainnet, sets February withdrawal deadlines"
pagetitle: "Eclipse mainnet shutdown: withdrawal and claim deadlines"
metadescription: "Eclipse is winding down mainnet. Bridge withdrawals must start by February 15, with claims due February 28, before the network stops in March."
category: blog
featured-image: /images/blog/eclipse-mainnet-shutdown-withdrawal-deadlines-ogp.png
intro: "Eclipse has announced a mainnet shutdown with separate deadlines for starting and claiming bridge withdrawals before transaction processing ends."
author: sawinyh
tags: ["News"]
date: 2026-12-22T07:25:45+00:00
---

The Eclipse Foundation announced on December 22 that it will wind down Eclipse Mainnet and end further network development. Its [shutdown statement](https://x.com/EclipseFND/status/2135250414010331478) tells users to move funds off the network, with bridge withdrawal deadlines arriving before the chain stops processing transactions.

Eclipse Labs will continue operating. The team behind the layer two and Human API will develop other projects, separately from the Foundation's decision to close mainnet. The statement gives no reason for ending mainnet development and names no replacement network to which balances will automatically move.

## The bridge closes before the chain stops

Deposits close on January 15, 2027, at 12:00 UTC. The deadline to initiate an $ETH withdrawal through the Eclipse bridge is February 15, 2027, at 12:00 UTC. Users then have until February 28, 2027, at 12:00 UTC to claim withdrawals through that bridge. Starting the withdrawal and receiving the funds on Ethereum are separate steps.

Eclipse Mainnet stops processing transactions on March 31, 2027, at 12:00 UTC. The Foundation warns: “Assets left on Eclipse after this point can no longer be withdrawn through the L2.” Both bridge deadlines fall before that final network date. Users who wait until the chain stops will have missed the window to start a canonical bridge withdrawal.

The [bridge interface](https://app.eclipse.xyz/bridge) already displays a wind-down notice telling users to start withdrawals before February 15 and claim before February 28. It links to the project's documentation for instructions. The shorter interface banner omits the year and UTC times, which appear in the Foundation's announcement.

Users need gas on both networks to complete the exit. The Foundation says to retain enough $ETH on Eclipse for transaction fees until all operations there are finished, and to hold $ETH on Ethereum to claim the withdrawal. Its instructions require keeping some gas on Eclipse while transactions remain to be completed, rather than moving the entire balance out at once.

## Starting a withdrawal is not the final claim

Eclipse's [user guide](https://docs.eclipse.xyz/readme/bridge-assets-for-gas-and-transactions) tells users to connect both their Ethereum and Eclipse wallets and check that the connected addresses are the intended source and destination. For a withdrawal, the interface's From network is Eclipse Mainnet and its To network is Ethereum Mainnet. The user enters the amount, selects Withdraw and signs through their wallet.

The withdrawal begins on Eclipse. According to the [withdrawal flow documentation](https://docs.eclipse.xyz/architecture/eclipse-architecture/eclipse-canonical-bridge/withdrawal-flow), the bridge program burns the tokens and records the Ethereum destination address. It generates a unique withdrawal identifier and emits a burn event. A withdrawal relayer watches for those events, validates the parameters and submits the authorization on Ethereum.

That authorization requires the bridge's designated withdrawal authority. The documentation says the transaction places the withdrawal in PROCESSING, records a start time and emits a WithdrawAuthorized event. During the review window, a cancellation role can remove suspicious withdrawals. In the published bridge design, the relayer handles authorization; the user still has a separate claim to complete.

After the review window, the [documented status](https://docs.eclipse.xyz/architecture/eclipse-architecture/eclipse-canonical-bridge/detailed-withdrawal-flow-with-state-transitions) becomes PENDING as time passes, without a separate status-update transaction. PENDING means ready to claim. The user must call the claim function, which marks the withdrawal CLOSED and directs the Treasury to transfer $ETH to the destination. Before transferring funds, the Treasury checks the caller's authority and its available balance.

The published materials give different waiting periods. The shutdown announcement describes a shorter wait than the existing user guide and technical withdrawal page. Those documentation pages do not confirm the new parameter. Contract checks for this article verified deployment and pause status only; they left the waiting-period setting and the announcement's minimum withdrawal amount unverified.

The [official contract registry](https://docs.eclipse.xyz/architecture/eclipse-architecture/architectural-overview/core-infrastructure/eclipse-canonical-bridge) lists CanonicalBridgeV2 separately from the Treasury proxy. At Ethereum block 26684300, read-only calls to the [registered bridge](https://etherscan.io/address/0x867a8fcd5bb6774d4d37fb342d669a35ff789a51) and [Treasury proxy](https://etherscan.io/address/0xd7e4b67e735733ac98a88f13d087d8aac670e644) returned deployed code and a false paused flag for each. The checks established those contract states at that block. They did not complete a withdrawal or measure the funds available to all users seeking to exit.

The [access-control documentation](https://docs.eclipse.xyz/architecture/eclipse-architecture/eclipse-canonical-bridge/access-control-implementation) assigns separate roles to pause contracts and restart them. A dedicated role can change the fraud-window duration, and the default administrator can grant and revoke other roles. The bridge operates under these published administrative controls during the exit period.

The Treasury's upgradeable proxy allows its logic to change while its address and state remain the same. The documentation reserves that operation for the upgrader role. The registry separately describes upgrades to the canonical bridge through contract replacement, preserving its Ethereum ledger and replay protection between versions. The checks above used the registered current bridge and Treasury proxy, not the older bridge implementation also listed in the registry.

The withdrawal message includes fields for a fee recipient and an optional reimbursement for gas costs. The documented relayer can specify those fields, and the claim operation handles fee distribution. This reimbursement belongs to the canonical withdrawal mechanism. The Foundation's separate warning about variable fees applies to the Relay-powered Instant route.

## Smaller balances and other tokens have different routes

The Foundation directs balances below the canonical bridge's minimum to the app's Instant option, powered by Relay. Fees and available routes vary, and the announcement tells users to check the amount they will receive before transacting. It promises neither a fixed fee nor an available route for every balance.

For empty token accounts, the Foundation points to [Reclaim](https://app.eclipse.xyz/reclaim). Its interface says the tool closes empty accounts after the user connects an Eclipse wallet. The listed checks cover SPL Token, Token-2022, Orca, Solar, Invariant, Save and AllDomains. According to the Foundation, recovered $ETH returns to the Eclipse wallet. Users must then withdraw it to Ethereum as a separate cross-chain transfer.

For tokens other than $ETH, the statement directs users to Nexus to check available routes. The bridge interface also lists independent third-party services and says Eclipse is not responsible for their operation. The canonical bridge's deadline announcement includes no corresponding service commitments from those providers.

The Foundation tells users to withdraw while the network and the relevant bridges are still operating. It has not specified a recovery procedure for assets left on Eclipse after transaction processing stops.
