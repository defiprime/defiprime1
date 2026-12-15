---
date: 2026-12-15T11:26:38+00:00
git-date:
layout: blog
title: "Best Stablecoin Yield in 2026: Where to Earn on $USDC"
pagetitle: "Best Stablecoin Yield in 2026: Where to Earn on $USDC"
url: /where-to-earn-yield-on-stablecoins.html
h1title: "Where to Earn Yield on Stablecoins in 2026"
metadescription: "Stablecoin yield compared: Aave, Morpho vaults, $sUSDS, Spark, Maple, $sUSDe, $USDY, Aave App, MetaMask Money, Coinbase, PayPal, Kraken and Binance."
category: blog
featured-image: /images/blog/where-to-earn-yield-on-stablecoins-ogp.png
intro: "A practical guide to earning yield on dollar stablecoins, sorted by where the yield comes from and who can lose the principal. We compare Aave, Morpho vaults, the Sky Savings Rate, Spark Savings, Maple $syrupUSDC, Ethena $sUSDe, Ondo $USDY, the Aave App, MetaMask Money, Phantom Cash, Ether.fi Liquid, and the custodial programs at Coinbase, PayPal, Kraken and Binance."
author: sawinyh
tags: ["Guide", "Yield"]
---

*Updated December 15, 2026. Rates were read that morning from DefiLlama's [yields API](https://yields.llama.fi/pools) and, where noted, straight from the contracts at Ethereum block 26,635,356. Product terms come from each provider's own pages, read the same day. Coinbase blocks automated readers, so its terms come from Wayback Machine copies of its own pages dated December 2 and December 14, 2026, and July 31, 2026 for the wallet app's rewards page. Every rate below floats, and promotional rates end.*

## Where Stablecoin Yield Comes From

A stablecoin does nothing on its own. If it pays you, somebody else is paying, and the useful question is who, and what happens to your dollar if they can't.

Start with the benchmark. On December 14, 2026 the 13-week US Treasury bill yielded 4.39% on a coupon-equivalent basis, according to the Treasury's [daily bill rates](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_bill_rates&field_tdr_date_value=2026). The next morning, $USDC supplied to Aave's main Ethereum market earned about 3.16% and the Sky Savings Rate was 3.80%. The plainest DeFi rates sat below a T-bill, which is the gap we wrote about in [The 40 Basis Point Illusion](/defi-yield-risk-premium.html).

Almost every product below gets its yield from one of four places:

- **Borrowers.** Lending markets and vaults lend your stablecoins against collateral. If collateral can't be sold fast enough in a crash, or a contract or oracle fails, the shortfall lands on depositors. You also wait in line when most of the pool is lent out.
- **Treasury bills and bank deposits.** Tokenized Treasury products pass through reserve income, minus fees. The risk sits with the issuer, its custodian and its legal structure, not with DeFi borrowers.
- **Trading carry.** Ethena earns funding and basis from hedged derivatives positions. When that carry turns negative, Ethena's Reserve Fund is meant to absorb it, and past that, the backing.
- **The company paying you.** Coinbase, PayPal, Kraken and Phantom pay rewards themselves to keep your balance on their platform. Coinbase calls its program a loyalty program it funds. You don't lose principal to the reward, but your dollars sit in a custodial account or a company-issued stablecoin, and the rate can vanish with a notice email.

So the test for this guide is simple: **where does the yield come from, and who can lose the principal?** A rate well above the T-bill means someone is taking a risk the T-bill doesn't carry: borrower credit, leverage, derivatives funding, a curator's judgement, or a subsidy that will be withdrawn. Each section names which.

## Aave

