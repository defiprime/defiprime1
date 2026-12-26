---
layout: blog
title: "zkLink Nova sets January 25 shutdown with withdrawal routes restricted"
url: /zklink-nova-shutdown-withdrawal-deadline.html
h1title: "zkLink Nova sets January 25 shutdown with withdrawal routes restricted"
pagetitle: "zkLink Nova shutdown: January 25 withdrawal deadline"
metadescription: "zkLink Nova will shut down January 25, 2027. Its portal limits withdrawals to selected chains and warns of delays during network recovery."
category: blog
featured-image: /images/blog/zklink-nova-shutdown-withdrawal-deadline-ogp.png
intro: "zkLink Nova has announced a January 25, 2027 shutdown, while its official portal limits withdrawal destinations and warns that processing may take longer during recovery."
author: sawinyh
tags: ["News"]
date: 2026-12-26T06:30:42+00:00
---

On December 25, 2026, zkLink announced that it will shut down the zkLink Nova network on January 25, 2027. The [official sunset announcement](https://x.com/zkLink_Official/status/2136508023095095447) says the network will remain operational until that date and users may continue to initiate withdrawals, but urges them to complete withdrawals before the deadline.

The team cited operational costs and increasing network security threats. Its statement identifies neither a specific exploit nor an amount lost. It also warns users to rely exclusively on official communication channels: “We will never contact users via direct message.”

The [live official portal](https://portal.zklink.io) adds restrictions that the shutdown post does not spell out. Deposits remain closed, and withdrawals are limited to Linea, Arbitrum, Manta, zkSync Era and Scroll. Other destinations remain unavailable. The portal explicitly tells users not to withdraw to those destinations through another app or directly.

## The withdrawal notice is narrower than the announcement

The shutdown announcement says users may “continue to initiate withdrawals normally.” The portal’s recovery notice warns that processing may take longer while network recovery is in progress. Users can continue submitting withdrawals during the remaining operating window, but only through the routes the portal permits. Neither notice promises that every transfer will finish immediately or that every previously connected chain is available.

On the [withdrawal page](https://portal.zklink.io/withdraw), the operator instructs users not to submit a new withdrawal to retry an existing one. It also tells them to keep enough gas on the destination network to claim. Users with a pending transfer need to check the existing withdrawal, even when it appears slow. The page gives no fixed processing duration; it says timing depends on settlement and cross-chain processing.

The project’s [bridge documentation](https://docs.zklink.io/developer/tools/bridges.md) identifies portal.zklink.io as the mainnet bridge and lists a separate testnet bridge. That page also lists third-party bridges. The current portal notice expressly rules out using another app to reach an unavailable destination. Users exiting during the wind-down must follow the live withdrawal restrictions, including when the older documentation lists a bridge integration for their destination.

The date in the announcement is the network’s sunset date. The team has not published a last-minute submission cutoff with a specified time zone. Its request is to complete withdrawals before the deadline. Neither the announcement nor the withdrawal page supplies a separate final claim date or a guaranteed interval between submitting a withdrawal and receiving funds.

## What a Nova withdrawal has to settle

Nova’s [documentation](https://docs.zklink.io) describes assets being locked in contracts on their source chains and entering Nova through a canonical rollup bridge. Applications on Nova can then use assets originating from multiple connected networks. This architecture leaves an exit dependent on the bridge and settlement path, as well as the balance a user sees on Nova.

The [documented transaction lifecycle](https://docs.zklink.io/architecture/transaction-life-cycle.md) separates execution from settlement. The sequencer monitors connected networks, orders transactions, maintains Nova’s state and executes blocks. Execution and the resulting state update give a transaction soft finality. Transactions from multiple blocks are then grouped into batches for proof generation and on-chain settlement.

The documentation designates Linea as the primary chain. Its rollup contract receives the proof and a data commitment containing compressed transaction data and the state root. The contract verifies the proof before cross-chain synchronization proceeds. The documentation describes the settlement process; it gives no measurement of the current withdrawal queue.

The synchronization step checks transaction data across the connected networks. Sync hashes travel through Ethereum’s canonical rollup bridges to the primary chain, where they are checked against the transactions relayed by the sequencer. After proof verification and the consistency check succeed, confirmation is sent back to the other networks. The documentation places withdrawal approval after that settlement sequence.

The [primary-chain contract guide](https://docs.zklink.io/architecture/settlement-layer/in-detail-contract-system-on-primary-chain.md) assigns different parts of this work to facets of a diamond proxy. The mailbox handles interfaces for deposits and withdrawals; the executor handles committing, proving and executing batches; getters expose network state. A governance contract owns the proxy and can upgrade its facets, while a validator timelock controls batch operations.

The [official address registry](https://docs.zklink.io/developer/useful-addresses.md) identifies the Linea proxy used for a pinned deployment check. A direct public-RPC reading at Linea block 32995301 returned nonempty bytecode. That check confirms deployment only. No withdrawal receipt, current reserve balance or recent batch progression was verified for this article.

## Merged balances still have source-chain assets behind them

Nova’s [token-merge documentation](https://docs.zklink.io/key-concepts/token-merge.md) explains why an asset’s name alone does not identify its exit path. Ether deposited from different connected networks is merged on Nova. For ERC-20 assets, tokens representing the same asset on different chains have different contract addresses, so the system uses a merge contract to combine eligible source tokens into a common token.

The documented example is $USDC arriving from Ethereum and Arbitrum as separate source tokens before merging. Users lock source tokens in the merge contract and receive an equivalent amount of merged tokens. In the reverse direction, burning merged tokens returns an equivalent amount of available source tokens. The documentation says merged tokens are automatically unwrapped when users withdraw to host chains.

Redemption depends on which source tokens are available. The same documentation sets a maximum amount of each source token that can be merged. Governance can lock a source token against further merging, and the merge contract is upgradeable. The documentation leaves the current status of individual tokens unverified, including whether a token is capped, locked or available for redemption on every destination.

The shutdown statement does not explain what happens to unclaimed withdrawals after January 25, 2027. The portal gives neither a timetable for restoring the unavailable destinations nor a fixed completion time for withdrawals already in recovery.
