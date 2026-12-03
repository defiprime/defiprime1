---
layout: blog
title: "Titan launches Backpack equity trading through Sunrise RFQ"
url: /titan-equities-backpack-sunrise-rfq.html
h1title: "Titan launches Backpack equity trading through Sunrise RFQ"
pagetitle: "Titan launches Backpack equity trading through Sunrise RFQ"
metadescription: "Titan adds Sunrise RFQ quotes for Backpack stocks and ETFs, with weekday liquidity and a separate solver fill for purchases."
category: blog
featured-image: /images/blog/titan-equities-backpack-sunrise-rfq-ogp.png
intro: "Titan Equities brings Backpack tokenized stocks and ETFs to its Solana routing service through Sunrise quotes."
author: sawinyh
tags: ["News"]
date: 2026-12-03T09:25:54+00:00
---

Titan launched Titan Equities on December 3, bringing Backpack Securities tokenized stocks and ETFs to Titan Swap, Titan Pro and partners using the Titan API. The [announcement](https://x.com/Titan_Exchange/status/2128308560073494891) says the Solana meta-aggregator now compares quotes delivered through Sunrise with its existing onchain routes on each trade.

Supported names include $ANT, $NVDA, $SPY, $QQQ, $SPCX and $MU. Titan also extended its Limit, DCA, Slice and Conditional orders to Backpack-issued stocks. According to Titan, existing API partners can enable the product without integrating each liquidity source separately.

## RFQ liquidity joins the route comparison

Sunrise connects Titan to request-for-quote market makers, proprietary automated market makers and onchain liquidity. Market makers quote the full order upfront against the underlying market. Backpack Securities mints tokens on purchases and supports redemption on sales. That gives the route access to inventory beyond the tokens already sitting in onchain pools.

Titan states its selection rule directly: “When onchain pools beat the RFQ, you get the pools. When the RFQ beats the onchain pools, you get the RFQ.” The RFQ service runs 23/5. On weekends, Titan automatically routes trades across onchain liquidity, with execution depending on the pools available then.

The assets already trade through other Solana applications. Defiprime previously covered [JTX's tokenized equities launch with Backpack and Ondo quotes](/jtx-tokenized-equities.html). Titan adds another execution venue, bringing Sunrise quotes into its own route comparison and making its order products available for these stocks.

Titan published a comparison with the best onchain-only route using $100K buy-and-sell round trips across four heavily traded names. It reported round-trip costs of about 0.3% or less for each name through Titan Equities, with savings of more than 4% on Backpack's $SPY. Those figures are Titan's own benchmark results. This report did not independently reproduce them, and they are not a fixed price schedule for future trades.

The [execution documentation](https://titan-exchange.gitbook.io/titan/developer-doc/~/revisions/FvUm8PwlrP8AlZ53rxlu/titan-rfq-api/execute-a-trade) sets out fees for each quote. The platform charges its fee in the input asset: $USDC on a purchase and the stock token on a sale. Quoted output is already net of that fee, which apps must display before the user signs. The quoted output is an estimate; the minimum output sets the slippage floor.

## A buy opens an order before the stock arrives

The [RFQ overview](https://titan-exchange.gitbook.io/titan/developer-doc/~/revisions/FvUm8PwlrP8AlZ53rxlu/titan-rfq-api/overview) specifies trading against $USDC on Solana. A sale settles in one transaction. A purchase takes two. The user first locks $USDC in an order, then Sunrise's solver delivers the stock token in a separate transaction. The initial submission returns when the order opens, before the purchase has necessarily filled.

A buy normally returns a pending outcome in the API response. The application must then track the fill separately. A completed submission can also report a partial fill or an unfilled order. With a partial fill, the unused input returns to the user. An unfilled outcome means the order was cancelled or refunded and nothing traded.

Titan's [order-tracking guide](https://titan-exchange.gitbook.io/titan/developer-doc/~/revisions/FvUm8PwlrP8AlZ53rxlu/titan-rfq-api/track-orders) describes what happens when the solver fails to deliver. The order can stay open with the user's $USDC locked. Cancellation returns the funds to the wallet, and an unfilled buy pays no fee. Titan directs users whose orders stay open to contact it with the order identifier.

Integrations must reconcile trades using the amount actually delivered, not the amount originally quoted. Under the documented API model, order status sourced from Sunrise is authoritative. A status sourced from Titan is provisional while Sunrise has not yet listed the order. The integration should query that order again.

Order history is keyed to the wallet, not the partner API key, so it can include trades placed through other applications. Those records show status, amounts delivered and returned, and transaction hashes. They omit fields such as the original quoted amount, asset identifier and submission time. Applications displaying wallet history must handle these less detailed records alongside the orders placed through their own service.

## Integration changes extend beyond enabling a route

Partners must request an API key from Titan. Every API request carries the key as a Bearer token, with only the health endpoint exempt from authentication. The documented trade flow begins with a soft quote, followed by a wallet-specific firm quote and transaction. The user then signs, and the transaction is submitted through Sunrise. The firm quote is short-lived. Titan tells builders to request it only when the user is ready to sign and to obtain a new quote if it expires before submission.

A token's presence in the supported-asset catalogue does not mean it is currently tradeable. Titan warns that a quote request will fail when a listed token is unavailable for trading. The asset-detail endpoint can return stock fundamentals, including earnings and dividends, but any fundamentals field can be missing. Integrations must check quote availability separately from whether the catalogue lists the asset.

The user must sign the returned transaction unchanged. Adding a priority-fee instruction, memo or any other instruction causes the submission endpoint to reject it. Sunrise constructs the transaction. Integrator fees and fee sponsorship are unsupported for these assets, so users must pay their own $SOL fees.

An uncertain submission requires a different response from an expired quote. Titan documents safe resubmission of the same request body without trading twice. If Sunrise has not answered and the transaction may already have been sent, the integration should resend that body to learn the result. It should not request another trade. The same instruction applies when the application has a network timeout. Once a buy returns pending, the application should stop resubmitting and track the fill.

The order-tracking guide gives no fixed deadline for cancelling a buy that remains open. Its stated recovery path is to contact Titan with the order identifier while the purchase funds remain locked.
