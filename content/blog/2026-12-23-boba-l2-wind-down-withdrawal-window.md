---
layout: blog
title: "Boba to wind down its L2, gives users 60 days to withdraw"
url: /boba-l2-wind-down-withdrawal-window.html
h1title: "Boba to wind down its L2, gives users 60 days to withdraw"
pagetitle: "Boba L2 wind-down opens 60-day withdrawal window"
metadescription: "Boba will wind down its Ethereum L2 and gives users 60 days to unstake and withdraw. Hybrid Compute moves to Base; BOBA on Ethereum and BNB is unaffected."
category: blog
featured-image: /images/blog/boba-l2-wind-down-withdrawal-window-ogp.png
intro: "Boba is winding down its Ethereum rollup and asking users to unstake and withdraw while it redirects Hybrid Compute toward Base."
author: sawinyh
tags: ["News"]
date: 2026-12-23T09:30:53+00:00
---

Boba Network said on December 22, 2026, that it will wind down its Ethereum layer-two network, giving users 60 days to unstake and withdraw back to Ethereum. The team will redeploy its Hybrid Compute infrastructure starting with Base and says $BOBA on Ethereum and Binance Smart Chain is unaffected.

The [announcement](https://x.com/bobanetwork/status/2135475377338204470) sets a withdrawal window for assets held on Boba's rollup. Balances already on Ethereum or Binance Smart Chain fall outside that instruction. Users must unstake and withdraw to Ethereum; the statement announces no automatic migration of their balances to Base.

Boba acknowledged the change in direction: “We weren't exactly right about the standalone L2 thesis, but we were right about the engine of the Boba Network: Hybrid Compute.” The team plans to concentrate engineering on applications, including its own prediction-market product, instead of keeping that technology inside a standalone rollup.

## The exit is from the rollup

Boba's [network documentation](https://docs.boba.network) describes the chain as an Ethereum optimistic rollup compatible with EVM tools. Its [bridging guide](https://docs.boba.network/basics/bridging/index) explains how assets move between the networks. Boba is connected to Ethereum but is a separate blockchain. Moving an asset between them requires a bridge, not an ordinary transfer between accounts on the same network.

The [standard bridge documentation](https://docs.boba.network/basics/bridging/standard-bridge) describes how the bridge accounts for those assets. An ERC20 deposit locks the token on Ethereum and mints an equivalent representation on Boba. A withdrawal burns the representation on Boba to release funds locked on Ethereum. The bridge also supports $ETH. The documentation describes these mechanics; it provides no reading of the bridge's current reserves or withdrawal capacity.

The standard bridge has contracts on both networks. Its withdrawal section names `withdraw` and `withdrawTo` as the methods for initiating ERC20 exits through the Boba-side contract. The guide is developer documentation with transaction examples for using the bridge. It is not a shutdown-specific checklist for unstaking and exiting a position. Boba's announcement gives users the instruction to unstake but does not identify individual staking contracts or supply a step-by-step exit procedure for each position.

The standard bridge supports a one-to-many mapping between an Ethereum token and representations on Boba, according to the documentation. The curated Boba token list uses a one-to-one mapping. Selecting the documented bridge pairing requires the pair of token contracts: a token's name alone is insufficient to identify which representation to use.

The withdrawal window covers both unstaking and withdrawal. Boba has not supplied an exact closing timestamp or said whether initiating an exit before that point is sufficient. The announcement gives no separate timetable for the end of sequencer operation, bridge interfaces or support for unfinished withdrawals. The general bridge examples supply none of those shutdown details.

## Bridge routes and transaction fees

Boba documents another route, [Light Bridge](https://docs.boba.network/basics/bridging/light-bridge), with a different transaction flow. A user deposits funds into its smart contract, which emits an `AssetReceived` event. A backend service then calls a contract on the destination network to distribute the funds. Completion on the receiving chain depends on that backend step in the documented process.

The same guide describes Light Bridge as serving whitelisted asset directions and directs users to the Light Bridge tab in Boba Hub. It documents the interface and mechanism without committing to keep every listed route available throughout the withdrawal window. The shutdown announcement neither designates Light Bridge as the required exit route nor gives it a separate service deadline.

Boba charges for both work on the rollup and data storage on Ethereum. The [fee guide](https://docs.boba.network/fees/fee-scheme) divides the transaction charge into execution on the rollup and an estimated cost of storing transaction metadata on Ethereum. These fees are separate from the amount of the asset a user withdraws through the bridge. The wind-down statement supplies no current fee quote or guaranteed cost for completing an exit.

Before the Anchorage update, Boba offered payment of transaction fees in $BOBA instead of $ETH. The fee guide records that the core network stopped providing that option after the update and assigns the functionality to an account-abstraction framework. A user holding $BOBA still needs to check how to pay the fees for a particular transaction.

## The token stays on Ethereum and Binance Smart Chain

The team's assurance about $BOBA on Ethereum and Binance Smart Chain covers balances outside the rollup being closed. Boba's [Ethereum-to-alternative-L1 token bridge](https://docs.boba.network/basics/bridging/boba-token-bridge) locks $BOBA on Ethereum to mint an equivalent representation on the destination chain. The bridging overview identifies LayerZero as the connection between Ethereum and Binance Smart Chain. That token bridge is separate from the standard bridge connecting Ethereum and Boba.

The announced move to Base concerns Hybrid Compute infrastructure. Boba has not announced a token conversion, a replacement asset or a migration ratio, and the statement supplies no new token contract for Base. Its assurance about existing token balances names Ethereum and Binance Smart Chain, while its withdrawal instruction applies to users of the rollup.

Boba's [Hybrid Compute guide](https://docs.boba.network/hc/index) describes technology built on account abstraction that lets smart contracts interact with external services. Contracts can make API calls, access data and perform computation off-chain, then use the results on-chain. The team says it will redeploy that capability on networks where users already are, starting with Base.

Boba plans to use that engine in its own flagship prediction-market application. The team's stated objective is to make those markets more efficient. The announcement gives no product mechanism, launch date or live application; the prediction-market product remains a future release while rollup users have been instructed to exit.

Boba has yet to publish an exact cutoff timestamp or a shutdown-specific unstaking procedure in its statement.
