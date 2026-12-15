---
date: 2026-12-15T11:42:04+00:00
git-date:
layout: blog
title: "Best Ways to Borrow Against Bitcoin in 2026"
url: /borrow-against-bitcoin.html
h1title: "How to Borrow Against Bitcoin in 2026"
pagetitle: "Best Ways to Borrow Against Bitcoin in 2026"
metadescription: "Bitcoin-backed loans compared: Coinbase, Kraken, Morpho, Aave, Spark, Debifi, Firefish, Lygos, Ledn, Strike, Xapo, Arch, Figure and Nexo. LTV, rates, custody."
category: blog
featured-image: /images/blog/borrow-against-bitcoin-ogp.png
intro: "A practical guide to borrowing against bitcoin, built around where your coins sit during the loan and who can reuse them. We compare Coinbase, Kraken, Morpho, Aave, Spark, Debifi, Firefish, Lygos, Ledn, Strike, Xapo Bank, Arch, Figure and Nexo on LTV, liquidation, rates, fees and regions."
author: sawinyh
tags: ["Guide", "Yield"]
---

*Published December 15, 2026. Every rate, LTV and TVL figure below was read on December 15, 2026: lender terms from each provider's own pages, Aave and Spark risk parameters straight from their contracts at Ethereum block 26,635,350 (Base block 70,726,174 for Aave on Base), and market data from [DefiLlama](https://defillama.com/) and Morpho's API. On that day DefiLlama priced $BTC at $45,378. Floating rates move daily and lenders change their terms often, so check the app before you borrow.*

## The Test: Where Your Bitcoin Sits and Who Can Reuse It

Every bitcoin-backed loan works the same way on the surface. You lock $BTC, you receive dollars or stablecoins, and if the price falls far enough your coins are sold to repay the debt. What separates the options is what happens to the coins while they are locked. Most of it comes down to two questions:

- **Who holds the actual bitcoin?** Onchain lending markets cannot hold native $BTC. They take a wrapped token such as $cbBTC or $WBTC, which is only as good as the custodian or signer group holding the real coins behind it. Centralized lenders hold your bitcoin themselves or through a custodian they pick. A small group of lenders keep it on the Bitcoin chain in a multisig or contract you co-sign.
- **Can anyone lend out or pledge your collateral?** On pooled markets like [Aave](/product/aave.html), supplied collateral sits in the same pool other users borrow from. Aave's help center says supplied tokens are "[made available for borrowers](https://aave.com/help/supplying/supply-tokens)." In [Morpho](/product/morpho.html) markets, Morpho's docs say "[the collateral supplied is not rehypothecated](https://docs.morpho.org/learn/concepts/blue/irm/)" and that supplying it "[does not generate yield](https://docs.morpho.org/build/borrow/concepts/ltv/)." With a centralized lender, the loan agreement decides, and the wording ranges from flat promises never to lend your bitcoin to a right to re-post it to a funding partner.

The other number that matters is the gap between the LTV you start at and the LTV where liquidation begins. This year showed how fast that gap closes. DefiLlama priced $BTC at $87,515 on January 1, 2026, and at $45,378 on December 15. A loan opened on January 1 at 50% LTV would now sit at about 96% before interest, past the liquidation line of every lender in this guide that liquidates on price. The same loan opened at 30% would sit at about 58%.

For the wider lending market, see our [decentralized lending](/decentralized-lending.html) directory and the [bitcoin](/bitcoin.html) page. Our 2020 piece on [crypto loans without collateral](/crypto-loans-without-collateral.html) covers flash loans and credit delegation, which this guide does not.

## What Backs Each Wrapped Bitcoin

If you borrow onchain, you are taking on the wrapper's risk on top of the lending protocol's. These are the wrappers with real share in the markets below, with the supply DefiLlama tracked on December 15.

