---
layout: blog
title: "Save shuts down, sets January loan repayment deadline"
url: /save-shutdown-loan-repayment-withdrawal-deadlines.html
h1title: "Save shuts down, sets January loan repayment deadline"
pagetitle: "Save shutdown: loan repayment and withdrawal deadlines"
metadescription: "Save, formerly Solend, asks borrowers to repay before January 12 and depositors to withdraw before its website closes on March 1, 2027."
category: blog
featured-image: /images/blog/save-shutdown-loan-repayment-withdrawal-deadlines-ogp.png
intro: "Save is winding down its Solana lending protocol, with separate deadlines for loan repayment and withdrawals through its website."
author: sawinyh
tags: ["Lending", "News"]
date: 2026-12-30T15:24:08+00:00
---

Save, formerly Solend, [announced on December 29, 2026](https://x.com/save_finance/status/2137932517638594709) that it is shutting down. Borrowers must repay before January 12, 2027. Depositors have until March 1, 2027 to withdraw through the website, which goes offline that day. The team says withdrawals will remain possible directly on-chain afterward.

Deposits and new borrowing are already paused. Existing users have loans to close and deposits to retrieve, with separate deadlines for each. DefiLlama's [protocol API](https://api.llama.fi/protocol/solend) still tracks about $48.54 million in deposits and $21.46 million in borrowing. Those figures come from the indexer. The balances have not been independently verified at a historical Solana slot.

## Borrowers face the earlier deadline

Save told borrowers: "Repay any loans before January 12, 2027. Borrow positions still open on that date will be closed." The announcement gives no procedure or execution time for those closures. It also leaves the treatment of remaining collateral unexplained. The later website deadline does not extend the repayment window.

The team's [earlier statement](https://x.com/save_finance/status/2137895562443907186) says: "Deposits and borrows are paused. Withdrawals and repayments remain open." Those are the actions the operator says remain available during the shutdown. This report has not tested an individual repayment or withdrawal.

The existing [desktop guide](https://docs.save.finance/getting-started/start-here-desktop) puts repayment in the account panel. A borrower selects an asset in the borrowed-assets table, enters the repayment amount and confirms it. The panel also displays the supply balance, borrow balance and liquidation threshold. Its net-value figure subtracts borrowing from deposits. An account can have a positive net value and still carry an outstanding loan.

Borrow utilization shows how much of an account's borrowing limit is in use. The guide describes repayment or additional collateral as ways to reduce it, but Save has now paused deposits. The shutdown instructions replace the guide's normal deposit-and-borrow workflow. Repayment is the action the team asks borrowers to take.

Save's [risk documentation](https://docs.save.finance/getting-started/risks) says loans must remain overcollateralized. When collateral value falls below the applicable threshold, the position becomes eligible for liquidation with a penalty. The shutdown announcement gives borrowers no waiver of those collateral requirements while they wait for the repayment deadline.

## Withdrawal access still depends on the position and pool

Save began as the [Solend lending and borrowing protocol](/solend.html). Its documented structure includes a main pool, smaller isolated pools and permissionless pools. The [pool documentation](https://docs.save.finance/protocol/solend-pools) describes isolating less liquid or more volatile assets to contain their risks. Users with positions across pools need to inspect each position. The protocol-wide deposit figure does not show how much an individual user can withdraw.

The risk documentation describes what happens when an asset's supply is fully lent out: no tokens remain in that pool to withdraw. A withdrawal fails until utilization falls. Repayments or fresh deposits would ordinarily free up liquidity, but Save has paused deposits. The page says large depositors and assets with strong borrowing demand are more exposed to this constraint.

Collateral withdrawals also face an account-health check. Under the documented [withdrawal instruction](https://docs.save.finance/architecture/user-instructions), the program refreshes the reserve and obligation before releasing collateral. The check is intended to prevent a withdrawal from leaving existing borrowing undercollateralized. A user who both supplies and borrows has to account for that borrowing when withdrawing collateral, unlike a depositor with no debt.

The same documentation describes repayment as an instruction that needs no reserve refresh, because repaying cannot worsen the obligation's health. Redemptions exchange collateral receipt tokens, called cTokens, for the underlying asset at the cToken rate. These instructions describe the existing program interface. Save has made no new shutdown redemption guarantee.

The [access-control documentation](https://docs.save.finance/architecture/access-controls) separates deposit and borrowing limits from withdrawals. It says the team can close deposits and borrowing through configuration when deprecating assets, but cannot use that configuration to lock withdrawals. Available liquidity and account health still govern whether a user can exit. The configuration's limits on the team do not remove those pool and account constraints.

## The website closes before on-chain access ends

For the March deadline, Save says: "After that, you can still withdraw directly onchain." The statement names no replacement website, maintained command-line tool or new recovery guide. Users who leave funds past the frontend closure would need another way to submit the relevant program instructions.

Save's existing developer documentation points to [Solend LITE](https://docs.save.finance/developers/solend-lite), an open-source client whose code can be inspected, cloned and self-hosted. It is an existing reference for integrations. The shutdown announcement neither designates it as a supported exit service nor promises that someone will maintain it after the website closes.

The [debugging guide](https://docs.save.finance/getting-started/debugging-faq) covers problems users may encounter before then. A transaction can exceed the size limit when an account has many positions and operates on $SOL, which uses wrapped $SOL underneath. The guide's remedy is to close a position by fully repaying a borrow or fully withdrawing another asset, then try the $SOL withdrawal again.

For an unconfirmed transaction, the guide tells users to check a Solana explorer or wait for the account update to appear in the interface. If the update does not appear, it suggests changing RPC nodes. Users need to check the transaction's status rather than treating a failed confirmation message as evidence that repayment succeeded.

The guide also identifies an oracle-configuration error when Pyth or Switchboard stops pushing prices, often during network congestion. It advises retrying when network conditions improve or flagging the problem to the team. A separate troubleshooting entry warns that a failed transaction can leave wrapped $SOL in the wallet where the user expected native $SOL.

The desktop instructions require native $SOL for transaction gas. Save's [FAQ](https://docs.save.finance/getting-started/faq) separates that expense from account creation: Solana state accounts store lending positions and need funds to be rent-exempt. The documentation describes account-creation costs as first-use expenses, not a fee charged for every interaction.

Save attributes its decision to faster and cheaper vulnerability discovery and exploitation. The team says it cannot confidently keep up at its size. "We'd rather wind down in an orderly way than ask you to accept that risk," it wrote. The announcement leaves unexplained how Save will close unpaid borrow positions on January 12 and how users should withdraw after March.
