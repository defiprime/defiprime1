---
layout: blog
title: "Curve adds Chainlink to Block Oracle as rollout votes begin"
url: /curve-chainlink-block-oracle-rollout.html
h1title: "Curve adds Chainlink to Block Oracle as rollout votes begin"
pagetitle: "Curve adds Chainlink to Block Oracle as rollout votes begin"
metadescription: "Curve proposes independent block-hash checks with Chainlink and LayerZero. The first rollout vote covers governance executors on 15 networks."
category: blog
featured-image: /images/blog/curve-chainlink-block-oracle-rollout-ogp.png
intro: "Curve has integrated Chainlink support into its Block Oracle, with DAO votes still needed to roll out independent checks on Ethereum block hashes."
author: sawinyh
tags: ["News", "DEXs"]
date: 2026-12-16T17:30:38+00:00
---

On December 16, 2026, Curve announced that its Block Oracle now supports Chainlink Runtime Environment and the Cross-Chain Interoperability Protocol. The [announcement](https://news.curve.finance/adding-chainlink-to-the-curve-block-oracle/) describes an integration ready for a proposed rollout, with the first DAO vote covering governance executors on 15 networks. Approval and execution of the full rollout remain pending.

The change concerns how Curve contracts outside Ethereum check what the DAO approved on Ethereum. Where native bridges were unavailable, Curve initially used LayerZero to relay the Ethereum block hashes needed for those checks. Adding Chainlink gives the proposed configuration another source to check a hash against before accepting it.

Holders of vote-escrowed $CRV can review and vote on the first proposal, which includes Polygon, Avalanche and Gnosis. The proposal changes the evidence that contracts executing governance decisions on those networks accept about Ethereum state. Curve plans to put the rollout through several proposals, so this vote covers only part of the work needed to change its deployments.

## Two sources check the same block

Curve says reducing dependence on a single source became a priority after the KelpDAO rsETH bridge incident in April. It cites that incident as the reason for the change; it has not disclosed a new exploit of its own bridge infrastructure. The incident is also separate from Curve's [earlier CowSwapBurner fee-theft disclosure](/curve-cowswapburner-fee-theft-disclosure.html).

Chainlink would verify blocks alongside LayerZero, including while LayerZero remains online. Curve explains why it chose that arrangement: “Using Chainlink purely as a backup would help if LayerZero went offline, but it wouldn’t catch an incorrect hash from either provider.” Under the proposed configuration, each provider independently checks the same Ethereum block and reports its hash.

The Chainlink path starts with a CRE workflow reading the requested Ethereum block's hash. That workflow reports the result to Curve's relay contracts, which can send it to other networks through CCIP. The Block Oracle is designed to accept the hash automatically when the Chainlink and LayerZero reports agree. CRE supplies the reading; CCIP carries it between networks.

Requiring both providers to agree on every update would leave the oracle waiting whenever either became unavailable. Curve's proposed 2-of-3 setup adds the Emergency DAO as a third source. If a provider goes offline, or if the providers disagree, the Emergency DAO could participate in confirming the block. The oracle would still require two independent confirmations, so the Emergency DAO could not confirm a block alone.

The sources vary by network. Curve says Gnosis would normally obtain its confirmations from Chainlink and the Gnosis bridge. On Fraxtal, the sources are LayerZero and Fraxtal's own record of Ethereum blocks. Curve attributes these differences to the networks covered by LayerZero and CCIP. The proposed rollout retains those network-specific sources instead of replacing every native bridge with the same pair of providers.

## What the hash lets a contract verify

Curve's [original Block Oracle description](https://news.curve.finance/curve-block-oracle/) separates transport from proof verification. A bridge transports the block hash. Keepers or users then submit Merkle-Patricia-Trie storage proofs on the destination network, allowing applications to retrieve and verify the relevant Ethereum storage. The description gives governance actions and stablecoin price information as examples of data applications can verify this way.

The [storage-proofs repository](https://github.com/curvefi/storage-proofs) explains how those checks connect. An Ethereum block header contains the state root, which commits to the trie containing accounts and storage. Given the block hash, a verifier can check the state root. A storage proof supplies the path needed to establish the requested data against that root. The relay delivers the hash that anchors the check; the proof establishes the data.

Someone other than a designated bridge operator can relay a DAO decision under this design. Curve says contracts receiving the decision can verify what Ethereum governance approved as long as they have the correct Ethereum block hash. The additional confirmations check the source of that hash. Storage-proof verification still establishes the contents of the approved decision that the destination contract receives.

Curve also describes how this separation can help repair a bridge integration after a network upgrade breaks it. The DAO could approve a repair on Ethereum, and anyone could relay that decision to the affected network. Delivering the fix would not depend on the broken bridge itself. The governance design provides a way to recover from that failure, while leaving bridge integrations exposed to failures during network upgrades.

Permissionless proof submission still requires someone to supply proofs. The storage-proofs documentation distinguishes safety from liveness: the verifier checks the proof, so it need not trust the prover to provide genuine data. The prover must, however, remain online to deliver updates promptly. In the repository's savings-token pricing example, an offline prover can leave the system without an accurate $scrvUSD price. Adding independent hash sources leaves that requirement in place.

## Integration boundaries and the pending rollout

Curve publishes the [Chainlink Vyper module](https://github.com/curvefi/Chainlink-vyper) as a standalone package for CRE and CCIP integration. Its documentation says the modules authenticate the source only. Consuming contracts remain responsible for payload validity, freshness, replay protection and ordering, including when CCIP messages execute out of order. Those contracts must perform their own checks alongside the block-confirmation mechanism; source authentication covers only part of the integration.

The repository gives specific deployment checks. Production consumers should retain the report handler's default strict mode. Disabling it for testing without a configured workflow identity accepts any workflow delivered by the forwarder. Unknown workflows return an empty registry struct rather than reverting. Developers must reject an empty workflow ID before setting the expected ID: a zero value disables the check instead of rejecting all reports. Receive handlers must also call the module's authentication routines before decoding or acting on a payload. The documentation describes integration requirements and failure modes; it does not establish that Curve's deployed contracts use those configurations.

The module's security documentation limits its ChainSecurity audit claim to a specified code commit and explicitly excludes later changes. The stated audit scope therefore covers that version of the code, without extending the same claim to subsequent changes or every integration built with the module.

Curve identifies the first proposal and its covered networks, with further proposals still to come before voters. The announcement supplies no completed result for the full migration.
