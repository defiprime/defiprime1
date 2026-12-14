---
layout: blog
title: "Kraken rolls out bitcoin-backed Onchain Borrow through Tydro"
url: /kraken-onchain-borrow-bitcoin-tydro.html
h1title: "Kraken rolls out bitcoin-backed Onchain Borrow through Tydro"
pagetitle: "Kraken Onchain Borrow routes bitcoin-backed loans to Tydro"
metadescription: "Kraken's Onchain Borrow uses wrapped bitcoin on Ink for USDC loans, with an 84% borrowing limit, variable rates and protocol-level liquidations."
category: blog
featured-image: /images/blog/kraken-onchain-borrow-bitcoin-tydro-ogp.png
intro: "Kraken is rolling out bitcoin-backed borrowing through Tydro on Ink, bringing protocol liquidation risk into its exchange interface."
author: sawinyh
tags: ["News"]
date: 2026-12-14T16:22:56+00:00
---

Kraken is rolling out Onchain Borrow, a product that lets Kraken Pro users borrow $USDC against bitcoin through Tydro on Ink. Its [product documentation, updated December 14, 2026](https://support.kraken.com/articles/onchain-borrow), sets a maximum initial loan-to-value ratio of 84%, with liquidation eligibility at 87%.

Access is gradual across Kraken Pro web and the app. The product is unavailable in the United Arab Emirates. Canadian users cannot use borrowed funds for trading, while Australian loans cannot be used for personal, domestic or household purposes. An account without access may still be waiting for the rollout.

Kraken provides access to the third-party lending protocol through an embedded self-custodial wallet. The exchange does not lend, fund or guarantee the loans. Its disclosure calls the wallet access service unregulated and says the product carries no investor or deposit protection.

## Bitcoin becomes onchain collateral

Opening a loan creates an embedded wallet linked to the user's Kraken account, separate from wallets used for DeFi Earn or Vaults. Bitcoin posted as collateral is converted into $kBTC on Ink, although Kraken continues to display the collateral as $BTC. A proxy contract controlled by the embedded wallet supplies the wrapped asset to Tydro and holds the loan position.

Tydro sends the borrowed $USDC to the embedded wallet, which transfers it to the user's Kraken account. Collateral stays locked onchain while it secures the debt. Released collateral is converted back into bitcoin before returning to the exchange account.

The wrapped collateral depends on Kraken custody. Kraken's [$kBTC documentation](https://www.kraken.com/kbtc) describes a token backed by bitcoin held in Kraken custody. The user controls the embedded loan wallet, while Kraken holds the bitcoin that backs the wrapped collateral.

Each loan transaction requires the user's approval through a security check. Trusted devices complete that check automatically; other devices require identity verification. Kraken warns users not to send funds directly to the embedded wallet or proxy addresses, saying they will be unable to access funds sent there. The addresses are for loan operations, not ordinary deposits.

[Tydro's FAQ](https://tydro.com/faq) describes a permissionless protocol accessible through its own interface, smart contracts and third-party integrations. It also says available liquidity and asset borrow caps constrain borrowing. Borrowing within the collateral limit displayed by Kraken still requires available funds in the lending market and room under its borrow caps.

## Variable debt with no maturity date

Onchain Borrow has no fixed term or scheduled repayment. Users can repay part or all of the debt using $USDC in their Kraken account. There is no origination or exit fee, and Kraken covers network fees for borrowing, repayment and collateral changes. Tydro may separately subsidize the rate shown to Kraken users.

The displayed APR combines the protocol rate with a Kraken fee. Kraken can change its fee for existing loans as well as new ones, and the support page says users receive no notification when the rate changes. The loan page is where borrowers must check the current rate.

Debt accrues continuously in $USDC and compounds on the outstanding balance. Kraken shows the total amount due without separating principal and interest. Full repayment includes a small buffer to cover debt accrued while the transaction completes, so the account needs sufficient funds beyond the displayed amount due to close the position.

[Tydro's broader documentation](https://docs.tydro.com/) describes fixed-rate, floating-term borrowing, but Kraken gives different rate terms for this product. Kraken expressly labels Onchain Borrow's all-in rate variable and changeable at any time. Borrowers accessing Tydro through Kraken are subject to those variable-rate terms, despite the fixed-rate description in the protocol overview.

## Liquidation takes collateral, not loan proceeds

Kraken labels an LTV below 45% healthy. Its current 87% liquidation threshold leaves borrowers taking the maximum 84% advance close to eligibility from the outset. Falling bitcoin prices raise LTV, while compounding debt can raise it even without a price move. Adding collateral or repaying debt lowers it.

At liquidation, an independent liquidator repays debt and receives collateral plus a current 5% penalty. Kraken says it cannot trigger, stop or reverse these transactions and receives neither the penalty nor a liquidation fee. Tydro sets the threshold and penalty, and both can change.

A partial liquidation can repay up to half the loan, leaving a smaller debt and collateral position open. A sufficiently distressed loan can be liquidated in full. Any collateral left after full liquidation must be withdrawn manually; it is not automatically returned to the Kraken account. The original borrowed $USDC remains in the borrower's account because repayment comes from the posted collateral.

Kraken aims to send warning emails as LTV deteriorates, but cautions that these may arrive too late during rapid price moves. The conditions displayed when a borrower requests a collateral withdrawal can change before it completes. A withdrawal must leave LTV within the allowed limit and may fail if bitcoin falls while it is processing.

The support page identifies smart-contract exposure in both Tydro, built on Aave v3, and the proxy holding the position. It also warns that a protocol freeze or pause can prevent repayment, collateral additions, withdrawals or closure. Prices can continue moving during that interruption, leaving a position exposed to liquidation before its owner can act. Kraken cannot override the pause.

Kraken keeps loan records separate from ordinary exchange statements. Onchain Borrow activity appears in the loan's transaction history but is excluded from Kraken account statements. Liquidation records show debt repaid, collateral taken, the penalty and the remaining position.

Kraken's support page gives no completion date for the gradual rollout. It also gives no fixed APR commitment for the life of a loan; the applicable rate remains the one shown in the borrower's account.