- **$cbBTC (Coinbase).** Coinbase says its wrapped assets are "[backed 1:1 and held in custody by Coinbase](https://www.coinbase.com/cbbtc)." Coinbase customers convert $BTC to $cbBTC by sending it to Base and back by receiving it into a Coinbase account. DefiLlama tracked 64,512 $BTC behind Coinbase's wrapped assets. The risk is concentrated in one company's custody and its handling of redemptions.
- **$WBTC (BitGo and BiT Global).** The WBTC site says "[Only identity-verified institutions, approved through DAO governance, can mint and burn WBTC](https://www.wbtc.network/)," and its [transparency page](https://www.wbtc.network/transparency) showed 117,803 $BTC in reserve on December 15. That page refers only to "the custodian" without naming it. BitGo [announced in August 2024](https://www.bitgo.com/resources/blog/bitgo-to-move-wbtc-to-multi-jurisdictional-custody-to-accelerate-global) that it was moving its WBTC business into a joint venture with Hong Kong-based BiT Global, with BitGo as a minority holder, operations extending to Hong Kong and Singapore, and keys distributed across multiple locations. We cover the original design in our [WBTC explainer](/wbtc.html).
- **$kBTC (Kraken).** Kraken says each token is backed by bitcoin "[held in Kraken's segregated asset reserves](https://www.kraken.com/kbtc)" at its SPDI-chartered financial institution, and publishes the reserve address. DefiLlama tracked 12,427 $BTC behind it. It is the collateral behind Kraken's Onchain Borrow.
- **$tBTC (Threshold).** No single custodian. Threshold's docs say deposits are secured by a "[randomly selected group of operators](https://docs.threshold.network/applications/tbtc-v2)" and that a threshold majority must agree before they can move your bitcoin. DefiLlama tracked 3,007 $BTC behind it. Threshold's [post-mortem](https://www.threshold.network/blog/post-mortem-the-tbtc-bridge-pause) says a parsing bug could have minted unbacked $tBTC. The app took no deposits or redemptions from October 30 to November 10, 2026, and the review found no unbacked tokens and no losses. Aave froze $tBTC on its Ethereum Core market on October 31 ([our coverage](/threshold-tbtc-bridge-pause-postmortem.html)).

## Coinbase Bitcoin-Backed Loans (Morpho on Base)

[Coinbase's loans](https://www.coinbase.com/borrow) are the simplest way to borrow against bitcoin onchain without managing a wallet. You borrow $USDC inside the Coinbase app. Coinbase says "your BTC is converted to Coinbase Wrapped BTC (cbBTC) and transferred to a Morpho smart contract where it is held as collateral," and that "Coinbase provides an interface to access Morpho's protocol." The lender is the Morpho market on Base, not Coinbase.

**Custody.** Your bitcoin becomes $cbBTC, so Coinbase still holds the underlying coins, but the $cbBTC itself sits in a Morpho market contract that does not lend it out. Coinbase's [help center](https://help.coinbase.com/coinbase/trading-and-funding/loan/collateral) says the collateral "is locked on the Morpho protocol" and is shown as locked in your balance.

**Liquidation.** The loan page says that if your balance including interest "reaches 86% of the market value of the collateral provided, the collateral will be liquidated to repay the loan and cover a penalty fee," and that "Coinbase cannot prevent your collateral from being liquidated on Morpho." Morpho's [liquidation formula](https://docs.morpho.org/learn/concepts/liquidation/) gives liquidators about a 4.4% bonus in an 86% market, which is the penalty you pay. Liquidations can be partial. Coinbase offers an optional loan protection feature that tops up collateral at an LTV you set, and warns that it "is not a guarantee against liquidation." You can withdraw collateral as long as your LTV stays below 90% of the liquidation LTV. The maximum starting LTV is shown in the app.

**Rate and fees.** The rate floats with the market. The largest Morpho bitcoin market, $cbBTC/$USDC on Base, charged [about 5.2% on December 15](https://defillama.com/yields/pool/7d33d57d-36dc-414b-9538-22a223250468), with about $1.72 billion of $cbBTC posted and $979 million borrowed. Coinbase's page headlines "from 5.1%" and "no hidden fees," but its FAQ also says "A one-time fee is charged each time you borrow," added to your principal. The fee rate is not published outside the app. Coinbase's help center also describes fixed-rate loans, which "can be liquidated if they aren't repaid by their maturity date, even if the loan's LTV is otherwise healthy," unless you opt to convert them to a variable rate.

**Limits and regions.** You can borrow up to $5,000,000 $USDC against bitcoin. There is no repayment schedule. The US loan page says the product is available in the US excluding New York State. We could not read the help center's full region list.

## Kraken Onchain Borrow (Tydro on Ink)

[Onchain Borrow](https://support.kraken.com/articles/onchain-borrow) is Kraken's version of the same idea, available on Kraken Pro web and app. Your bitcoin is converted to $kBTC on Ink and supplied to Tydro, a lending protocol built on Aave V3, through an embedded self-custodial wallet tied to your Kraken account. Kraken says it does not lend, fund or guarantee the loans.

**Custody.** Kraken holds the bitcoin behind $kBTC, as Coinbase does for $cbBTC. Unlike Coinbase's Morpho market, Tydro is an Aave V3 fork, so your $kBTC sits in a shared pool other users can borrow from. You approve each loan transaction yourself.

**LTV and liquidation.** "You can borrow up to 84% of your BTC value," and "Loans are liquidated when loan-to-value reaches 87%." That 3-point gap leaves almost no room if you borrow near the maximum, and Kraken itself says "Staying below 45% LTV is considered healthy." Liquidations are run by third parties onchain, a single liquidation can cover up to half the loan, and the penalty is "(currently) 5%."

**Rate and fees.** The rate is Tydro's variable rate plus a Kraken fee that can change at any time. Tydro's own $USDC borrow rate was [about 6.3% on December 15](https://defillama.com/protocol/tydro), with only about $45 million of $USDC available to borrow. "There is no origination fee" and no fee to close, and Kraken pays the network fees. Tydro's TVL was about $662 million that day.

**Regions.** Kraken says the product is available to clients it serves, with regional limits: Canadian users cannot use borrowed $USDC for trading, and Australian loans cannot be used for personal, domestic or household purposes. More detail is in [our launch coverage](/kraken-onchain-borrow-bitcoin-tydro.html).

## Morpho

Going to [Morpho](/product/morpho.html) directly gets you the same markets Coinbase uses, plus others, without Coinbase's fee, but you need your own wallet and wrapped bitcoin. Each market "pairs one collateral asset with one loan asset," and its parameters are "[immutable](https://docs.morpho.org/learn/concepts/market/)," so the liquidation line and oracle cannot be changed after you open a position. Your collateral is not lent to anyone.

On December 15, DefiLlama showed the largest $USDC markets against $cbBTC and $WBTC as $cbBTC/$USDC on Base (about 5.2%), $cbBTC/$USDC on Ethereum ($344 million of collateral, about 3.2%) and $WBTC/$USDC on Ethereum ($112 million, about 3.2%). Kraken's $kBTC also backs a $208 million $PYUSD market on Ethereum at about 4.2%. All of these liquidate at 86% LTV, with the same roughly 4.4% liquidator bonus. Morpho Blue's TVL was $8.19 billion, about $2.96 billion of it in bitcoin wrappers, most of that in $cbBTC.

**What to watch.** Rates in a single market can jump when utilization is high. The Base $cbBTC/$USDC market was about 90% utilized on December 15, per Morpho's API. There is no account to open, but you pay gas and you are responsible for monitoring your own position.

## Aave

[Aave](/product/aave.html) V3 is the largest lending market in this guide by TVL ($11.93 billion on DefiLlama) and holds the most bitcoin collateral of any protocol here: about $3.4 billion across wrappers on December 15, mostly $WBTC ($1.82 billion) and $cbBTC ($1.37 billion), per DefiLlama. Aave V4 is also live and held about $187 million in bitcoin wrappers, but this guide covers V3 parameters only.

**Risk parameters.** Read from the Ethereum Core market's data provider at block 26,635,350:

- $WBTC: maximum LTV 81%, liquidation at 85%, liquidation bonus 5%.
- $cbBTC: maximum LTV 81%, liquidation at 85%, bonus 7.5%.
- On Base, $cbBTC: maximum LTV 81%, liquidation at 84%, bonus 6%.

A position becomes liquidatable when its health factor drops below 1. Liquidators repay part of the debt and take collateral plus the bonus.

**Rate.** Borrowing $USDC on Ethereum Core cost about 4.3% and $USDT about 4.0% on December 15. On Base, $USDC cost about 4.4%.

**Custody.** Your $WBTC or $cbBTC goes into a shared pool, and other users can borrow it. On December 15 only about $30 million of the $WBTC on Aave Ethereum was borrowed out, so in practice very little bitcoin collateral is lent, but the design allows it, and withdrawing depends on the pool having liquidity.

**What went wrong.** On October 29, 2026, after a Binance hot wallet was drained, Aave's guardians froze 175 reserves on V3 and 117 on V4. Aave's [incident post](https://governance.aave.com/t/binance-hot-wallet-exploit-aaves-response/25954) explains that frozen reserves take no new supply, so "users cannot add collateral," while "liquidations keep running." Repaying debt was the only way to protect a position during the freeze ([our coverage](/aave-freezes-markets-after-binance-breach.html)). The $WBTC and $cbBTC reserves were no longer frozen at our read block.

## Spark

[Spark](/product/spark.html)'s lending market, SparkLend, is an Aave V3 fork in the Sky ecosystem. Its draw is the stablecoins it lends: $USDS cost about 4.7% and $DAI about 4.8% to borrow on December 15, with $USDT at about 4.4% and $PYUSD at about 4.0%.

Its bitcoin parameters are tighter than Aave's. At block 26,635,350, $cbBTC had an 81% maximum LTV with liquidation at 82% and an 8% bonus. $WBTC had a 77% maximum LTV with liquidation at 78% and a 7% bonus. A 1-point gap means a position opened at the maximum is liquidated on a price drop of little more than 1%, so on Spark the useful starting LTV is far below the posted maximum. SparkLend held about $89 million of $cbBTC and $76 million of $WBTC, with $2.56 billion in TVL.

## Other Onchain Markets

Bitcoin collateral is thin elsewhere. [Kamino](/product/kamino-finance.html) on Solana held about $28 million of $cbBTC in its SOL/BTC market on December 15, with a 79% LTV per DefiLlama, and $USDC there cost about 5.9% to borrow. [Compound](/product/compound.html) V3 held about $161 million of $WBTC in its Ethereum $USDC market. Both work, but with less liquidity behind them than Aave or Morpho.

## Debifi

The next three platforms keep your bitcoin on the Bitcoin chain, so there is no wrapper. [Debifi](https://debifi.com) matches borrowers with institutional lenders. Its [FAQ](https://debifi.com/faq) says stablecoin and fiat loans "use a 3 out of 4 multisig escrow system," with keys held by the borrower, the lender, Debifi and an authorized key holder ("AnchorWatch Inc. and Hodling SA"). Debifi's homepage says collateral "is never re-lent, staked, or traded."

Lenders set their own terms: starting LTV between 30% and 70%, margin calls at 75%, 80% and 85%, and liquidation "typically" at 90%, with a 5% forced liquidation fee. Rates are set per offer and not published. The origination fee is 1.5% up to $300,000, falling to 1.0% above $1 million, plus 0.3% for a second year and 0.6% for a third. The minimum is $20,000 for stablecoin and fiat loans, terms run 1 to 24 months, stablecoin and fiat loans are "available globally," and every offer requires KYC or KYB.

## Firefish

[Firefish](https://firefish.io) is a peer-to-peer marketplace that advertises "rates from 5%" and says "Collateral secured by multisig escrow on Bitcoin mainnet." Its pages do not say who holds the escrow keys. Its [collateral FAQ](https://docs.firefish.io/faq/borrowing/collateral) sets margin calls at 73%, 79% and 86% LTV and automatic liquidation at 95%. If you miss the maturity date, Firefish liquidates the collateral to cover the debt plus 15% annual default interest and a premium of about 5%. Terms run 3 to 24 months with no instalments. Firefish says you can borrow "from anywhere." Fees, minimums and KYC requirements are not published on the pages we could read.

## Lygos

[Lygos](https://lygos.finance) uses a Discreet Log Contract: your bitcoin sits in "a programmable 2-of-2 arrangement where both you (the borrower) and the lender must cooperate to move funds," with Magnolia Financial as the price oracle. Its [FAQ](https://lygos.finance/faq) says the structure is "designed to constrain rehypothecation," which is a narrower claim than a ban. Starting LTV is 50% to 70%, there is an alert at 75% and no margin call, and "If your LTV reaches 86%, collateral may be liquidated." Loans start "at 10% APR all in" with no origination fee. The catch is size: loans run from $25,000 to $100 million, and Lygos serves high-net-worth and institutional borrowers. Restricted jurisdictions exist but are not listed.

## Ledn

[Ledn](https://www.ledn.io/bitcoin-backed-loans) lends dollars against bitcoin it holds in custody. Its loan page says your collateral "is not lent out to generate interest" and "remains in verifiable custody throughout the loan," but also that "It may only be re-posted to an institutional USD funding partner or a Ledn-sponsored financing vehicle," and that "Ledn and those partners do not have the right to lend it out to generate interest." So your bitcoin can move to a funding partner, but not be lent onward.

Ledn calls 50% the "typical starting LTV," notifies you at 70% and 75%, and liquidates at 80%: "liquidation is automatic and irreversible," with a 0.50% trade spread, and any remaining bitcoin is returned. The page shows three conflicting rate tables, from 11.49% down to 9.25% APR by loan size. The minimum is $500 and the standard term is 12 months. From January 1, 2027, accrued interest and fees must be paid at maturity or to refinance. Ledn says loans are "available only in certain U.S. jurisdictions," and its state list was not readable from our connection.

## Strike

[Strike](https://strike.me/faq/what-are-bitcoin-backed-loans)'s loans are US-only in practice: its [availability page](https://strike.me/en/faq/where-are-bitcoin-backed-loans-and-lines-of-credit-available/) lists US states, DC and Puerto Rico, and personal loans are not available in Hawaii or Maryland. Strike says "Bitcoin collateral is held by Strike or transferred to one of our trusted capital providers, where it is securely held in a segregated wallet and not re-hypothecated" ([May 2025 announcement](https://strike.me/blog/announcing-upgrades-to-bitcoin-backed-loans)). Its [proof-of-reserves report](https://strike.me/updates/lending-proof-of-reserves/), done by FGMK for March 31, 2026, found collateral at addresses "held by Strike Lending or its capital providers" and "No terms were found to permit further re-hypothecation."

**LTV.** Standard loans start at up to 50% LTV. There is a warning at 65%, a margin call at 70% with 72 hours to get back to 65%, and "Immediate partial liquidation to return LTV to 65%" at 85% ([LTV FAQ](https://strike.me/faq/what-is-my-loan-to-value-ratio)). Strike also sells "volatility-proof" loans that start at 40% and are not liquidated on price, only on missed payments, but its rates page currently says "Volatility-proof loans are temporarily unavailable."

**Rate and fees.** Term loans with monthly payments cost 10.50% APR under $250,000, falling to 7.49% at $5 million to $10 million. The line of credit is a variable 11.25% ([rates FAQ](https://strike.me/faq/what-are-the-loan-rates-fees-and-terms)). That page says "There are no origination, early repayment, late payment, or liquidation fees," while the May 2025 announcement says "liquidation fees may apply." Minimums vary by state and account type, and Strike's announcement says loans start at $10,000 in select states.

## Xapo Bank

[Xapo Bank](https://xapobank.com/en/banking/borrow), regulated as a credit institution in Gibraltar, has the strictest custody language of the centralized lenders: "Your Bitcoin never moves. We never lend it out, we never leverage it, and we never use it to back someone else's risk." The trade-off is a low cap on LTV: "We limit your loan to 40% of your Bitcoin's value." Its [FAQ](https://www.xapobank.com/en/help/faq/credit-and-liquidity) puts a margin call near 65% and automatic liquidation at 80%, and Xapo's [August 17, 2026 lending AMA](https://www.xapobank.com/en/blog/lending-ama-recap) adds a warning zone at 50%.

The rate is variable and tied to New York Fed base rates. The loan page's calculator says it "Starts at 8.9%" while its FAQ says 10.5%. There are "no arrangement, setup, closure, or liquidation fees." Loans run from $1,000 to $5,000,000 for 365 days and can be rolled over, and you need at least 0.1 $BTC. Lending is not available to residents of the UK or Australia, and the August AMA says "Loans are not currently available to US residents."

## Arch

[Arch](https://archlending.com/loans) is a US lender that holds collateral with Anchorage Digital and says your crypto is "never traded, lent out, or used as collateral by Arch." Bitcoin loans start at 60% LTV, with a margin call at 70% and partial liquidation at 80%, a 24-hour cure period, and a liquidation fee of "Typically 2%" ([loan terms](https://help.archlending.com/en/articles/9945317-what-are-the-loan-terms-with-arch)). Rates run from 9.00% plus a 1.49% origination fee (10.49% APR) under $250,000 down to 7.25% APR above $10 million. The minimum is $5,000 and terms run 1 to 12 months. KYC is required. Arch's two pages list different excluded states. The help article excludes residents of CA, DE, HI, MD, MS, MT, NV, ND, RI, SC and VT.

## Figure

[Figure](https://www.figure.com/crypto-backed-loan/) allows the highest starting LTV of the centralized lenders, up to 75%, and says "Your collateral is held by our qualified custodian and will never be rehypothecated." It does not name the custodian. Its example rate is "8.91% (9.999% APR) at 50%" LTV, fixed for a one-year term, with a 1% origination fee and a 2% fee if your crypto is liquidated after you fail to restore the starting LTV. Figure runs a soft credit pull. It is not available in Idaho, Illinois, Kentucky, Maryland, Mississippi, South Dakota, Texas, Vermont, Virginia or DC.

## Nexo

[Nexo](https://nexo.com/borrow) offers instant credit lines from $50 to $2 million against bitcoin at up to 50% LTV, with no credit check. Its rates depend on your loyalty tier, which depends on how many $NEXO tokens you hold, and its own pages disagree on the floor: the borrow page says "Rates start at 1.9% per year," while the [comparison page](https://nexo.com/en-us/compare/nexo-vs-coinbase-borrowing), dated October 2026, gives "From 0.9% per year at the Signature tier, with an LTV of 20% or below" and "From 12.9% per year at the Classic tier." Nexo makes "partial automatic repayments from collateral at 83.33% LTV." For US users, the same page says client assets "are held with Bakkt."

**Custody fine print.** We could not read Nexo's current credit line terms: from our US connection, Nexo's terms server only returned its US platform terms, which do not cover loan collateral. The most specific primary source is a California regulator's [January 2026 consent order](https://dfpi.ca.gov/wp-content/uploads/2026/01/Consent-Order-Nexo-Capital-Inc.pdf). It describes Nexo's loan agreements with California borrowers from 2018 to 2022 as giving Nexo "the ownership title and all attendant rights of ownership of borrowers' collateral" and the right to "dispose of borrowers' collateral in any manner at its sole and absolute discretion." Unless Nexo's current terms say otherwise, assume your collateral can be reused.

## What to Avoid or Wait On

- **$tBTC and $LBTC (Lombard's wrapper, 4,974 $BTC on DefiLlama) as collateral on Aave and Spark.** At block 26,635,350, both had a 0% maximum LTV on Aave V3 Ethereum Core and both reserves were frozen. On SparkLend, both had a 0% maximum LTV and $tBTC was frozen, and a read later that morning showed $LBTC in no e-mode category that could raise its LTV. Neither gives you borrowing power there.
- **Unchained** still lends against bitcoin held in a 2-of-3 multisig where you, Unchained and Fortis Bank each hold a key, and says your collateral "cannot be moved or rehypothecated by Unchained, Fortis Bank, or your company acting alone." But [its loans](https://www.unchained.com/loans) are now commercial loans with minimums of $150,000 for businesses and $500,000 for individuals and trusts, and its published rate example (12% interest, 14.18% APR) is dated November 10, 2025.
- **Babylon trustless bitcoin vaults on Aave V4.** This is the most credible route to borrowing against native $BTC in a large onchain market. Babylon says the first application, "native Bitcoin-backed borrowing with Aave V4, is on Public Testnet" ([Babylon](https://babylonlabs.io)). It is not usable with real bitcoin yet. A November 17 forum proposal would [sunset Babylon's bitcoin staking](/babylon-bitcoin-staking-sunset-proposal.html) so the team can focus on the vaults.

## Bitcoin-Backed Loans Compared

| Option | Where the $BTC sits | Can it be reused? | Max start LTV | Liquidation | Rate on Dec 15, 2026 | Minimum | Regions |
|---|---|---|---|---|---|---|---|
| [Coinbase](https://www.coinbase.com/borrow) | $cbBTC in a Morpho market on Base | No (Morpho); Coinbase holds the $BTC | In app | 86% | ~5.2% variable + one-time fee | Not published | US except NY |
| [Kraken Onchain Borrow](https://support.kraken.com/articles/onchain-borrow) | $kBTC in Tydro (Aave V3 fork) on Ink | Pooled; Kraken holds the $BTC | 84% | 87% | Tydro ~6.3% + Kraken fee | Not published | Kraken regions, with limits |
| [Morpho](/product/morpho.html) | Your wrapped $BTC in an isolated market | No | Up to the 86% line | 86% | ~3.2% to 5.2% ($USDC) | None | Wallet only |
| [Aave V3](/product/aave.html) | Wrapped $BTC in a shared pool | Pooled | 81% | 84% to 85% | ~4.0% to 4.4% | None | Wallet only |
| [Spark](/product/spark.html) | Wrapped $BTC in a shared pool | Pooled | 77% to 81% | 78% to 82% | ~4.0% to 4.8% | None | Wallet only |
| [Debifi](https://debifi.com) | Native $BTC, 3-of-4 multisig | "never re-lent" | 30% to 70% | ~90% | Set by lender | $20,000 | Global, KYC |
| [Firefish](https://firefish.io) | Native $BTC, multisig escrow | Not stated | Chosen per loan | 95% | From 5% | Not published | Global |
| [Lygos](https://lygos.finance) | Native $BTC, 2-of-2 DLC | "constrain rehypothecation" | 50% to 70% | 86% | From 10% | $25,000 | Some exclusions |
| [Ledn](https://www.ledn.io/bitcoin-backed-loans) | Ledn custody | Can be re-posted to funding partner | ~50% | 80% | 9.25% to 11.49% | $500 | Varies by country, state or province |
| [Strike](https://strike.me/faq/what-are-bitcoin-backed-loans) | Strike or a capital provider | "not re-hypothecated" | 50% | 85% (partial) | 7.49% to 11.25% | Varies by state | US |
| [Xapo Bank](https://xapobank.com/en/banking/borrow) | Xapo vaults | "never lend it out" | 40% | 80% | 8.9% to 10.5% | $1,000 | Not US, UK or Australia |
| [Arch](https://archlending.com/loans) | Anchorage Digital | "never ... lent out" | 60% | 80% (partial) | 7.25% to 10.49% APR | $5,000 | Most US states |
| [Figure](https://www.figure.com/crypto-backed-loan/) | Unnamed qualified custodian | "never be rehypothecated" | 75% | Not published | 9.999% APR at 50% | Not published | Most US states |
| [Nexo](https://nexo.com/borrow) | Nexo; Bakkt for US clients | Current terms not readable | 50% | 83.33% (partial) | 0.9% to 12.9% by tier | $50 | Not all jurisdictions |

## Which Option Should You Pick

- **You want the simplest loan and already use Coinbase or Kraken:** Coinbase if you are in the US outside New York, Kraken Onchain Borrow if it is offered in your region. Both put the loan onchain, where the protocol rather than the exchange sets the liquidation rules, but both convert your bitcoin to a token the exchange backs. On Kraken, start well below the 84% maximum.
- **You have a wallet and want the lowest rate:** borrow directly on Morpho or Aave. Rates were about 3% to 5% on December 15, with no origination fee and no account to open. Morpho keeps collateral out of the lending pool.
- **You won't accept a wrapper or a custodian:** Debifi for loans from $20,000, or Lygos from $25,000. Both keep your bitcoin on the Bitcoin chain in a multisig or contract you co-sign.
- **You want a 12-month term loan in the US:** Strike or Arch for rate, Figure for the highest starting LTV, or Ledn for small loans from $500. Read the custody wording, because a promise never to lend your bitcoin and a right to re-post it to a funding partner are different things.
- **You want to borrow from a bank outside the US:** Xapo Bank, if you hold at least 0.1 $BTC, live outside the UK and Australia, and can accept a 40% cap.

Whatever you choose, the starting LTV matters more than the rate. A borrower who started at 50% in January would have been liquidated by December at every lender above that liquidates on price. A borrower who started at 30% would still be paying interest. If the collateral sits with a custodian, size the loan as if that custodian could fail.
