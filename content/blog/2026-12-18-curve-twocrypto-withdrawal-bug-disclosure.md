---
layout: blog
title: "Banteg discloses Curve Twocrypto withdrawal bug after mitigation"
url: /curve-twocrypto-withdrawal-bug-disclosure.html
h1title: "Banteg discloses Curve Twocrypto withdrawal bug after mitigation"
pagetitle: "Banteg discloses Curve Twocrypto withdrawal bug after mitigation"
metadescription: "Curve changed pool parameters after a critical Twocrypto withdrawal bug; old pools keep their math contracts while new factories adopt the fix."
category: blog
featured-image: /images/blog/curve-twocrypto-withdrawal-bug-disclosure-ogp.png
intro: "Banteg disclosed a critical Curve Twocrypto withdrawal bug after parameter changes protected existing pools, with no evidence of exploitation in his investigation."
author: sawinyh
tags: ["News", "DEXs"]
date: 2026-12-18T09:23:42+00:00
---

On December 18, 2026, banteg disclosed a critical withdrawal bug in Curve's Twocrypto pools that could let a liquidity provider take reserves backing other depositors' shares. His [technical disclosure](https://banteg.xyz/posts/twocrypto/) says the vulnerable pools have been moved outside the dangerous parameter range and that he found no evidence of exploitation.

Banteg reported the bug privately to Curve on November 5. Existing pools could not receive replacement math contracts, so the response combined parameter changes with a new implementation for future deployments. According to banteg, no funds were at risk at publication; Ethereum's factory upgrade still awaited a vote. Those findings come from the researcher. This article has not independently reproduced his checks across every affected pool.

The bug affects single-coin withdrawals from Twocrypto and is separate from Curve's [earlier CowSwapBurner fee theft](/curve-cowswapburner-fee-theft-disclosure.html). A proportional withdrawal of both coins through `remove_liquidity` bypasses the affected `get_y` solver. Existing LPs remain in pools with the original math contract, even after a factory adopts the replacement.

## A withdrawal could pass with too little backing

Banteg found the problem while trying to prove the solver's accuracy. In a test pool containing 50 of each coin, the function should have recovered the other balance as 50. Instead, it divided by zero. Moving the first balance down by one wei produced an integer overflow. A different parameter configuration returned an answer, but that answer was too small.

An answer that was too small could overpay a withdrawing LP. When an LP requests just one coin, the solver calculates how much of that coin the pool must retain. The account receives the remainder. Understating the retained balance pays the withdrawing LP too much and leaves less collateral backing the shares held by everyone else.

The disclosure traces the bad answer to an unchecked multiplication inside the expression under a square root. That multiplication wrapped before a later, checked addition received its operands. Banteg replaced the unchecked operations with checked counterparts in Titanoboa. The call that had returned a wrong balance then reverted at the multiplication: the later addition's check had left the calculation feeding it unprotected.

Swaps and withdrawals also used the invariant, `D`, differently. Outside a parameter ramp, both paths run a virtual-price check before transferring coins. On a swap, the pool measures the invariant from the balances that would remain. An excessive payout lowers that measurement while LP supply stays unchanged. This check caught the bad swap on banteg's fork.

For a single-coin withdrawal, the pool first calculates a target invariant from the LP tokens being burned and the imbalance fee. It then asks the solver how much reserve to retain. The virtual-price calculation used that same target and appeared to show a gain because fees stayed in the pool while shares were burned. Recomputing the invariant from the actual remaining balances revealed the shortfall.

Banteg tested nine candidate pools on an Ethereum fork from November 5. Withdrawals reverted in every pool under some tested conditions, but he also withdrew more than his share in six. Those were local fork demonstrations. His investigation of live pool histories found no evidence that anyone had used the bug to take funds.

## Existing pools needed parameter changes

Each affected pool fixed its math address at deployment and had no pause switch. Changing a factory's implementation would protect future pools but leave existing deployments untouched. Administrators instead needed to adjust amplification and gamma so the solver could no longer reach the dangerous arithmetic region within its accepted input range.

Making that adjustment temporarily exposed the pools to another risk. During a ramp, the pool suspends the virtual-price check that had blocked the erroneous swap in the fork test. The minimum permitted ramp lasted a day, so administrators could not move immediately to the target parameters.

For the largest exposed Arbitrum pools, cutting amplification alone was insufficient. Cutting gamma would work; reducing both parameters together reached the safer region sooner. The disclosure says reducing them simultaneously saved almost four hours of exposure while the virtual-price check was disabled.

On Ethereum, the Emergency DAO began 86 ramps in one transaction on December 11. The batch included empty pools; only 45 had LP tokens outstanding. Each ramp reduced both parameters tenfold over just more than 27 hours.

Banteg counted 14 single-coin withdrawals during those Ethereum ramps, all in one pool. Each burned the same quantity of LP tokens that an earlier deposit in the same transaction had minted. He reports that backing per LP token increased on every swap, deposit and single-coin withdrawal he examined during the ramps.

## What the investigation checked

The researcher first looked for the mismatch between stored invariant and reserve-backed invariant that appeared in his fork tests. On November 8, he compared the stored value against `newton_D` in 136 funded Ethereum pools using the affected implementation whose balances the solver accepted. Even the largest excess fell within rounding.

A later deposit, parameter ramp or emptied pool could conceal a previous discrepancy in a snapshot, so he also checked transaction histories. The disclosure says he reconciled balances, LP supply and every withdrawal across 350 Ethereum pools using that implementation. For Arbitrum, he examined the largest exposed pools in the block before their ramps began and found reserves sufficient to support their stored invariants.

The new implementation checks whether the cross term fits before proceeding with the calculation. If it cannot fit, the solver falls back to Newton's method. Banteg replayed the previously successful bad call and obtained the corrected balance. His balanced-pool example still reverted on division by zero before reaching the new check.

Curve deployed Twocrypto v3.1.0 on December 17, according to the disclosure. The already-ramped pools keep their old math, while factories adopting the update use the replacement for new pools. At publication, 24 of 28 factories had switched; the Ethereum vote remained open.
