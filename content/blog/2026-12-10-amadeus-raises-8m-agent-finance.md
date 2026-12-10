---
layout: blog
title: "Amadeus raises $8M for agent finance infrastructure"
url: /amadeus-raises-8m-agent-finance.html
h1title: "Amadeus raises $8M for agent finance infrastructure"
pagetitle: "Amadeus raises $8M for agent finance infrastructure"
metadescription: "Amadeus disclosed $8M in funding for agent finance. AMA Hub docs detail live perps, trading permissions and limits on confidential execution."
category: blog
featured-image: /images/blog/amadeus-raises-8m-agent-finance-ogp.png
intro: "Amadeus announced $8M in funding for agent finance infrastructure, with AMA Hub already routing trades and its documentation spelling out limits on agent authority."
author: sawinyh
tags: ["News"]
date: 2026-12-10T07:24:31+00:00
---

Amadeus Protocol [announced $8M in pre-seed and seed funding](https://x.com/ama_protocol/status/2130670769139331341) on December 9, 2026, for infrastructure that lets software agents execute financial strategies privately. Its AMA Hub application already provides access to perpetual futures and multichain trades. Permissions depend on whether a user signs each action or authorizes an agent to act.

A [second operator statement](https://x.com/ama_protocol/status/2130748823618388391) named Fundamental Labs, Figment Capital and Lyrik Ventures as supporters, and CodeCraft Capital as a key stakeholder. The funding amount covers both stages. The statement does not say how much each named firm contributed.

Amadeus reported 670K daily active users, 380M+ onchain transactions, 5M+ agents created and $133M+ in agentic volume. These are the operator's figures and have not been independently verified. The announcement places that activity before the $AMA token launch and says perpetuals and lending for agents are live. The product documentation sets out the limits on how users trade and which agents run confidentially.

## Live trading runs through external venues

[AMA Hub's documentation](https://docs.ama.one/amahub/) names Bitte ServiceCo (BVI) Ltd. in Road Town, Tortola, as its operator. Users can trade across chains, ask a chat agent to prepare transactions, and create or publish agents. Trades use the user's own wallet or a key approved for the purpose, such as a Hyperliquid trading key. The documentation marks its product status as checked on December 9.

[Perpetual futures](https://docs.ama.one/amahub/trading/) use Hyperliquid by default. The chat agent, Wolfie, can also open and close positions and set stops on GMX and Ostium. A first-time Hyperliquid user signs separate approvals for a trading key and AMA Hub's builder fee. The key stays in the browser and is valid for 30 days. It can trade but cannot withdraw. Subsequent orders use that key without another wallet prompt.

AMA Hub charges 0.031% on every Hyperliquid order, including closes, stops and take-profits, on top of Hyperliquid's own fee. Its documentation restricts opening or increasing positions in the United States, United Kingdom, Ontario and other listed jurisdictions, as well as access over Tor. It says closing, cancelling, stops and withdrawals remain available everywhere.

For spot and cross-chain swaps, AMA Hub asks Relay first and uses its route when the service answers in good health. Other aggregators and exchanges, including LI.FI, CoW, Jupiter and Uniswap, serve as fallbacks. Below $1,000, AMA Hub asks fallback providers sequentially. From $1,000, it compares their routes. This routing policy is already part of the trading product the funding supports.

The signing requirements also differ between automated orders. CoW limit and stop orders can fill after the initial signature. Other orders, including each recurring DCA purchase, return as a card for the user to sign when due. The Automations page does not yet offer orders that execute with the browser closed and no signature. A deployed agent can trade autonomously within separately signed asset, chain, per-action and daily limits.

## Private machines are not all attested machines

The [agent documentation](https://docs.ama.one/amahub/agents/) distinguishes private virtual machines from trusted execution environments. Most agents run in private VMs controlled by their owners, with no published attestation. A few run in confidential VMs on AMD SEV-SNP hardware, where remote attestation checks the code. As of December 9, the documentation identifies one published agent, Perp Bot, as running in a TEE.

In ordinary chat, Wolfie prepares a card for a swap, perpetual order, DCA plan, stake or new agent. The user signs the card. Wolfie does not sign on the user's behalf. Through AMA Hub's MCP interface, AI tools can instead request quotes, swaps and perpetual orders under an owner's mandate. The owner specifies caps, assets, chains and expiry in that mandate before creating a key on the Spending page.

The owner's executor agent signs each trade within those limits. According to the documentation, the MCP key cannot transfer assets, withdraw or approve other spenders. The [service terms](https://amahub.ama.one/terms) warn that a trading key without withdrawal rights can still expose an account to substantial trading losses.

The terms treat hosted agent credentials separately from an externally controlled wallet. An authorized runtime and its secret-management service may receive, store and use credentials to perform tasks. The operator tells users to limit agent authority and asset exposure to the intended activity. Disconnecting a wallet, deleting an application or removing a local trading key may leave venue or onchain permissions intact. Users need to verify revocation in the system that granted the authority.

## Product status still has qualifications

The native Amadeus chain and the multichain trading application have different feature boundaries. The [protocol overview](https://docs.ama.one/) lists native RISC-V smart contracts as testnet-only. The [token documentation](https://docs.ama.one/tokens-and-emissions/) says staking vaults have paid no yield since epoch 937 and that creating vaults in node 1.6.7 is enabled only on testnet. Those native features are not fully open on mainnet just because the trading interface is live.

The funding announcement and trading documentation also give different accounts of copy trading. The announcement puts copy trading and strategies next, while the trading docs call copy trading live with one listed strategy on December 9. Under the documented flow, a creator's Base trade becomes a proportionately sized card for each copier to sign. Nothing executes without that signature. Copiers pay the normal trading fee, and creators do not yet receive a share.

The documented copy-trading asset list is limited to $ETH, $WETH, $USDC, $USDT and $DAI on Base. Copy trading is unavailable in the EU and EEA, United Kingdom, United States, sanctioned countries and regions, and over Tor. These eligibility rules differ from the perpetual-futures restrictions. Users must check the rules for each feature separately before enabling it.

The funding statements do not reconcile the different accounts of copy-trading status or specify how the proceeds will be allocated among the product's features.
