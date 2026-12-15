---
date: 2026-12-15T11:25:41+00:00
git-date:
layout: blog
title: "Best Prediction Market Apps in 2026"
url: /best-prediction-market-apps.html
h1title: "Prediction Market Apps in 2026"
pagetitle: "Best Prediction Market Apps in 2026"
metadescription: "Prediction market apps compared: Kalshi, Polymarket, Robinhood, Coinbase, Crypto.com, Predict.fun, Hyperliquid and Opinion on custody, fees and resolution."
category: blog
featured-image: /images/blog/best-prediction-market-apps-ogp.png
intro: "A practical guide to prediction market apps, built around who holds your money while a position is open and who decides how a market resolves. We compare Kalshi, Polymarket US, Polymarket International, Robinhood, Coinbase, Crypto.com, Predict.fun, Hyperliquid's HIP-4 outcome markets and Opinion, and cover which venues have faded."
author: sawinyh
tags: ["Guide", "Prediction Markets"]
---

*Published December 15, 2026. Volume and open interest were read from DefiLlama on December 15, 2026, using November 2026 as the last full month. Fees, regions and rules were read from each platform's own docs, help center, rulebook or terms on the same day, except where a document's own date is given. Prediction market fees have changed several times this year on most of these venues, so check the app before you trade.*

## The Test: Who Holds the Money and Who Calls the Result

Every app in this guide sells the same contract: a share that pays $1 if something happens and nothing if it doesn't. What differs is what sits underneath, and two questions sort the field.

