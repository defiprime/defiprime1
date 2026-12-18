---
layout: blog
title: "Byzanlink raises $4.7 million seed for owner-directed execution"
url: /byzanlink-47m-seed-agentic-execution.html
h1title: "Byzanlink raises $4.7 million seed for owner-directed execution"
pagetitle: "Byzanlink raises $4.7 million for onchain execution"
metadescription: "Byzanlink's seed round funds owner-directed execution. Its existing Base stock interface and RWA vault terms show how trading and redemptions work."
category: blog
featured-image: /images/blog/byzanlink-47m-seed-agentic-execution-ogp.png
intro: "Byzanlink raised $4.7 million to develop owner-directed onchain execution alongside its existing tokenized-asset marketplace."
author: sawinyh
tags: ["News"]
date: 2026-12-18T12:25:12+00:00
---

On December 17, Byzanlink [announced a $4.7 million seed round](https://byzanlink.substack.com/p/byzanlink-raises-47m-seed), bringing its total funding to $6 million. MH Ventures, Moonhill Capital and Smart IT Frame backed the round alongside strategic angel investors and family offices across the United States and MENA.

The company plans to spend the funding on agentic execution and infrastructure for owner-directed onchain capital markets. Under its stated model, asset owners set portfolio rules, permissions and limits, and execution follows those instructions. Byzanlink already has a marketplace for tokenized stocks on Base and infrastructure for real-world-asset vaults.

Founder and CEO Anbu Kannappan described the model in the announcement: “The owner sets the rules and execution follows them. This funding helps us bring that vision to onchain capital markets faster.” The release also names earlier backing from Outlier Ventures, Sensei Capital and NTDP Saudi, plus support through Outlier Ventures' accelerator programmes and Tenity's XRPL Accelerator.

## What users can trade today

Byzanlink's [marketplace documentation](https://docs.byzanlink.com/byzanlink-rwa-markets/overview) describes access to tokenized US stocks on Base and RWA strategies packaged in vaults. The stock trading interface shows the controls users have today. Each purchase involves a funding token, a slippage limit, a reference price and a wallet signature.

On the [Anthropic token page](https://markets.byzanlink.com/stocks/ANTc), Byzanlink describes $ANTc as a token held in a wallet that tracks the price of Anthropic shares against an issuer reference price. The page says the token is not the underlying share. It displays holdings in shares using the issuer's multiplier, which adjusts for dividends. These descriptions come from the interface; they are not independent verification of the issuer's backing.

To buy through that page, a user enters a $USDC amount and a maximum slippage tolerance. Byzanlink says it routes the order to the best onchain price within a safe range of the reference price. The user signs a $USDC permit, or approves $USDC when using a smart wallet, and confirms the transaction. If the price moves beyond the chosen limit, the transaction reverts. The purchase funds remain in the wallet.

The reference-price constraint changes with market hours. The page says onchain trading runs around the clock, but the reference price updates only during US market hours. Outside those hours, maximum order sizes are lower and onchain prices can diverge from the last official price. A trader buying after the underlying market closes faces a smaller order limit while trading against a reference price that may be stale.

Route fees are included in the quoted price. Before confirmation, the quote shows the minimum token amount the buyer will receive. Base network fees are additional. The page tells buyers to have a Base wallet funded with $USDC for the purchase and some $ETH for gas. It also notes that access can depend on jurisdiction.

## Vault settlement follows the underlying strategy

The company's [Earn documentation](https://docs.byzanlink.com/byzanlink-rwa-markets/earn) describes how its RWA yield vaults work. Each vault packages a particular strategy behind standardized deposit and redemption interfaces. It keeps its own liquidity, settlement and operating requirements. Partners configure those parameters without having to build a custom vault system for every strategy they offer.

The supported models include ERC-4626-compatible vault interactions and ERC-7540-style request-based flows. Synchronous vaults serve strategies that can process transactions immediately. Asynchronous vaults support strategies that need settlement windows or batching. How the underlying assets settle determines the choice of vault model. Users can encounter different redemption schedules across vaults even when the deposit and redemption interfaces are the same.

Partners can also deploy a branded frontend through the white-label offering. Developers get documented deposit and redemption interfaces, along with vault metadata describing the mechanics and constraints of each strategy. Integrators can use that metadata to distinguish the conditions attached to individual strategies while working with the same general interface across vault products.

Byzanlink's [terms of use](https://docs.byzanlink.com/legal/terms-of-use) leave redemption timing subject to the relevant contracts and strategies. Redemption requests and settlement may depend on available liquidity, protocol constraints, third-party actions or blockchain conditions. Any timing estimate shown to a user is indicative, not guaranteed. An instruction to execute still has to go through the vault's own settlement process.

The terms also allow Byzanlink to receive a performance fee on net yield from the relevant product. The fee is deducted automatically from redemption proceeds under that product's terms. The clause gives no universal fee rate for the marketplace. The applicable product terms determine the charge on a position when it is redeemed.

## Access controls remain part of the product

Byzanlink describes its products as non-custodial and says it cannot access users' private keys, seed phrases or wallets. Its terms separately identify vaults, strategies, adapters and RWA exposures as services that may come from independent third parties. Under those terms, Byzanlink provides the interface, while the underlying investment exposure may come from another provider.

Self-custody comes with compliance restrictions on both the interface and vault tokens. The eligibility provisions include the United States among jurisdictions where interface use may be ineligible and classify affected users as restricted persons. The product runs on a public chain, but the terms restrict who can use the interface to access it.

The terms also say vault tokens may be frozen if a wallet that previously deposited is later reclassified as suspicious. They describe Byzanlink as having limited administrative privileges related to the contract code responsible for freezing assets associated with those wallets. That freezing provision applies alongside the company's statement that it does not hold users' private keys.

The funding announcement gives no rollout date for the new agentic execution capabilities. It names owner-defined rules, permissions and limits as the intended model, but does not specify how those controls will be implemented.
