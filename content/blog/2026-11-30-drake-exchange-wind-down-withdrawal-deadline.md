---
layout: blog
title: "Drake Exchange winds down, sets December withdrawal deadline"
url: /drake-exchange-wind-down-withdrawal-deadline.html
h1title: "Drake Exchange winds down, sets December withdrawal deadline"
pagetitle: "Drake Exchange winds down, sets December withdrawal deadline"
metadescription: "Drake Exchange will force-close remaining positions on December 4 and keep withdrawals open through December 31 after exhausting operating funds."
category: blog
featured-image: /images/blog/drake-exchange-wind-down-withdrawal-deadline-ogp.png
intro: "Drake Exchange is closing its Monad perpetuals venue after exhausting operating funds, with separate deadlines for positions and withdrawals."
author: sawinyh
tags: ["News"]
date: 2026-11-30T06:23:27+00:00
---

On November 28, Drake Exchange announced that it is winding down its perpetuals exchange on Monad after exhausting its operating funds. Remaining trading positions will be force closed on December 4, and the platform will stay online for withdrawals through December 31.

The [shutdown statement](https://x.com/DrakeExchange/status/2126528750980379031) says the team had already begun paying to keep the protocol running after using up its fundraising proceeds. It had chosen a small community-oriented raise instead of a large institutional round. The team disclosed no amount for either the raise or the money it subsequently put into operations.

“Unfortunately, our operational funds have now run out as well,” the team wrote. It attributed the decision to user acquisition costs and on-chain activity that had not reached a sustainable level. The statement reports an operating-funding problem, with no reported exploit or quantified shortfall in user assets.

## Positions close before the withdrawal window ends

Drake's first shutdown phase runs from November 27 to December 4. The venue is in reduce-only mode: users cannot open new positions, but they can reduce or close existing ones. Users can choose when to close during this phase. Any position still open on December 4 will face the announced forced closure.

The second phase runs from December 4 through December 31. Drake says withdrawals are already available and will become instant once positions have closed. The team instructs users to withdraw all funds before December 31 and recommends leaving early, without waiting for the final days. The announcement gives calendar dates but no cutoff times or time zones.

Liquidity providers must redeem their vault shares before sending assets back to their wallets. Drake directs them to the Earn page to redeem $dAUSD for $AUSD, then withdraw the resulting assets. The team's exit instructions treat closing a trading position, redeeming a vault share and moving the proceeds to a wallet as separate actions.

Drake's [margin documentation](https://docs.drake.exchange/trading/margin) describes isolated and cross-margin accounts. Isolated positions have dedicated margin, while cross-margin positions share an account balance. A losing cross-margin position can affect the balance backing the account's other positions. These account arrangements were already documented before the wind-down; the announcement introduces no new margin terms.

The [contract registry](https://docs.drake.exchange/resources-and-security/contract-addresses) identifies separate isolated and cross portfolio contracts for each wallet. Users can find their addresses under Portfolio in the app or through the factory's portfolio-creation event. The documentation places user funds in these wallet-specific contracts. The public vault has a separate contract.

## The vault exit differs from normal redemption

Under Drake's [existing vault documentation](https://docs.drake.exchange/earn-vaults/overview), depositing $AUSD into the DLP vault produces $dAUSD shares. The vault supplies liquidity that the order book cannot fill. It collects trading-related revenue and takes the other side of traders' profits and losses, exposing it to profitable traders and to liquidation shortfalls when a market move exhausts a trader's margin.

Ordinary vault withdrawals follow an epoch-based process. A holder requests redemption during an open window, then redeems in the following epoch at its time-weighted share price. Until redemption, the shares remain in the holder's wallet and continue earning. Requested shares are earmarked so the holder cannot submit a second request for the same shares.

The ordinary withdrawal guide caps aggregate redemptions at 500,000 dAUSD shares per epoch and each user's request at 50,000 dAUSD. Requests revert when the aggregate allowance is full, and larger positions have to exit over multiple epochs. Both caps count shares. The amount of $AUSD a holder receives depends on the applicable redemption price, so neither cap is a dollar-denominated withdrawal limit.

For integrations, the guide distinguishes the current epoch's fixed deposit and redemption price from live net asset value per share. Separate views show requested shares and immediately redeemable shares, with the latter returning zero during a sampling window. These interfaces describe the existing withdrawal process. The shutdown notice leaves any changes to these limits or views unspecified.

Requests and redemptions pause during the last day of an epoch while the next price is sampled. A request expires if the holder fails to redeem in its eligible window. The shares stay with their holder, who must submit a fresh request and wait through another cycle. The app labels these requests Expired. Holders can cancel pending requests during an open window.

The [withdrawal guide](https://docs.drake.exchange/earn-vaults/withdrawals-and-epochs) explains the delay: the vault remains the counterparty to open trading positions. Immediate redemption at a spot share price could let withdrawals get ahead of pending trader profits or losses. The documented averaging process is intended to keep withdrawals from shrinking the vault precisely when its exposure is greatest.

Drake's new statement promises instant withdrawals after the position closure, but leaves the handling of outstanding epoch requests unspecified. It gives no replacement redemption formula and does not say whether holders must first cancel an existing request. The older guide covers the vault's normal operation; the shutdown statement supplies the changed withdrawal schedule.

## What the contract reading verifies

The vault address listed in both Drake's vault overview and contract registry is `0x8379c32A965a7Bac7289893AA3861f01dD470049`. A direct read through [Monad's public RPC](https://rpc.monad.xyz), pinned to block 126646165, returned deployed proxy bytecode at that address. Calling its asset function at the same block returned the settlement-token address listed for $AUSD in Drake's registry.

The check establishes the documented vault's deployment and underlying asset identity at that block. The amount available for withdrawal remains unmeasured. The reading did not test an individual holder's redemption or value their shares, and it leaves the vault's ability to meet every redemption request together unverified. It provides no estimate of remaining deposits.

Drake's [protocol overview](https://docs.drake.exchange/) says orders, fills, margin checks and liquidations run through smart contracts on Monad, with no off-chain matching engine. The withdrawal deadline applies to users of that on-chain venue. The team directs users who need help to the Discord linked from its profile.

The statement gives no supported withdrawal process after the platform's December 31 deadline. The exact timing and execution terms of the December 4 forced closures also remain unspecified.