[Aave](/product/aave) is the biggest lending market in this guide, with about $13.1 billion in TVL on DefiLlama ([API](https://api.llama.fi/tvl/aave)) on December 15. You supply stablecoins, receive interest-bearing aTokens, and borrowers who posted crypto collateral pay the interest. On December 15 the Ethereum Core market paid about 3.16% on $USDC (30-day average 3.33%) and about 2.63% on $USDT. Base $USDC paid about 3.19%. There is no KYC and no account: the contracts serve any wallet.

**Who can lose the principal.** Suppliers, if borrowers' collateral falls faster than liquidators can sell it, or if a contract or price feed fails. Aave has no lockup, but its [help center](https://aave.com/help/supplying/withdraw-tokens) says a withdrawal returns your assets "provided there is sufficient liquidity in the pool." The money that is lent out stays lent out until borrowers repay or new supply arrives.

That condition was tested on October 29, 2026. After the Binance hot-wallet exploit, Aave's guardians froze 175 V3 reserves across 16 networks and 117 V4 reserves so the attacker couldn't use stolen funds as collateral. Withdrawals and repayments stayed open, and Aave's [incident thread](https://governance.aave.com/t/binance-hot-wallet-exploit-aaves-response/25954) says the exploiter's position was over-collateralised and did not put suppliers at risk. But with new supply frozen, every withdrawal pushed utilisation up, and the thread reports it reached 92% to 100% on some reserves. Guardians began a four-wave unfreeze the following day. Our [coverage of the freeze](/aave-freezes-markets-after-binance-breach.html) has the details.

**The clearest price of risk in DeFi.** Aave also lets you stake your $aUSDC in Umbrella, its backstop. On December 15 that position earned about 5.68%, roughly 2.5 points more than plain supply. The extra yield is payment for this, in Aave's [own words](https://aave.com/help/umbrella/stake): stakers accept "that their assets may be slashed in the event of a shortfall to cover any protocol deficits." Slashing is automatic and each staked asset covers only its own market on the same network. Taking the 5.68% makes you an insurer for Aave's $USDC market.

## Morpho Vaults

[Morpho](/product/morpho) held about $8.4 billion on DefiLlama on December 15. Its lending markets are isolated, one collateral and one loan asset each, and most depositors don't use them directly. They deposit into a vault where a curator, such as Steakhouse Financial or Gauntlet, picks the markets, sets caps and takes a fee. Our [DeFi vaults guide](/defi-vaults-guide.html) covers the model in depth.

On December 15, Gauntlet's $USDC Prime vault on Base paid about 4.44% and a Steakhouse $USDC vault on Base with about $205 million paid about 4.43%. The Ethereum versions of both paid about 2.5% to 2.6%. A vault pays the blended rate of the markets it lends into, less the curator's fee, so two vaults from the same curator on the same chain can pay quite different rates.

**Who can lose the principal.** You, on the curator's market choices. Morpho's [security documentation](https://docs.morpho.org/curate/concepts/security-considerations/) says Vault V2 "realizes bad debt through automatic loss socialization," so the share price falls for every depositor. Older V1.1 vaults can't mark the share price down, so the documentation warns that "the last vault user to exit bears the full bad debt." In March 2026, curated vaults that had lent against Resolv's $USR were exposed when an attacker minted unbacked tokens, and Gauntlet paused deposits on some Morpho vaults (see our [Resolv coverage](/resolv-usr-exploit.html)). Check a vault's market list, not just its curator's name, to see what you are lending against.

Morpho vaults also sit behind app products. Morpho says Coinbase routes its [onchain $USDC lending](https://morpho.org/blog/morpho-is-now-powering-usdc-lending-on-coinbase) through vaults curated by Steakhouse Financial, and Coinbase's own FAQ currently names eligible customers in Canada for that feature. Base now packages the same plumbing for any app through [Earn & Borrow](/base-packages-stablecoin-earn-and-crypto-loans.html).

## Sky Savings Rate and Spark Savings

Deposit $USDS into Sky's savings module and you get $sUSDS, which grows at the Sky Savings Rate. [Sky.money](https://sky.money/susds) showed 3.80% on December 15, and the on-chain rate at block 26,635,356 annualizes to the same 3.80%. The $sUSDS contract held about $2.79 billion of $USDS. Sky says the rate is "funded from aggregate Sky protocol surplus," every change is voted on chain by $SKY holders, and you can withdraw at any time with no lockup.

[Spark](/product/spark), part of the Sky ecosystem, runs savings vaults that take $USDC and $USDT directly. On-chain at the same block, Spark $USDC ($spUSDC) paid 3.80% on about $208.6 million and Spark $USDT ($spUSDT) paid 4.25% on about $518.9 million. Spark's [docs](https://docs.spark.finance/user-guides/earning-savings/susdc) say these V2 vaults earn through the Spark Liquidity Layer at rates set by Spark governance, keep an idle buffer of up to $10 million for instant withdrawals, and route larger exits through withdrawal requests that are "usually fulfilled within a few minutes."

**Who can lose the principal.** Every $USDS holder, in the end. Spark's loss waterfall runs through junior risk capital, Sky's surplus buffer and $SKY backstops, and after those, "any residual losses are applied equally across all USDS holders, including Spark Savings stablecoin vaults." Spark also says it "can put vaults into recovery mode," temporarily halting withdrawals, during a potential loss event. Sky's riskier product, $stUSDS, is a different pool and appears under [What to Avoid](#what-to-avoid) below.

## Maple $syrupUSDC

[Maple](/product/maple)'s $syrupUSDC is a vault whose yield, per Maple's [FAQ](https://docs.maple.finance/syrupusdc-usdt-usdg-for-lenders/faq), comes from "fixed-rate, overcollateralized loans to institutional borrowers." On December 15 DefiLlama showed $syrupUSDC at about 4.98% and $syrupUSDT at about 4.48%. Maple's TVL was about $1.66 billion.

**Who can lose the principal.** You, if an institutional borrower defaults and its collateral doesn't cover the loan. Maple's FAQ names "credit risk and the potential for loss of principal" plainly. This is closer to private credit than to Aave: the borrowers are known firms and Maple monitors their collateral, so you rely on Maple's underwriting rather than on an on-chain liquidation engine.

**Liquidity and access.** Withdrawals join a first-in, first-out queue. Maple's [withdrawal page](https://docs.maple.finance/syrupusdc-usdt-usdg-for-lenders/risk) says "Most withdrawals are processed in under 24 hours, but could take up to 30 days," or you can sell on Uniswap or Balancer. Maple's [jurisdiction list](https://docs.maple.finance/legal/syrupusdc-and-syrupusdt-available-jurisdictions) excludes the United States and Australia, among others.

## Ethena $sUSDe

[Ethena](/product/ethena)'s $sUSDe is staked $USDe, a synthetic dollar backed by hedged positions and other assets. DefiLlama showed about 5.56% on December 15, and the staking contract held about 850.4 million $USDe at block 26,635,356. Ethena's [revenue page](https://docs.ethena.fi/backing-assets/protocol-revenue) lists four sources: funding and basis on hedged trades, lending, tokenized real-world assets, and rewards on stablecoin holdings.

**Who can lose the principal.** Ethena's design pushes losses away from stakers first: its [rewards page](https://docs.ethena.fi/protocol-overview/rewards-mechanism) says "periods of negative protocol revenue are not passed on to sUSDe," and a Reserve Fund is meant to absorb them. The fine print matters. Rewards are discretionary, and Ethena's [Reserve Fund page](https://docs.ethena.fi/protocol-overview/reserve-fund) says "The percentage of revenue allocated to the Reserve Fund is currently 0%." If negative funding, an exchange failure or a custodian failure outran the fund, the loss would hit $USDe backing, which every holder shares.

**Exits and access.** Ethena removed the $sUSDe unstaking cooldown in November ([our coverage](/ethena-susde-zero-cooldown.html)), and the contract's cooldown read zero at our block. Ethena's app [terms](https://docs.ethena.fi/resources/terms-of-service) list the United States among prohibited jurisdictions and say acquiring $sUSDe "is not offered to persons with their habitual residence or registered office in the European Union or the European Economic Area."

## Ondo $USDY

[Ondo](/product/ondo-usdy)'s $USDY is a token backed by short-term US Treasuries and bank deposits. Its [product page](https://ondo.finance/usdy) showed 3.85% on December 15, a rate "set monthly by Ondo." The structure is listed as debt issued by a bankruptcy-remote entity, Ondo Global Markets (BVI) Limited, and Ondo is explicit that the tokens "are not themselves US treasuries." It is issued on Ethereum, Solana, Arbitrum, Sui, Stellar, Sei, Mantle, Tempo and BNB Chain.

**Who can lose the principal.** Not DeFi borrowers. Your exposure is to Ondo's issuer, its custodians and the legal ring-fence around the collateral. That is the closest thing to a T-bill on this list, and at 3.85% it pays a little less than the 4.39% bill rate.

**Access.** $USDY is offered under Regulation S to non-US persons only. Minting and redeeming directly require onboarding with Ondo, and cash redemptions go by wire to non-US bank accounts.

## Aave App

The [Aave App](https://aave.com/blog/aave-app-launch) opened to everyone on iOS and Android on November 25, 2026 ([our launch coverage](/aave-app-public-launch.html)). It takes $USDC, $USDT and $GHO on eight networks and places them across Aave markets through a single savings vault. Eligible users in the US (excluding New York), the UK and the EEA can link a bank account for free deposits and withdrawals.

The advertised rate is "up to 7.25% APY," with promotions such as referrals lifting eligible accounts. The [disclosures](https://aave.com/legal/app/disclosures) call the displayed rate "indicative only" and say the Aave DAO sets the user-facing rate and keeps the spread between what the vault earns and what it credits you. For comparison, Aave's Ethereum Core $USDC market paid about 3.16% the same day.

**Custody and who can lose.** "The App does not take custody of your assets," per the disclosures: your stablecoins sit in a smart account, and the disclosures say your key is encrypted with your password and an email or phone credential and stored in encrypted form by the Aave backend. The lending risk is Aave's, described above, and the disclosures say that under stress "your withdrawal may be delayed or temporarily unavailable." The app's Balance Protection program "is not insurance," and the disclosures give no coverage amount.

## MetaMask Money

[MetaMask Money](https://support.metamask.com/trade/money-account/) is a balance of $mUSD, MetaMask's dollar stablecoin, on Monad. It earns "up to 4% APY" as standard, and a limited-time offer pays "up to ~6% APY" and runs until January 2027. MetaMask says the displayed rate is net of fees and there are no lockups or account fees.

**Where the yield comes from.** MetaMask says only that funds are deployed "Through trusted third-party DeFi platforms." The support page does not name the protocols or vaults, so you cannot check the collateral behind your yield the way you can on Aave or Morpho.

**Custody.** "MetaMask cannot access, freeze, or move your MetaMask Money balance," and it is secured by your seed phrase, but the account has no visible address and can't be exported to another wallet. MetaMask adds that it "is not a bank account, savings account, or insured deposit product." No KYC is needed to start. It is not available in the UK.

## Phantom Cash

Phantom's Cash account holds $CASH, a dollar stablecoin, and Phantom's [FAQ](https://help.phantom.com/hc/en-us/articles/44800866087443) says the account is self-custodial and "Phantom and its payment partners cannot withdraw your Cash for you." $CASH in the account earns rewards.

The rewards are paid by Phantom, not earned from lending. The program [terms](https://phantom.com/cash-rewards-terms) say "All Rewards under the Program are paid by PGI" (Phantom Global, Inc.), in $CASH. The rate is shown in the app and can vary by user, cohort, jurisdiction and balance. Phantom can change or end the program "with or without notice," and its aggregate liability for the program is capped at one hundred US dollars. Your principal risk is the $CASH issuer's reserves, not a borrower.

## Ether.fi Liquid USD

[Ether.fi](https://www.ether.fi/@0b0f6141)'s Liquid USD vault takes $USDC, $USDT or $USDT0 and spreads it across what its [docs](https://etherfi.gitbook.io/etherfi/liquid/liquid-usd-vault) call "a diversified basket of market-neutral stablecoin strategies across blue-chip DeFi protocols," on Veda's vault infrastructure. DefiLlama showed $liquidUSD at about 4.96% on December 15, with about $19.5 million deposited.

Ether.fi's [help center](https://help.ether.fi/en/articles/517109-how-liquid-works) says platform fees usually run from 0% to 2% depending on the vault, withdrawals can be queued depending on liquidity and strategy state, and "Liquid is not risk-free." US members get a separate vault instead, LiquidReserve, open only to US residents outside New York. Its withdrawals take about three days, and it uses leverage and liquidity provision, which ether.fi says carry liquidation and impermanent loss risk. **Who can lose:** you, on the strategy manager's choices, across every protocol in the basket.

## Coinbase and Coinbase Wallet

Coinbase's [$USDC rewards](https://help.coinbase.com/en/coinbase/coinbase-staking/rewards/usd-coin-rewards-faq) are not lending. Its FAQ calls them "a loyalty program funded by Coinbase" and says "Coinbase does not use or lend your USDC without your instruction." In the United States, UK, Australia, Singapore, Andorra, Gibraltar, Guernsey, the Isle of Man and Jersey you must be a Coinbase One member. The [$USDC page](https://www.coinbase.com/usdc) advertised 3.90% "exclusively with Coinbase One," with plans "starting at $4.99/month." Rewards accrue daily and pay weekly, and Coinbase says rate changes usually take effect on the first of the month. No EU country appears on the eligible list.

At 3.90%, the cheapest Coinbase One plan costs about $60 a year, so the membership only pays for itself on balances above roughly $1,540.

Coinbase's self-custodial wallet app also pays $USDC rewards. Coinbase's wallet page now says "Base App is now Coinbase Wallet" and that it is "self-custodial" ([wallet.coinbase.com](https://wallet.coinbase.com/)). Under the Base app name, Coinbase's [rewards page](https://help.coinbase.com/en/base/rewards/rewards) paid rewards on balances of at least $1, required US users to link a Coinbase account, and required users elsewhere to attest they are outside the US. The rate is set by Coinbase and shown in the app.

**Who can lose.** On Coinbase, your principal is a custodial balance, so your risk is Coinbase itself. In the wallet app, the dollars sit under your own keys and Coinbase is only paying a reward.

## PayPal $PYUSD Rewards

PayPal [pays rewards](https://www.paypal.com/us/digital-wallet/manage-money/crypto/pyusd) on $PYUSD held in a PayPal account, at an annual rate of 4% on December 15, variable. You opt in, hold at least 1 $PYUSD, and earn on your average daily balance, paid monthly in $PYUSD. PayPal pays the rewards. PayPal's page says $PYUSD is issued and held in custody by Paxos Trust Company. Eligibility is limited to markets shown in the PayPal app. Why payment companies pay for your balance is covered in [Stablecoins for Neobanks](/stablecoins-for-neobanks.html).

## Kraken Stablecoin Rewards

Kraken's [Stablecoin Rewards](https://support.kraken.com/articles/usdg-rewards-faq) page, last updated December 10, 2026, lists $USDC at up to 4.25% for Kraken+ subscribers and up to 2.00% for everyone else, for clients in the US, Canada, Australia and the UK. $USDG pays up to 4.75% and 2.00% globally outside the EEA, and $USDe pays up to 4.5% for Kraken+ on holdings up to 25,000 $USDe per user, outside Brazil, Argentina and the UAE. Kraken says "Your stablecoins are not lent out."

The page contradicts itself on who pays. Its FAQ calls the program "a loyalty initiative fully funded by Kraken," while its overview says rewards "are generated through the economics of each stablecoin's ecosystem." Either way, your principal is a Kraken custodial balance.

## Binance Simple Earn

Binance's Flexible Simple Earn is the one exchange product here that does lend your coins. Its [getting-started page](https://www.binance.com/en/support/faq/3bd1a6eba20a445da1e94bf6cfa52e80), updated November 13, 2026, says yields come from lending Simple Earn assets to other Binance users through its margin and loan products, and that extreme events could, in exceptional circumstances, cause partial or total loss. Redemptions are normally immediate but subject to daily limits. Binance's [$USDC Earn page](https://www.binance.com/en/earn/USDC) did not display a rate when we read it, so check in app. **Who can lose:** you, if Binance's margin borrowers default and Binance doesn't cover it, plus Binance's own custody risk.

## What to Avoid

- **$stUSDS.** This Sky pool lends depositors' $USDS to people borrowing against staked $SKY. Its [README](https://raw.githubusercontent.com/sky-ecosystem/stusds/master/README.md) warns that rate-setters "can set rates in a way that all funds are borrowed" and assumes a maximum rate of 50%. At block 26,635,356 the on-chain supply rate annualized to about 50%, the cap. In November the largest borrower, a company owned by Sky's cofounder with about 75 million $USDS outstanding, was the subject of a $103 million $SKY sale that Sky Frontier Foundation [said](https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital) was meant "to help restore pool liquidity and withdrawal access" (our coverage: [the stall](/sky-rune-considers-token-sale-stusds-withdrawals.html), [the sale](/sky-galaxy-token-sale-stusds-repayment.html)). SFF says $USDS and $sUSDS were not affected.
- **Leveraged stablecoin loops sold as savings.** Ethena Pay's Earn+ [targets](https://pay.ethena.fi/blog/earn-launch) up to 12% by supplying $USDe to an Aave v4 market on Avalanche, borrowing $USDT, buying more $USDe and repeating to about 11x. Ethena Pay says it "does not custody, manage, or guarantee the assets in Earn+" ([our coverage](/ethena-pay-earn-plus-leveraged-vault.html)). Its launch post warns that digital assets, including $USDe, "could lose value, including all value."
- **A headline rate with no named source.** If an app can't tell you which protocol, vault or company is paying, you can't price the risk. Treat it as a promotion until it can.

## Stablecoin Yield Compared

| Product | Yield comes from | Rate, Dec 15 2026 | Custody | Who can lose principal | Access |
|---|---|---|---|---|---|
| [Aave](/product/aave) $USDC | Overcollateralized borrowers | ~3.16% (Ethereum Core) | Your wallet, Aave contracts | Suppliers, on bad debt or contract failure | Permissionless |
| Aave Umbrella ($aUSDC staked) | Supply yield plus backstop rewards | ~5.68% | Your wallet, Aave contracts | You, by slashing | Permissionless |
| [Morpho](/product/morpho) vaults | Borrowers in curator-picked markets | ~4.4% (Base), ~2.5% (Ethereum) | Your wallet, vault contract | Depositors, on curator's markets | Permissionless |
| [Sky](https://sky.money/susds) $sUSDS | Sky protocol surplus | 3.80% | Your wallet, Sky contracts | All $USDS holders after backstops | Permissionless |
| [Spark](/product/spark) $spUSDC / $spUSDT | Spark Liquidity Layer | 3.80% / 4.25% | Your wallet, Spark vaults | All $USDS holders after backstops | Permissionless |
| [Maple](/product/maple) $syrupUSDC | Institutional loans | ~4.98% | Your wallet, Maple pool | Lenders, on borrower default | Not US, not Australia |
| [Ethena](/product/ethena) $sUSDe | Funding, basis, lending, RWAs | ~5.56% | Your wallet, Ethena contracts | $USDe holders if reserves fall short | Not US (app), not EU/EEA |
| [Ondo](/product/ondo-usdy) $USDY | Treasuries and bank deposits | 3.85% | Your wallet; issuer holds collateral | Holders, on issuer or custody failure | Non-US only |
| [Aave App](https://aave.com/blog/aave-app-launch) | Aave markets, plus promotions | Up to 7.25% | Smart account, key backup with Aave | Users, on Aave market losses | Bank link: US (not NY), UK, EEA |
| [MetaMask Money](https://support.metamask.com/trade/money-account/) | Unnamed DeFi platforms | Up to 4%; ~6% promo to Jan 2027 | Self-custodial, not exportable | Users, on undisclosed protocols | Not UK |
| [Phantom Cash](https://phantom.com/cash-rewards-terms) | Paid by Phantom | In app | Self-custodial | Not the reward; $CASH issuer | In app |
| [Ether.fi Liquid USD](https://www.ether.fi/@0b0f6141) | Market-neutral DeFi strategies | ~4.96% | Vault contract | Depositors, on strategy losses | US members get LiquidReserve instead |
| [Coinbase](https://www.coinbase.com/usdc) | Paid by Coinbase | 3.90% with Coinbase One | Custodial | Coinbase failure | Coinbase One in US, UK, AU, SG |
| [PayPal](https://www.paypal.com/us/digital-wallet/manage-money/crypto/pyusd) $PYUSD | Paid by PayPal | 4% | Custodial | PayPal or Paxos failure | Eligible markets |
| [Kraken](https://support.kraken.com/articles/usdg-rewards-faq) $USDC | Paid by Kraken (page is contradictory) | Up to 4.25% (Kraken+), 2% | Custodial | Kraken failure | US, Canada, AU, UK |
| [Binance](https://www.binance.com/en/support/faq/3bd1a6eba20a445da1e94bf6cfa52e80) Simple Earn | Margin and loan borrowers | In app | Custodial | Users, on borrower losses Binance doesn't cover | In app |

## Which Stablecoin Yield Should You Pick

- **You want self-custody and the fewest moving parts:** $sUSDS or plain $USDC supply on Aave. You will earn about 3.2% to 3.8%, below a T-bill, in exchange for withdrawing any time from your own wallet.
- **You are in the US and want an app with a bank link:** the Aave App, if you accept Aave market risk and read the rate as a ceiling. MetaMask Money is simpler but won't say where your yield is earned.
- **Your dollars already sit on an exchange:** Kraken+ or Coinbase One pay 3.90% to 4.25% on $USDC, and both say your coins are not lent out. Do the subscription math first.
- **You are outside the US and want the closest thing to a T-bill:** Ondo $USDY at 3.85%.
- **You want roughly 4.4% to 5.6% and know what you are underwriting:** Morpho vaults on Base (curator and borrower risk), Maple $syrupUSDC (institutional credit, non-US only) or Ethena $sUSDe (derivatives funding and exchange risk, not for US or EU residents). Split across them rather than picking the highest number.
- **You see 10% or more on a dollar:** find out who is paying. In December 2026 the answers were leverage (Earn+) and a stressed pool paying depositors to stay ($stUSDS).

None of these products is a bank account, and none carries deposit insurance. With 13-week T-bills at 4.39% and the plainest DeFi rates below that, anything paying more is paying you to hold a specific risk: a borrower who might default, a curator who might misjudge a market, a funding rate that might flip, or a company that might change its mind. Size each position as if that risk will happen. Our [yield aggregators](/yield-aggregators), [lending](/decentralized-lending) and [stablecoins](/stablecoins) listings track the wider market.
