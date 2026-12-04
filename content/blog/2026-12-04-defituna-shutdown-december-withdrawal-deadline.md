---
layout: blog
title: "DefiTuna winds down, sets December 31 withdrawal deadline"
url: /defituna-shutdown-december-withdrawal-deadline.html
h1title: "DefiTuna winds down, sets December 31 withdrawal deadline"
pagetitle: "DefiTuna shutdown: December 31 withdrawal deadline"
metadescription: "DefiTuna asks users to close positions, cancel limit orders and withdraw by December 31 at 15:00 UTC after exploits exhausted its operating runway."
category: blog
featured-image: /images/blog/defituna-shutdown-december-withdrawal-deadline-ogp.png
intro: "DefiTuna is winding down and has asked users to close positions, cancel open limit orders and withdraw all funds before its December deadline."
author: sawinyh
tags: ["News", "DEXs", "Lending"]
date: 2026-12-04T08:26:22+00:00
---

DefiTuna announced on December 3, 2026 that it is winding down, asking users to withdraw all funds before December 31 at 15:00 UTC. The Solana protocol's [shutdown statement](https://x.com/DeFiTuna/status/2128573541272424675) tells users to close their positions and cancel open limit orders as part of the exit.

The team said exploits this year drained its lending vaults and that it spent its operating runway compensating affected users. “That left our treasury empty,” it wrote. It attributed the closure to that spending and a tougher environment for DeFi. The compensation and treasury claims are the operator's account; this report has not independently verified repayments or remaining balances.

DefiTuna launched in December 2024 with leveraged liquidity positions on Orca, then built its own Fusion AMM. The original Orca product let LPs borrow from lending vaults and take up to 5x leverage. The team describes orders that sit inside the pool, require no off-chain keepers and earn trading fees when filled. It expanded beyond its original LP offering with lending, auto-compounding, leveraged spot positions and revenue sharing with $TUNA stakers.

The exit request covers those different forms of exposure: “Close your positions, cancel any open limit orders, and withdraw everything from DefiTuna before December 31, 15:00 UTC.” The existing documentation describes separate controls for LP positions, leveraged trades, orders and lending deposits. These are instructions for using the interface, not a test of whether withdrawals currently execute.

## Closing liquidity and leveraged positions

Active LP positions appear at the bottom of the Provide Liquidity page, according to the [position-monitoring documentation](https://docs.defituna.com/dive-into-defituna/provide-liquidity/onboarding/monitoring-opened-lp-positions). Users must connect the wallet that opened the position to see it. Selecting a position brings up its chart, profit and loss, liquidity visualization, liquidation prices and any take-profit or stop-loss levels.

The Close control fully closes an LP position. Its panel also allows a partial reduction through a slider, or a swap into a preferred token. A partial reduction leaves part of the position open; the shutdown instruction calls for closing positions and withdrawing everything. The position's status appears as In Range, Out of Range, Closed or Liquidated, in a separate field that users can inspect alongside its value.

Claim Yield collects accrued liquidity-provision fees. Manual compounding adds those fees to collateral, while auto-compounding reinvests earnings as they accrue. Neither is the full-position close action described in the documentation. The dashboard's Yield field separates pending yield from compounded yield, which appears in brackets.

The same dashboard distinguishes Size from Margin. Size includes margin plus borrowed funds. Margin excludes leverage, uncompounded yield and funding. The profit-and-loss calculation includes collateral gains or losses and yield, then subtracts funding and protocol fees. The Address field links to the position's Solscan SPL token address and associated events, where users can inspect the record behind the displayed position.

Leveraged spot positions have their own Positions section on the Trade page, according to the [spot-position guide](https://docs.defituna.com/dive-into-defituna/trade/onboarding/monitoring-opened-leveraged-spot-positions). Users must connect the wallet that opened the trade to see these positions, too. Selecting an active trade shows its entry price, liquidation price and any take-profit or stop-loss levels on the chart.

The spot Close panel supports full closure or a partial reduction. It shows the amount being withdrawn and the estimated price impact of the trade. Users can adjust slippage through preset or custom settings. The guide recommends routing the swap through Jupiter only when that reduces estimated price impact. Its routing recommendation depends on the execution estimate shown in the close workflow.

## Cancelling orders and withdrawing lending deposits

Limit orders need a separate check. DefiTuna's [order guide](https://docs.defituna.com/dive-into-defituna/trade/onboarding/how-to-set-up-a-limit-order) says a Fusion AMM order is represented by an NFT/SPL token and explicitly warns users not to transfer that token to another wallet or burn it. Orders appear in the Open Orders dashboard, where users can monitor their status.

Users can close an order after it fills or manually before then, the guide says. This is the documented control for cancelling open orders as requested in the shutdown statement. The deadline covers both cancelling orders and withdrawing funds. The statement does not tell users to dispose of the tokens representing those orders.

Lenders have a separate My Lendings view. The [lending instructions](https://docs.defituna.com/dive-into-defituna/lend/how-to-lend) describe a Withdraw control that supports either partial or full withdrawals. Lending earnings auto-compound into the position, so users do not need a separate claim action for those earnings, according to the documentation. The LP dashboard, by contrast, has a dedicated Claim Yield control.

The [lending FAQ](https://docs.defituna.com/learn-more/faq/lend-faq) explains why a lender may have more than one pool to inspect for the same asset. Main lending pools fund positions on Main markets. Isolated pools lend only to borrowers in their particular isolated market. Deposits in those pools are separate positions, even when they use the same token.

Isolated pools serve fewer borrowers, which the FAQ says can make utilization and supply yields fluctuate more than in the Main pool. The shutdown statement gives no separate exit schedule for these pool categories. Its instruction is to withdraw everything from DefiTuna.

Lending balances and yield appear in dollar terms by default, but the FAQ says the yield consists of the token deposited. The T button switches the display to token amounts. A lender can use that view to review the deposit and accrued yield in the underlying asset when checking a withdrawal, alongside the default dollar-value display.

The published instruction is to complete the exit before December 31 at 15:00 UTC. The shutdown statement does not specify what access will remain after that deadline or provide a fallback withdrawal procedure for users who miss it.
