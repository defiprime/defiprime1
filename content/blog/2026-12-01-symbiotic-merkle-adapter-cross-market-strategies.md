---
layout: blog
title: "Symbiotic launches Merkle Adapter for cross-market vault strategies"
url: /symbiotic-merkle-adapter-cross-market-strategies.html
h1title: "Symbiotic launches Merkle Adapter for cross-market vault strategies"
pagetitle: "Symbiotic launches Merkle Adapter for cross-market strategies"
metadescription: "Symbiotic's Merkle Adapter adds carry and leveraged strategies to vaults, with permissioned execution, Chainlink valuation and Liquid Lane exits."
category: blog
featured-image: /images/blog/symbiotic-merkle-adapter-cross-market-strategies-ogp.png
intro: "Symbiotic has launched the Merkle Adapter, letting vault curators combine borrowing, tokenized credit and lending across markets under onchain execution rules."
author: sawinyh
tags: ["DeFi", "News"]
date: 2026-12-01T13:25:53+00:00
---

Symbiotic launched its [Merkle Adapter](https://resources.symbiotic.fi/introducing-the-merkle-adapter) on December 1, 2026, allowing vault curators to combine lending, borrowing and tokenized-asset investments in a single strategy. The product is available to curators and builders. Symbiotic names Keyrock, Noon, Kamui, Lagoon and Iris Credit among its first adopters.

Until now, Symbiotic says, each allocation performed a dedicated job, such as lending, supporting an application or funding redemptions. The new adapter lets a curator combine those activities with deposited capital and move positions between markets. Curators can unwind tokenized-asset positions through Liquid Lane, Symbiotic's liquidity service for those assets.

Symbiotic says Bailsec and Sherlock audited the adapter. Existing curators can add strategies to the vaults they already manage, while new curators can bring their own strategy. The Symbiotic Curator UI provides templates for supported protocols and lets curators execute their strategies.

## Borrowing and execution within a defined mandate

A vault allocates capital to the adapter, and a linked account executes the strategy across DeFi and tokenized-asset markets. In Symbiotic's carry example, that account posts collateral, borrows stablecoins and uses the borrowed funds to buy yield-bearing tokenized credit. The return comes from the difference between the fund's yield and the cost of borrowing.

Curators can also use the adapter for leveraged positions. The account reuses purchased assets as collateral, then borrows against them to buy more. The curator sets the limits on that exposure. Cross-market lending is a separate option within the same execution system: a strategy can distribute collateral and borrowing across lending markets, then move positions as rates change.

Execution can bundle the supply of collateral, borrowing and a minimum-health-factor check into one transaction. If any step fails, the entire transaction fails, according to the announcement. A curator can make a financing change conditional on the position meeting a specified health requirement when the transaction executes.

The adapter checks each transaction against an onchain list stored as a Merkle root. Permissions apply to individual actions, which can be assigned to particular wallets or bots. A curator can give different executors responsibility for different operations within a permitted strategy, without giving every operator authority over all of them.

Adding new actions requires approval from both the curator and Symbiotic. Separately, Symbiotic says Chainlink values each position, including its debt. That valuation sets deposit and withdrawal prices. The permission checks determine what the account can execute; the valuation accounts for the investments it holds and the borrowing it still owes when users enter or leave the vault.

## The exit is a sale before issuer redemption

In Symbiotic's tokenized-credit carry example, Liquid Lane lets the curator sell the fund position for $USDC, repay the loan and release the collateral. The curator exits through a sale instead of waiting for the fund issuer to process a redemption. Symbiotic contrasts that route with credit funds that can take weeks to redeem.

The [Liquid Lane settlement documentation](https://docs.symbiotic.fi/liquid-lane/how-it-works.md) describes where the money for that sale comes from. A market maker establishes a Symbiotic vault funded with $USDC and can allocate unused collateral to a DeFi strategy. A separate market-maker contract handles trade execution and the redemption flow. The market maker's vault supplies the capital used to buy the asset.

An asset manager requests a swap through a frontend or request-for-quote system. The market maker receives the request through the RFQ API and can bid by signing an order and submitting it to the backend. The market-maker contract then pulls the required $USDC from the vault. It receives the tokenized asset and releases payment to the seller atomically.

The purchased asset stays in the market-maker contract. According to the documentation, the market maker can take it into its own portfolio and assume the duration risk, or redeem it with the issuer while the asset continues earning its intrinsic yield. The seller receives payment before issuer settlement because the market maker takes the asset and its remaining holding period.

The Merkle announcement also describes curators buying assets from holders seeking an exit. A curator can use spare capital to purchase those tokenized assets at a discount, then redeem them with the issuer. Liquid Lane can serve as a strategy's sale route or as a place to put capital that the curator has not allocated elsewhere.

Symbiotic puts the combined assets under management of Liquid Lane-supported tokenized assets at approximately $2.06 billion. It names funds from Janus Henderson and New York Life Investment Management issued through Centrifuge, alongside relationships with Fasanara Capital and Amber Group. The figure measures the supported assets' AUM. It is not a measure of deposits in the new adapter or of liquidity available to meet immediate sales.

## Bitcoin exposure stays, while the vault takes credit exposure

Symbiotic presents Bitcoin as collateral for these strategies. Depositors retain their Bitcoin exposure while the account borrows stablecoins and invests them in tokenized credit. A vault's mandate can include credit carry and Liquid Lane liquidity provision, with leveraged exposure where the curator's risk budget permits it. The additional return brings borrowing and exposure to the selected credit assets into the vault.

The protocol's [risk documentation](https://docs.symbiotic.fi/get-started/resources/risks.md) tells allocators to assess the complete strategy, including liquidity constraints, smart-contract risk and issuer-specific risks in tokenized assets. Vaults that accept the same collateral can allocate to different applications and external protocols. Curators must review administrative permissions, adapter configurations and operating limits. The documentation recommends multisigs for managing those permissions.

Each curator also sets the vault's strategy, fee structure and access controls, according to the [vault documentation](https://docs.symbiotic.fi/get-started/what/components/vaults.md). Withdrawals use idle collateral first. When that is insufficient, the vault asks the Universal Delegator to retrieve capital from adapters under their respective withdrawal mechanisms. An instant sale of a supported tokenized asset is one part of that process; it does not give every vault the same withdrawal terms.

The launch announcement gives no common borrowing limit, minimum health factor or target return for Merkle strategies. Those parameters remain questions for the curator and the particular vault receiving deposits.