**Who holds your money while a position is open?** On the US-regulated venues (Kalshi, Polymarket US, and the brokerages that route to them) your cash sits in dollars in an account at a clearinghouse or a futures broker, under an identity you verified to open it. On the crypto-native venues your stablecoins and outcome tokens sit in a smart wallet that you sign for, and the operator runs the order book and the website. That second model removes the operator's balance sheet from the picture, but it puts the website itself in the risk path. Polymarket's international site was drained twice in 2026 through hijacked third-party scripts, without a single smart contract failing ([June](#polymarket-international) and [October](/polymarket-debugbear-frontend-drain.html)).

**Who decides what happened?** On the regulated exchanges the exchange decides, under its own rulebook, and its decision is final. Polymarket's international markets and Predict.fun hand disputes to UMA's optimistic oracle, where a bonded proposer asserts the answer and UMA token holders vote if someone disputes it. Hyperliquid lets staked deployers settle their own markets, with validators able to slash deployers whose markets contradict the template they were built from. Opinion uses its own AI oracle with a staked dispute window. Smaller venues often just have the team decide.

Neither model is safe by default. An exchange committee is predictable but answers to nobody outside the exchange. A token vote is public and outside the operator's control, but it can take days and has drawn accusations of bad-faith voting.

**Where the volume is.** DefiLlama counts the dollars paid for contracts. On that basis, November 2026 volume was about [$20.3 billion on Kalshi](https://defillama.com/protocol/kalshi), $3.5 billion on Polymarket US, $2.4 billion on Polymarket International, $390 million on Predict.fun, $253 million on Hyperliquid's outcome markets and $207 million on Opinion. DefiLlama also publishes a notional figure that counts every contract at its $1 payout, which runs two to six times higher on these venues. Compare venues on one basis or the other, never mixed.

For the full list of venues we track, see our [prediction markets category](/prediction-markets.html).

## Kalshi

[Kalshi](https://kalshi.com) is the largest prediction market by a wide margin and the venue most US apps plug into. It is a CFTC-regulated exchange that clears trades through its own clearinghouse. Kalshi's help center describes Kalshi Klear as ["Kalshi's own clearinghouse"](https://help.kalshi.com/en/articles/13823771-what-is-kalshi-klear), a registered derivatives clearing organization affiliated with the exchange. DefiLlama put Kalshi's open interest at about $1.4 billion on December 14, and it swung between $1.6 billion and $2.2 billion over the three days before.

**Custody.** Your cash sits with the clearinghouse, not in a wallet. Wire deposits go to an account in Kalshi Klear's name at SVB, a division of First Citizens Bank, according to Kalshi's [wire instructions](https://help.kalshi.com/en/articles/13823800-how-to-deposit-funds-via-wire-transfer). The [member agreement](https://kalshi-public-docs.s3.amazonaws.com/regulatory/agreement/kalshi_member_agreement.pdf) says cash held by the clearinghouse on your behalf may be invested by Kalshi within CFTC rules. None of the Kalshi documents we read name the bank for a retail balance beyond that.

**Fees.** Takers pay `0.07 × contracts × price × (1 − price)`, rounded up to the cent, per the fee schedule dated February 5, 2026 (we read an [archived June 2026 copy](https://web.archive.org/web/20260612075630/https://kalshi.com/docs/kalshi-fee-schedule.pdf), because kalshi.com blocked our requests). That is $1.75 on 100 contracts at 50 cents, and less as the price moves toward 0 or $1. Some markets add a maker fee at a quarter of that rate. There is no settlement fee. ACH, wire and crypto deposits carry no Kalshi fee, while debit card and PayPal deposits cost up to 2%, according to the [help center](https://help.kalshi.com/en/articles/13823805-fees).

**Rails.** Debit card (including Apple Pay and Google Pay), ACH, PayPal, Venmo, Cash App for deposits only, wire and crypto, with a $10 minimum deposit, per the [transfers FAQ](https://help.kalshi.com/en/articles/13823791-transfers-faq). Kalshi lists the supported crypto assets and networks only inside the app.

**Markets.** Sports, politics, economics, crypto, weather, culture and company metrics, plus [combos](https://help.kalshi.com/en/articles/13823820-combos) that pay at most $1 per contract and cannot be cancelled once filled.

**Resolution.** Kalshi decides. Its help center says that ["Kalshi determines the market's outcome based on these rules and the information from the source"](https://help.kalshi.com/en/articles/13823826-market-outcomes) named in each contract. The [rulebook](https://kalshi-public-docs.s3.amazonaws.com/regulatory/rulebook/Kalshi%20DCM%20Rulebook%20v.1.32.docx.pdf) gives Kalshi "sole discretion to interpret a Contract's Terms and Conditions," and contested cases go to an internal Outcome Review Committee whose "determinations... are final and not subject to review." There is no appeal for traders. You can file a "Request to Settle," and the markets team reviews it.

**Regions and KYC.** Kalshi is open internationally, with a list of countries where trading is restricted in the [member agreement](https://kalshi-public-docs.s3.amazonaws.com/regulatory/agreement/kalshi_member_agreement.pdf) that includes the UK, Canada, France, Italy, Australia, Singapore, the UAE and China. Its help center, member agreement and rulebook name no US states where its own app is restricted, though kalshi.com pages that might carry state notes blocked our reads. You must be 18 (the agreement says the age of majority in your state) and pass ID verification with a driver's license or passport.

**What went wrong.** On December 23, 2025, Kalshi halted and cancelled its December core CPI market ["due to a technical error"](https://kalshi-public-docs.s3.amazonaws.com/regulatory/notices/December%2023%2C%202025%20-%20Exchange%20Notice%20-%20Market%20Halt%20%28KXCPICORE-25DEC%29.pdf), refunding everyone at their entry cost. Kalshi also reserves the right to cancel trades it judges erroneous. Its notices show trade reviews on sports markets in July and October 2025 and in September 2026. If Kalshi cancels or adjusts a trade because of your own order error, the rulebook charges you $3,000.

## Polymarket US

[Polymarket US](https://polymarket.us) is a separate exchange from polymarket.com, with separate accounts. Polymarket describes it as ["a fiat-based, US-regulated platform operating as a designated contract market (DCM) and derivatives clearing organization (DCO) under CFTC oversight."](https://docs.polymarket.us/learn/home.md) It is the second-largest venue by volume, with open interest of about $194 million on December 14.

**Custody.** Dollars in an exchange account, not crypto in a wallet. Polymarket's docs say ["Your funds are kept in a dedicated customer account that is separate from Polymarket US's operating funds. Polymarket US cannot access or use your money."](https://docs.polymarket.us/learn/faq/money-safety.md) The docs don't name the bank. Since December 9, accounts with $25,000 or more in open positions earn [3.5% a year](https://docs.polymarket.us/learn/trading/interest-on-open-positions.md) on them.

**Fees.** Takers on the app pay `Θ × contracts × price × (1 − price)`, where Θ falls with your trailing 30-day volume: 0.11 under $10,000, down to 0.0695 at $250,000 and up, per the [fee page](https://docs.polymarket.us/fees.md). At 50 cents that is $2.75 per 100 contracts for a small trader, more than Kalshi charges. Card, Apple Pay, Google Pay and PayPal deposits cost 2% after your first deposit. ACH, Venmo, $USDC and wire deposits are free, and withdrawals are free.

**Rails.** Deposits by ACH, Venmo, $USDC, wire, debit or credit card, Apple Pay, Google Pay, Link and PayPal. Withdrawals by debit card, ACH, Apple Pay, PayPal, Venmo and $USDC, and every withdrawal is reviewed. So a crypto user can fund with $USDC, but the position itself is a dollar balance at the exchange.

**Markets.** Sports, politics, crypto, economics, weather, tech, culture and commodities, plus combos.

**Resolution.** The exchange decides "using publicly verifiable information," and ["All resolutions are final in accordance with the Polymarket US Exchange Rulebook."](https://docs.polymarket.us/learn/markets/market-resolution.md) No user dispute process is published. Crypto markets settle on CF Benchmarks and commodity and index markets on Chainlink data streams.

**Regions and KYC.** US only, and for now [iOS only](https://help.polymarket.com/en/articles/15458828-website-vs-app-what-s-the-difference), with Android listed as coming soon. Full KYC is required before you deposit, including your Social Security number. Its docs name no excluded states.

## Polymarket International

[Polymarket](https://polymarket.com) on Polygon is the original crypto prediction market and still the largest onchain one. DefiLlama shows $291 million locked in its contracts on December 15. Read our [Polymarket ecosystem guide](/definitive-guide-to-the-polymarket-ecosystem.html) for the tools and frontends built around it.

**Custody.** Your funds sit in a smart wallet on Polygon. The docs say ["Polymarket never takes possession of your funds"](https://docs.polymarket.com/polymarket-101.md) and that deposit wallets hold your $pUSD and outcome tokens. On April 28, 2026, $pUSD replaced $USDC.e as collateral. It is a token [backed 1:1 by $USDC](https://docs.polymarket.com/concepts/pusd.md) through a wrap contract that has an admin pause. The fine print matters in two places. First, deposit wallets created after June 29, 2026 are upgradeable proxies, ["allowing Polymarket to send implementation upgrades without changing their addresses"](https://docs.polymarket.com/trading/wallets-auth.md). You can opt out, but an opted-out wallet gets no future security fixes. Second, if you signed up with email, your key is a Magic embedded wallet that you can [export](https://help.polymarket.com/en/articles/13364258-how-do-i-export-my-key), but which signs inside the web page without a confirmation window.

The website is where both 2026 drains happened. On June 25, Polymarket [said](https://x.com/PolymarketTrade/status/2070155882906730671) a compromised vendor had injected "a malicious script into our frontend for some users" and promised full refunds. On October 29, a hijacked DebugBear monitoring script sold email users' positions without any prompt and asked wallet users to sign a transfer of their outcome tokens, and Polymarket paused trading and its relayer. We covered the mechanics in [Polymarket Drained Again](/polymarket-debugbear-frontend-drain.html) and the [reimbursement promise](/polymarket-provider-compromise.html). On October 30, a [thread by Josh Stevens](https://x.com/devjoshstevens/status/2116254421369655514), reposted by Polymarket's main account, said 95% of affected wallets had been refunded in full and $3.9 million returned to traders. We found no post-mortem on Polymarket's site or docs. The thread points to a write-up on Discord, which we did not read. An earlier May incident drained about $600,000 from a Polymarket operations wallet through a leaked key, not from users ([details](/polymarket-key-compromise.html)). Since December 7, a direct onchain withdrawal after a wallet pause waits 48 hours, and you can set a [withdrawal allowlist](https://help.polymarket.com/en/articles/18323576-withdrawal-allowlist) that takes 48 hours to change.

**Fees.** Makers pay nothing. Takers pay `feeRate × shares × price × (1 − price)`, with the rate set by category in the [fee docs](https://docs.polymarket.com/trading/fees.md): 0.05 for sports, finance, tech, election markets and 5- and 15-minute crypto markets, 0.01 for most other crypto, economics, culture and weather, and zero on geopolitics. At 50 cents on a sports market that is $1.25 per 100 shares. Polymarket charges no deposit or withdrawal fee. Withdrawals swap $pUSD back to $USDC through a Uniswap pool that the docs warn "may be exhausted" at times.

**Rails.** Deposit $USDC or $USDC.e from Ethereum, Polygon, Arbitrum, Base, Optimism, BNB Chain, Solana, Bitcoin, Tron and several other chains, according to the [supported assets page](https://docs.polymarket.com/trading/bridge/supported-assets.md). Polymarket's fee page notes that intermediaries such as Coinbase or MoonPay may charge their own fees.

**Markets.** The widest catalog of any venue here: politics, sports, crypto, economics, culture, weather and mention markets, plus sports combos. Perpetual futures are a separate product.

**Resolution.** UMA's optimistic oracle. A proposer posts a bond of about $750 and asserts an outcome, and anyone can dispute within two hours by posting the same bond. A second dispute sends the question to a vote of UMA token holders, which takes four to six days in total, according to Polymarket's [dispute guide](https://help.polymarket.com/en/articles/13364551-how-are-markets-disputed). That guide also says ["Polymarket is non-custodial and cannot alter or reverse market resolutions."](https://help.polymarket.com/en/articles/13364551-how-are-markets-disputed) Short crypto up/down markets skip UMA and settle on a Chainlink price stream.

Escalated disputes can take days and have drawn complaints. In July 2025, an anonymous post on UMA's forum [called for slashing](https://discourse.uma.xyz/t/2225) voters who were choosing "too early" on Polymarket's market about whether Zelensky would wear a suit, after the market's July 1 deadline had passed. Separately, UMA's November 2026 [Dispute Router proposal](https://discourse.uma.xyz/t/2326) says disputes of answers proposed before the event could be resolved, which the vote returns as "too early," made up 1,556 of 3,166 oracle votes over the prior 12 months. It would let a Risk Labs council settle those without a vote. The proposal also credits whitelisted proposers with bringing incorrect proposals to their lowest rate yet. It had not taken effect when we checked.

**Regions and KYC.** The US is blocked: Polymarket says US users "cannot deposit funds or place trades on the website." The UK, France, Germany, Italy, Poland, Australia, Singapore and others are close-only, and Cuba, Iran, North Korea and Syria are fully blocked, per the [geographic restrictions page](https://help.polymarket.com/en/articles/13364163-geographic-restrictions). Polymarket publishes no KYC requirement for trading, and you must be 18.

**Volume note.** DefiLlama's series for Polymarket International fell from an average of $80 million a day in November to about $25 million a day from December 8 to 14. On December 1 and 2, Polymarket started creating new markets on new [Protocol V2](https://docs.polymarket.com/changelog/predictions.md) contracts, and the DefiLlama adapter we read counts fills on the older CTF exchange contracts only. December figures are probably undercounted, which is why this guide uses November.

## Robinhood

[Robinhood's prediction markets hub](https://robinhood.com/us/en/support/articles/robinhood-event-contracts) is the simplest way in if you already have a Robinhood account. It doesn't run an exchange of its own for most contracts. Robinhood Derivatives, a registered futures commission merchant, routes orders to Kalshi, ForecastEx, Crypto.com's exchange, or Rothera, an exchange and clearinghouse owned by a Robinhood and Susquehanna joint venture, which [started taking](https://robinhood.com/us/en/newsroom/the-world-cup-is-now-trading-on-robinhood-and-rothera) World Cup and baseball contracts in June 2026.

**Custody.** Your money moves into a separate derivatives account at the FCM while you trade. Robinhood says ["Event contract buying power is separate from your brokerage account and crypto account,"](https://robinhood.com/us/en/support/articles/event-contracts-buying-power/) and funds are swept between them automatically.

**Fees.** Since June 1, 2026, Robinhood charges a commission of 10% × price × (1 − price) per contract (5% with Gold), plus up to $0.01 per contract in exchange fees, per its [fee schedule](https://cdn.robinhood.com/assets/robinhood/legal/RHD_Fee_Schedule.pdf). Its [help article](https://robinhood.com/us/en/support/articles/robinhood-event-contracts) adds a cap of $0.01 per contract on the commission, which the fee schedule does not mention. With the cap, 100 contracts at 50 cents cost $1 in commission plus up to $1 in exchange fees. On Robinhood's own example, 100 Yes contracts at 90 cents cost $91.90 without Gold and $91.45 with it.

**Rails, markets and resolution.** Bank transfer, debit card or wire, in dollars, per the [buying power page](https://robinhood.com/us/en/support/articles/event-contracts-buying-power/). Sports, politics, economics, crypto prices, weather, commodities and entertainment, with combos. Robinhood doesn't settle anything itself: ["The exchange's determination is final. Robinhood can't override exchange settlement."](https://robinhood.com/us/en/support/articles/how-event-contracts-work/)

**Regions and KYC.** US residents 18 and over with an individual brokerage account and an approved derivatives account. Robinhood publishes its state limits: no sports contracts in Maryland, Michigan, Nevada, Ohio or Louisiana, and no sports, culture, election or politics contracts in Utah.

## Coinbase

Coinbase [rolled out prediction markets](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000011/q425shareholderletter.htm) in the US with "initial market flow powered by Kalshi," according to its Q4 2025 shareholder letter, and its [Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000122/coin-20260930.htm) credits the launch of prediction markets trading with offsetting part of a drop in consumer transaction revenue. Coinbase's live pages blocked our reads, so the rest comes from an [archived July 2026 copy](https://web.archive.org/web/20260727231304/https://www.coinbase.com/prediction-markets) of its prediction markets page. Trades go through Coinbase Financial Markets, a registered futures commission merchant, and you fund them with the USD and $USDC cash in your Coinbase account. Outcomes are decided by "an independent, regulated exchange" using the source named in each contract. Kalshi's clearinghouse lists Coinbase Financial Markets as one of its clearing [FCMs](https://kalshi-public-docs.s3.amazonaws.com/regulatory/klear-disclosures.json). Fees are shown only on the order page, and in July access was still "limited to a subset of U.S. users." Check fees and availability in the app.

## Crypto.com

Crypto.com runs its own exchange, Crypto.com | Derivatives North America (CDNA), which also supplies contracts to Robinhood. Crypto.com calls CDNA ["a CFTC-regulated exchange and clearinghouse"](https://crypto.com/us/prediction/learn/what-are-event-contracts), and its prediction and sports contracts trade in the Crypto.com app and on the web.

**Custody and rails.** You open a separate account with CDNA, and trades are paid from your USD cash account. You can fund in dollars by ACH or wire, or use Crypto Funding to convert crypto to dollars before trading. The help pages we read don't say where CDNA holds customer cash.

**Markets.** Sports (winners, spreads, totals, player props, esports and combos), plus politics, economics and finance contracts under [Prediction Trading](https://help.crypto.com/en/articles/11373970-prediction-trading).

**Fees.** The same taker formula as Kalshi, `0.07 × C × P × (1 − P)`, and a maker rate of 0.0175, with no fee at settlement, per its [sports event trading page](https://help.crypto.com/en/articles/10208780-sports-event-contracts). Crypto, FX, commodity and index contracts cost $0.02 per contract.

**Resolution.** CDNA settles on the result from the named data provider, may open an outcome review before settlement, and states that ["The Exchange has the discretion to adjust any settlement if the market was settled in error due to a human or technical issue."](https://help.crypto.com/en/articles/10208780-sports-event-contracts) That cuts both ways: errors can be fixed, and a settlement you were paid on can be changed.

**Regions and KYC.** US only, with government ID, proof of address and a selfie. The help pages we read name no excluded states.

## Predict.fun

[Predict.fun](https://predict.fun) is the largest onchain venue after Polymarket by DefiLlama volume, trading in $USDT on BNB Chain. It had about $7.5 million locked on DefiLlama on December 15.

**Custody.** A smart-contract wallet created through Privy and ZeroDev. Predict's docs say ["Predict cannot access your private keys"](https://docs.predict.fun/knowledge-base/wallets), and orders are matched offchain and settled onchain. On October 27, 2026, Predict [reported](https://x.com/predictdotfun/status/2115089547528950108) about 400,000 $USDT in unauthorized transfers from users' wallets and said its API documentation site, "hosted by a third-party provider, may have been compromised." It promised full reimbursement and a post-mortem. We found neither a completed-reimbursement notice nor the post-mortem on December 15.

**Fees and rails.** Makers pay nothing, and takers pay 0.018% to 2% depending on share price, per the [fee page](https://docs.predict.fun/the-basics/predict-fees-and-limits). Deposits and withdrawals run through Fun.xyz, which takes card, bank transfer or crypto from other chains.

**Markets.** Binary and multi-outcome markets and near-certain "bond" markets, per the [quickstart](https://docs.predict.fun/the-basics/quickstart), plus short [up/down markets](https://docs.predict.fun/developers/chainlink-price-markets) on crypto and stock prices.

**Resolution.** The docs disagree with each other. The resolution page says ["As of March 2026, all new markets on Predict are served by UMA's Optimistic Oracle"](https://docs.predict.fun/knowledge-base/how-resolution-works-on-predict), with bonds and a token-holder vote on a second dispute. The [quickstart](https://docs.predict.fun/the-basics/quickstart) still says "Predict's outcomes are proposed by AI workflows and reviewed by our in-house team." Crypto up/down markets settle on an outside price feed (Chainlink Data Streams, per the docs), and that is where Predict has had trouble: it said it would pay about 110,000 $USDT in compensation after [stale prices](https://x.com/predictdotfun/status/2128082498748072137) resolved several markets on December 2, and said it would pay about 175,000 $USDT after a [data-provider outage](https://x.com/predictdotfun/status/2131766183754162500) affected 35 rounds on December 11.

**Regions and KYC.** Not available in the US, UK, France, Ontario, Singapore, Poland, Thailand, Australia, Belgium or Taiwan, per its [terms](https://docs.predict.fun/terms-of-service). Predict publishes no KYC requirement.

## Hyperliquid Outcome Markets (HIP-4)

Hyperliquid added [outcome markets](https://hyperliquid.gitbook.io/hyperliquid-docs/hyperliquid-improvement-proposals-hips/hip-4-outcome-markets) to its chain in May 2026. They trade on the same order book and in the same account as Hyperliquid perps, settle in $USDC, and use no leverage. On December 15, Hyperliquid's API listed 326 outcomes from five deployers, covering crypto prices, NBA and European football matches, season winners and Federal Reserve rate decisions. We compared the design with Polymarket in [HIP-4 vs Polymarket](/hyperliquid-hip4-vs-polymarket.html).

**Custody.** Positions sit in your Hyperliquid account, controlled by your wallet key, on a chain run by Hyperliquid's validators. $USDC arrives natively or through Circle's transfer protocol, and the [legacy Arbitrum bridge](https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/usdc) holds less than 10% of the $USDC on Hyperliquid.

**Fees.** Outcome trading ["only charges fees when closing or settling, not when opening"](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees), and earns no rebates. Deployers can add their own fee on top. The fees page gives no separate base rate for outcomes, so check the order ticket.

**Resolution.** Recurring crypto markets settle automatically on Hyperliquid's own mark price. Every other market is settled by the deployer that listed it. Validators vote on the templates deployers must use, deployers must meet a $HYPE staking requirement, and the [deployer docs](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/hip-4-deployer-actions) say ["Markets that contradict their template's semantic restriction are considered malformed and slashable by validators."](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/hip-4-deployer-actions) Hyperliquid publishes no dispute process for traders, and we found no contested settlement on record.

**Regions and KYC.** Hyperliquid's trading terms could not be read by our tools, and its docs do not cover regions or KYC for traders, so check the terms in the app for your country.

## Opinion

[Opinion](https://opinion.trade) is a BNB Chain venue with an offchain order book and onchain settlement in $USDT. DefiLlama put its November volume at $207 million, though its December daily volume on DefiLlama has been erratic, with about $10,000 on the most recent day.

**Custody.** You keep your own wallet (a browser wallet, or a login with Google or X), and Opinion relays orders "only within the permissions conferred by your signed instructions," per its [terms](https://docs.opinion.trade/legal/terms-of-use).

**Fees.** Takers pay 0% to 1% and makers pay nothing, with a $5 minimum order, $0.25 minimum fee and $5 minimum withdrawal, according to the [fee page](https://docs.opinion.trade/trade-on-opinion.trade/fees).

**Markets.** Yes/No markets on real-world events. Opinion does not list its categories in its docs.

**Resolution.** Opinion says ["most markets are resolved through Opinion AI"](https://docs.opinion.trade/trade-on-opinion.trade/resolution), its own oracle. Anyone can dispute within a window that is "typically 2-hour long" by staking the larger of 1% of the market's open interest or 1,000 $OPN, which is returned with a reward if the dispute succeeds and forfeited if not ([dispute rules](https://docs.opinion.trade/trade-on-opinion.trade/dispute)). Each resolution can be disputed once.

**Regions and KYC.** Blocked in the US, UK, France, Ontario, Singapore, Poland, Thailand, South Korea, China, Taiwan, Hong Kong and the EU and EEA. No upfront KYC, though Opinion can ask for identity and source-of-funds information.

## Faded, Gone or Unverifiable

- **Limitless** is still live on Base, and its docs say ["Your USDC always lives in your wallet on Base."](https://docs.limitless.exchange/user-guide/wallet-types.md) Its volume collapsed from $251 million in May 2026 to under $1 million in November on DefiLlama, which tracks its newest contracts, and in a sample of 50 active markets from its own API on December 15, almost all showed no trades. It is not available in the US.
- **Myriad** still runs, now mainly on BNB Chain in $USD1, but the eight open dollar markets in its API traded about $23 combined in the 24 hours before we checked. Resolution ["is managed by the Myriad team based on the Market Rules."](https://docs.myriad.markets/trading)
- **Drift BET** is gone. Drift was drained of about $295 million on April 1, 2026, which its foundation attributes to a DPRK-linked group ([recovery plan](https://drift.trade/updates/recovery-plan-for-affected-users)). Its successor Velocity removed prediction markets in the fork, per its [migration notes](https://docs.velocity.exchange/developers/migrate-from-drift.md), and Velocity itself is [closing on December 31](/velocity-wind-down-withdrawal-deadlines.html).
- **OmenX** posted $421 million in November volume on DefiLlama, but it [describes](https://x.com/OmenX_Official/status/2057083953199428054) the wallet it creates for you as custodial, it is closed to US users, and its site blocked our reads, so we could not check its fees or how it resolves markets.

## Other US Options

[FanDuel Predicts](https://predicts.fanduel.com/), launched with CME Group, says it is available nationwide through the FanDuel app. Interactive Brokers lets you trade event contracts listed on Kalshi, ForecastEx and CME Group from [one platform](https://forecasttrader.interactivebrokers.com/). We did not review either one's custody terms or fees for this guide.

## Prediction Market Apps Compared

| App | Who holds the money | Who resolves | Nov 2026 volume | Taker fee at 50¢ (per 100) | US | KYC |
|---|---|---|---|---|---|---|
| [Kalshi](https://kalshi.com) | Kalshi Klear clearinghouse | Kalshi, internal committee final | $20.3B | $1.75 | Yes | Yes |
| [Polymarket US](https://polymarket.us) | Exchange customer account | Exchange, final | $3.5B | $2.75 (small traders) | Yes, iOS | Yes |
| [Polymarket International](https://polymarket.com) | Your smart wallet ($pUSD) | UMA oracle and token vote | $2.4B | $0 to $1.25 by category | Blocked | No |
| [Robinhood](https://robinhood.com/us/en/support/articles/robinhood-event-contracts) | Robinhood Derivatives (FCM) | Listing exchange | Not published | $1 + up to $1 exchange fee | Yes, state limits | Yes |
| [Coinbase](https://web.archive.org/web/20260727231304/https://www.coinbase.com/prediction-markets) | Coinbase Financial Markets (FCM) | Listing exchange (Kalshi at launch) | Not published | In app | Rolling out | Not verified |
| [Crypto.com](https://crypto.com/us/prediction/learn/what-are-event-contracts) | CDNA account | CDNA | Not published | $1.75 | Yes | Yes |
| [Predict.fun](https://predict.fun) | Your smart wallet ($USDT) | UMA, AI and team (docs conflict) | $390M | Up to 2% | Blocked | Not published |
| [Hyperliquid outcomes](https://app.hyperliquid.xyz) | Your Hyperliquid account | Staked deployer, validators can slash | $253M | Charged on close only | Check terms | Check terms |
| [Opinion](https://opinion.trade) | Your wallet ($USDT) | Opinion AI, staked dispute | $207M | Up to 1% | Blocked | Not upfront |

Volume is DefiLlama's dollars-paid basis. Fees exclude deposit costs and change often.

## Which Prediction Market App Should You Pick

- **You are in the US and want the deepest markets:** Kalshi. It has the most volume and fees at the low end of the US apps, and it publishes its rulebook and every market halt. Accept that Kalshi alone decides contested outcomes.
- **You are in the US and already use a broker:** Robinhood or Coinbase put exchange-listed contracts next to your other accounts. You pay a broker commission on top, and Robinhood blocks some categories by state.
- **You want Polymarket's markets from the US:** Polymarket US, on iOS. Its small-trader fees are higher than Kalshi's, and it is a separate account from polymarket.com.
- **You are outside the US and want to keep custody:** Polymarket International. Use an external wallet rather than email login, set a withdrawal allowlist, and close the tab when you're done. Both 2026 drains ran through the website, not the contracts.
- **You already trade on Hyperliquid:** its outcome markets share your account, so there's no deposit step. The resolution model is newer and less tested than UMA's.
- **You trade on BNB Chain:** Predict.fun has the volume, but its short crypto markets had price-feed failures twice this month, so read their rules before trading them.

Whichever app you use, read the resolution source in the market rules before you buy, not after. Most incidents in this guide came from a data feed, a vote, a website or an admin key, not from a bug in the contracts holding the money. Keep only what you are trading in the account, and withdraw winnings once a market settles.
