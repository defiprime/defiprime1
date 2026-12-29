---
layout: blog
title: "Kasplex to end L2 services in March, urges bridge withdrawals"
url: /kasplex-wind-down-bridge-withdrawals.html
h1title: "Kasplex to end L2 services in March, urges bridge withdrawals"
pagetitle: "Kasplex wind-down: bridge withdrawals urged before March"
metadescription: "Kasplex says public nodes and bridging support will stop in March 2027, urging users to move $KAS from its EVM L2 back to Kaspa L1."
category: blog
featured-image: /images/blog/kasplex-wind-down-bridge-withdrawals-ogp.png
intro: "Kasplex is winding down its EVM L2 public infrastructure and asking users to bridge $KAS back to Kaspa L1 before services end in March 2027."
author: sawinyh
tags: ["News"]
date: 2026-12-29T16:29:38+00:00
---

On December 29, 2026, Kasplex announced that its EVM L2 public nodes and related operational services will cease in March 2027. The team [urged users to bridge their $KAS back to Kaspa L1](https://x.com/kasplex/status/2137832830399127937) as soon as possible, warning that bridging channels and operational support will disappear when those services stop.

Assets left on the L2 could become impossible to withdraw normally or be lost, according to the notice. The announcement gives a shutdown month but leaves the specific day and final withdrawal time unspecified. Kasplex tells users to transfer promptly rather than wait for a more precise cutoff. It names the user's own Kaspa L1 address as the destination and the $KAS bridge as the route.

Kasplex attributes the decision to insufficient network effects and sustainable demand for its Kaspa-based EVM ecosystem. The team also cites the cost of infrastructure, security maintenance and network operations, which made the operating model unsustainable over the long term. It says it reached the decision after an evaluation with investors and will gradually wind down the public infrastructure and related services.

## The bridge is the exit route named in the notice

The project's [bridge documentation](https://docs-kasplex.gitbook.io/l2-network/kasplex-network/bridge) describes the L2's native currency as “Bridged Kas,” originating on Kaspa L1. Users pay transaction fees on the L2 with that currency. The documentation describes transfers in either direction at a 1:1 exchange ratio between the currency held on the EVM network and the asset on the underlying chain.

The bridge documentation describes its design; it provides neither a measurement of current reserves nor a verified withdrawal. The shutdown statement tells users to move their assets while the bridging channels and supporting services remain available. Kasplex gives no replacement bridge arrangement for the period after the public infrastructure closes. It also offers no assurance that users can later recover assets left on the L2.

Kasplex's [introduction](https://docs-kasplex.gitbook.io/l2-network) describes an EVM-compatible based rollup built to bring smart contracts to Kaspa, using the underlying network for sequencing and validation. The shutdown notice covers the EVM L2's infrastructure and services. On the underlying chain, the team states: “Kaspa L1 and its consensus mechanism will not be affected in any way.” Kaspa L1 falls outside the shutdown scope the operator describes.

The technical pages come with a qualification. Kasplex's [risk disclosure](https://docs-kasplex.gitbook.io/l2-network/build/risk-disclosures) says some specifications in the documentation may apply to future versions of the L2 rather than the current version. Those pages describe the intended architecture. The dated shutdown notice supplies the withdrawal warning and the timetable for ending services, including the bridging channels users need to move back to L1.

## What the public infrastructure does

The [node documentation](https://docs-kasplex.gitbook.io/l2-network/kasplex-network/run-your-own-node) describes a client that retrieves L2 transactions from Kaspa L1 and puts them in the executor's mempool. The executor then processes those transactions to complete state transitions. Transaction data comes from the underlying Kaspa network, while the L2 node software handles the retrieval and execution of those transactions.

The client also watches for L1 reorganizations. When one occurs, it tells the executor to roll back state and re-execute the affected transactions. For a light node, the client monitors block generation from a full node and checks new blocks against Kaspa L1 data. These functions support the RPC access that wallets and applications use to interact with the L2.

Kasplex describes several node modes, each with different dependencies. A light node receives transactions from EVM wallets and forwards them to L1 through its relayer. It depends on regular or full nodes for L2 state data. When providing RPC service to other users, the light node's operator can customize the relayer's fee strategy.

A regular node synchronizes historical state from genesis or from the latest prover-verified L2 state, then retrieves transactions from its local Kaspa node. According to the documentation, it maintains L2 state locally and provides full RPC services. An archival node stores the complete transaction history from genesis and supplies witness data for proof generation. Its hardware requirements are greater than those of a regular node.

The [relayer documentation](https://docs-kasplex.gitbook.io/l2-network/kasplex-network/relayer) describes how Ethereum-compatible wallets and tools connect. Users can submit transactions directly through a Kaspa wallet or send Ethereum-formatted transactions to a relayer provider. The relayer module converts and packages those transactions for submission to Kaspa L1. Each provider defines its own internal transaction-ordering rules and fee mechanisms.

The node modes give operators different ways to participate in running the network. Kasplex's shutdown statement names no successor operator for the public infrastructure and gives no assurance that running a node will preserve the bridge after March. The team recommends that holders withdraw to L1; it does not propose migration to another RPC provider as an alternative.

## KRC-20 maintenance follows a separate schedule

Kasplex also announced a temporary handover of its open-source KRC-20 project to the individual volunteer @5bb55b. Routine maintenance will be personal and unpaid, running until the end of September 2027. That work has its own schedule, separate from the March end of EVM L2 services and bridging support.

The team says KRC-20 has long been open-source. Community members or individual developers can continue maintaining or forking the protocol and code. The notice commits to routine volunteer maintenance through the stated period but names no longer-term maintainer to take over after it ends.

In the same announcement, Kasplex says the native KCC-20 protocol has launched on Kaspa L1 and pledges continued support for Kaspa L1 and its native protocols. It presents that launch separately from its instruction to move existing L2 $KAS through the bridge. The announcement describes no automatic migration of those balances into another protocol.

Kasplex says it will announce further details or transition arrangements through official channels. The exact March shutdown date and any post-shutdown recovery arrangements remain unspecified.
