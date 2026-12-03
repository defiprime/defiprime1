---
layout: blog
title: "Lido Lend launches with collateral screening and fallback exits"
url: /lido-lend-mainnet-collateral-screening.html
h1title: "Lido Lend launches with collateral screening and fallback exits"
pagetitle: "Lido Lend launches with collateral screening and fallback exits"
metadescription: "Lido says its lending market is live, with borrower screening and collateral-based exits. Its docs spell out the limits of those safeguards."
category: blog
featured-image: /images/blog/lido-lend-mainnet-collateral-screening-ogp.png
intro: "Lido announced its lending protocol's mainnet launch, adding collateral screening and lender settlement paths while retaining oracle, upgrade and liquidity risks."
author: sawinyh
tags: ["Lending", "News"]
date: 2026-12-03T14:29:53+00:00
---

On December 3, 2026, Lido [announced that Lido Lend was live on mainnet](https://blog.lido.fi/presenting-lido-lend-security-first-lending/), starting with an $ETH/$wstETH lending market. Lido Lend screens borrower collateral and lets lenders exit into collateral when loan liquidity runs short. Committees can restrict individual markets.

The release moves the product beyond the [development-stage unveiling covered in October](/lido-lend-morpho-blue-isolated-markets.html). Lido's documentation describes a modified Morpho Blue core with isolated market accounting, overlaid with rules for collateral activation, supply caps and emergency intervention. Lenders can supply directly or through a vault that issues transferable shares.

Lido announced the market as live, but the [market parameter page](https://docs.lido.fi/lend/markets/weth-wsteth/) still says "Not activated" and describes activation through a Lend Operational Committee motion. A pinned reading of the [canonical core proxy](https://etherscan.io/address/0x026a770badc7126c7252ef8d407e5b9c56147491) at Ethereum block 26,550,176 confirmed deployed code, but did not establish market activation or available lending liquidity.

## Screening delays borrowing, not deposits

Lido's [protocol documentation](https://docs.lido.fi/lend/) separates collateral protecting an existing position from collateral supporting new debt. Newly supplied collateral immediately enters the core health calculation, but must complete an activation delay before the borrower can borrow against it. The delay grows with recent collateral inflows, and guardian reports can extend it.

The Guardian Security Council screens borrower inflows for hacked or stolen funds. Those checks happen off-chain. The registry records reports and checks a referenced block hash, but cannot verify that the scan occurred or that its timestamp is accurate. If reports fail to arrive, collateral can activate after the fallback deadline without guardian coverage.

A guardian ban stops new borrowing and collateral activation. It leaves repayment, liquidation, settlement and collateral withdrawal available, subject to the other market rules. Guardians cannot seize assets, change market settings or lift their own bans; lifting a ban requires a Lend Operational Committee motion. The [risk documentation](https://docs.lido.fi/lend/risks/) explicitly says screening stops collateral from becoming borrowing capacity, rather than keeping funds out of the market.

Each market has its own loan token, collateral token, oracle, interest-rate model and liquidation threshold. The market documentation identifies the initial loan asset as $WETH and the collateral as $wstETH. Lido's launch release describes correlated asset pairs as its focus, with borrowing-rate caps intended to limit rate volatility.

## A fallback exit can pay collateral

Ordinary withdrawals depend on the loan tokens left in the market after borrowing. The new settlement path lets a lender cancel a borrower's debt against the lender's supply claim and receive collateral at the oracle value, without the incentive paid in a liquidation. A vault fallback exit first withdraws free liquidity, then settles the remaining claim against borrower collateral.

Settlement must have been enabled when the market was created for a lender to receive collateral for the illiquid portion of an exit. In a market without settlement, lenders seeking to withdraw are limited to the loan tokens available in the market.

By default, settlement targets the borrower with the highest loan-to-value ratio. A borrower can also choose a personal settlement target, allowing settlement down to that target regardless of free liquidity. Limits on individual settlements mean a large exit may require several transactions. Borrower debt falls along with the collateral taken, even when the position has not crossed its liquidation threshold.

Bad debt at the top of the settlement queue causes the entire fallback exit to revert, including the portion that would have paid out liquid loan tokens. A lender can still request the available loan tokens through an ordinary withdrawal. If liquidation exhausts a borrower's collateral and leaves debt behind, the core writes that debt off against suppliers.

The initial market oracles price collateral at issuer-published rates instead of market prices. If collateral trades below the published rate, settlement can deliver assets worth less in the market than the cancelled debt. The contracts do not detect that divergence. Operations must detect it and respond, for example by pausing the controller.

## Emergency controls change access to funds

A freeze blocks new borrowing, completion of collateral activation and collateral withdrawals from positions that still have debt. Repayment, liquidation, settlement and lender withdrawals remain available. The risk steward can tighten restrictions, while unfreezing requires an operational committee motion.

A pause goes further. It blocks controller-checked actions including repayment, liquidation, settlement and lender withdrawals, while interest continues accruing. The emergency committee cannot choose its duration, extend it or end it early. It also needs a new operational committee motion before it can pause the same controller again.

The ordinary pause is finite, but Dual Governance supplies an exception. During a Dual Governance emergency, the Reseal Committee can extend a pause indefinitely through the Reseal Manager. The Tiebreaker Committee can end the pause in a tie. Those powers make access during an emergency depend on which governance mechanism is operating, not just on the normal pause duration.

Controllers can allow or reject actions but cannot spend user tokens or act for accounts. Proxy administration carries broader authority: the Lido DAO can replace contract code until a proxy is ossified. The docs say a proxy administrator consequently has full power over state and funds. Committees cannot upgrade contracts.

Market isolation also has boundaries. Positions and totals are separate, but the core holds tokens for all markets. A token failure can affect every market using it, and shared oracles, rate models or guardian registries can transmit failures across markets. Account-level operator authorization applies throughout the core.

Lido's risk disclosure cautions that Morpho Blue's audits and track record do not automatically carry over to the modified fork. Controller checks can also change how existing integrations behave. Lido says further markets, including dollar markets, will follow, but its launch announcement gives no date for them.
