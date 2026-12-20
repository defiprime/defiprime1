---
layout: blog
title: "USD.AI moves cross-chain transfers to Chainlink CCIP"
url: /usd-ai-migrates-cross-chain-transfers-to-ccip.html
h1title: "USD.AI moves cross-chain transfers to Chainlink CCIP"
pagetitle: "USD.AI moves cross-chain transfers to Chainlink CCIP"
metadescription: "USD.AI is replacing LayerZero with Chainlink CCIP across its tokens, with year-end completion expected and no per-chain cutover dates published."
category: blog
featured-image: /images/blog/usd-ai-migrates-cross-chain-transfers-to-ccip-ogp.png
intro: "USD.AI is replacing LayerZero with Chainlink CCIP for cross-chain transfers while retaining the credit and withdrawal terms of its underlying products."
author: sawinyh
tags: ["News"]
date: 2026-12-20T08:22:53+00:00
---

On December 18, 2026, USD.AI [announced a move to Chainlink CCIP](https://usd.ai/blog/usdai-chainlink-ccip-cross-chain-infrastructure) as its exclusive cross-chain infrastructure, replacing LayerZero for an asset set it values at more than $1 billion. The release names $USDai, $sUSDai and $CHIP, and says the change follows a security review.

The rollout covers Arc, Base, Ethereum, Plasma and Solana. The announcement opens by saying USD.AI has upgraded and deprecated LayerZero, but its migration section says completion is expected this year. It gives no individual network cutover dates or contract addresses. USD.AI has confirmed its choice of provider; the release leaves the execution schedule open.

## What changes in cross-chain transfers

USD.AI says it is moving $USDai and $sUSDai transfers to CCIP and adopting the Cross-Chain Token standard, or CCT, for a single canonical token on each supported network. The announcement includes $CHIP in the overall asset scope, without giving that token a separate migration schedule.

Chainlink already supplies USD.AI's pricing infrastructure. According to the release, its Data Feeds and Data Streams have been in production since launch. They value collateral, compute health factors and supply prices for the protocol's assets. USD.AI also reports that its lending operation has originated more than $601 million in GPU-backed loans. That figure measures cumulative lending, separate from the asset value cited for the migration.

USD.AI bases its choice partly on the node operators securing each CCIP lane. The release describes a minimum of 16 independent, security-reviewed operators spread across organizations, geographies and hosting environments. USD.AI says this baseline reduces reliance on the asset issuer's own configuration choices. It gives those reasons for the switch without publishing a comparative security assessment to support them.

The release also describes issuer-managed rate limits and configurable transfer controls. USD.AI calls them circuit breakers intended to constrain cross-chain flows before an incident spreads. The issuer has published neither its selected limits nor a lane-by-lane control configuration. The available controls are described in the announcement, but the settings that will govern individual transfers remain unspecified.

USD.AI cites CCIP's SOC 2 Type 2 and ISO 27001 certifications from a Big 4 accounting firm as another reason for its choice. The release says those operational controls address the requirements of institutional lenders and credit counterparties. It does not identify the accounting firm.

According to the release, adopting CCT lets USD.AI add custom controls on top of CCIP without putting CCIP-specific code in the token contracts. The stated objective is a canonical version of each asset across supported networks. USD.AI has supplied no new token addresses that users or integrators can compare with the addresses of their existing holdings.

USD.AI also describes programmable transfers that carry assets and instructions in the same cross-chain transaction, a facility a vault or router could use. Other potential uses in the release include lending markets accepting $USDai with Chainlink pricing and venues accepting yield-bearing $sUSDai with its exchange rate reflected in collateral calculations. The announcement names no newly opened lending market or collateral listing alongside those uses.

## The assets retain different credit and exit terms

USD.AI's [Earn product page](https://usd.ai/earn) sets out the terms of the assets being moved. It describes $USDai as a stablecoin backed one-for-one by $PYUSD that pays no yield. Staking it in Earn produces $sUSDai, a share of the lending-and-reserves product. The value of that share reflects the performance of loans and reserves. It gives the holder no ownership of an individual server or loan.

Earn draws its return from interest on active GPU loans, earnings on committed capital held in escrow before hardware installation, and Treasury yield on reserves not yet lent out. The cross-chain announcement changes the transfer infrastructure around those positions, with no announced replacement for the income sources described on the product page.

Cash exits follow a different process from token transfers. Earn accepts withdrawal requests at any time and pays the queue in order from available cash on a fixed 30-day cycle. When cash is insufficient, requests carry into the next cycle. A holder may be able to transfer $sUSDai across a supported network while still waiting for cash redemption under the product's withdrawal terms.

Loan sales through the GPU Loan Exchange, or GLX, return capital to Earn, according to the product page. Those sales lower utilization, the share of capital working in loans, until the capital is deployed again. USD.AI identifies utilization as a driver of returns. The amount of capital earning loan interest remains a separate operating measure from the networks on which the tokens can move.

The announcement describes a financing structure that puts GPUs, customer offtake contracts and revenue accounts into a bankruptcy-remote special-purpose vehicle. Capital stays in escrow until servers are installed, burned in and independently verified. Compute IQ, USD.AI's underwriting system, scores deals against published standards. These financing arrangements govern the credit behind the assets, separately from the messaging infrastructure used to transfer their tokens.

The Earn page says borrowers contribute at least 20% equity before funding. Debt-service coverage is tested against actual collections, and telemetry devices at data centers report server uptime and health. Depositors bear the risks listed on that page: borrower default, collateral depreciation, counterparty failure, enforcement delays, liquidation losses, and smart-contract and operational risk. The bridge provider change leaves that stated risk allocation in place.

The same page describes remedies when borrowers default. A debt-service reserve holds cash or $USDai to cover payments when collections are delayed. Lenders have step-in rights that allow a replacement operator to keep contractual revenues current. For loans with non-investment-grade offtake or on-demand revenue, a residual-value warranty can pay part of a shortfall when servers are sold after default, subject to its terms. A holder exposed to a borrower failure still depends on those underlying financing arrangements for recoveries.

## Completion is still a forecast

The announcement's forward-looking statement explicitly includes migration timing among expectations subject to change. It also cautions that $sUSDai yield depends on deployment levels, borrower performance and market conditions. The release announces no new fixed return or revised redemption timetable with the provider switch.

USD.AI expects to finish the migration this year. It has yet to publish per-chain completion dates, migration contract addresses or instructions stating whether holders must take action.
