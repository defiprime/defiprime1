---
layout: blog
title: "Dexari winds down its Hyperliquid mobile app"
url: /dexari-winds-down-hyperliquid-mobile-app.html
h1title: "Dexari winds down its Hyperliquid mobile app"
pagetitle: "Dexari winds down its Hyperliquid mobile app"
metadescription: "Dexari will close its Hyperliquid mobile app, leaving time to move assets or export keys; the team has not announced a shutdown date."
category: blog
featured-image: /images/blog/dexari-winds-down-hyperliquid-mobile-app-ogp.png
intro: "Dexari is winding down its Hyperliquid mobile app and says users will have time to move assets or export their keys before it closes."
author: sawinyh
tags: ["News"]
date: 2026-12-17T02:22:32+00:00
---

On December 16, 2026, Dexari [announced that it will wind down its mobile app](https://x.com/DexariApp/status/2133204004280697330), which provides self-custodial trading on Hyperliquid. The team said the app would remain available while users move assets or export their keys, but gave no shutdown date.

"Your funds are in your own wallet and are not affected," Dexari said. Individual balances and withdrawals have not been independently verified. The announcement covers Dexari's mobile app; it does not announce a shutdown of Hyperliquid.

Dexari described itself as an early Hyperliquid mobile app built to make self-custodial trading feel like using a centralized exchange. Users leaving the app may need to preserve wallet access, move balances and manage trading positions, depending on what they hold. The existing help center documents the controls for each of those tasks. The team has yet to publish its wind-down arrangements.

## Exporting access to the wallet

The [key-export guide](https://help.dexari.com/account/export-keys) explains how to export either a seed phrase or a private key for backup or use in another wallet. The path in the app is Me, then Settings, then Export keys. Users select which material to export, then confirm their identity with Face ID, a fingerprint or a PIN before revealing it. The guide instructs them to store it securely and never share it.

Those credentials control the account. Dexari warns: "Anyone with your keys can access your funds. Dexari cannot guarantee the security of your account after export." The documentation also restricts wallet imports into Dexari to new-account creation. Once a Dexari account has been created, it cannot import another wallet.

The [security documentation](https://help.dexari.com/account/security) lists email, Google and Apple as account-creation methods, with Turnkey securing authentication. It warns that losing access to both the login and the passkey leaves the account permanently lost. Dexari cannot reset or recover it. The export guide describes an exported key or seed phrase as a separate way to access the wallet; the shutdown statement supplies no new recovery process.

Users must re-authenticate after seven days of inactivity or when their device clears memory, according to the security page. The app also lets users require Face ID, a fingerprint or a PIN each time they return. Access to the installed app still depends on the login and authentication method when a session expires.

The security page also states: "Dexari support will never ask for your keys or seed phrase." Exported credentials are not something to hand to support while arranging an exit. The same warning applies during the wind-down as during ordinary use.

## Balances have different exit routes

Dexari's [portfolio documentation](https://help.dexari.com/account/portfolio-and-accounts) describes Wallet, Perps and Spot accounts under a common profile. The total portfolio balance combines all of them, but each account has a different purpose. Wallet holds assets and handles deposits and withdrawals. Perps is for perpetual futures, and Spot is for spot trading. The account holding the balance determines its withdrawal route.

Perps trades on HyperCore with $USDC collateral. Its documented withdrawal options are to send $USDC to a HyperCore address or move funds to Wallet to send them to other chains. Spot assets also sit on HyperCore. They can go to a HyperCore destination or move to Wallet for an exit elsewhere. The help center documents these as ordinary account functions, without separate shutdown procedures.

The [Send guide](https://help.dexari.com/account/send) lists HyperEVM, Arbitrum, Base, Optimism, Polygon, $BNB Chain and Ethereum as destinations from Wallet. Users choose the asset first and then the chain. The recipient can be a wallet address, a Dexari username, an ENS name or a Hyperliquid .hl name. Sends from Perps or Spot use HyperCore. The guide warns that choosing an unsupported asset or an incorrect chain can cause permanent loss.

Send has no minimum. Its guide says Dexari sponsors gas except on Ethereum mainnet, where $ETH is required. Moving funds between Wallet, Perps and Spot uses the [internal Transfer guide](https://help.dexari.com/account/transfer), which specifies a $5 minimum. For Transfer, Dexari says it handles bridging automatically and sponsors gas except on Ethereum mainnet and HyperEVM. The gas exceptions differ between the two functions.

To make an internal transfer, users select the source and destination accounts, enter the amount, review the details and confirm. Those are the published steps for using the app, not confirmation that any particular transfer has completed. Dexari has not promised that the existing gas-sponsorship terms will remain in place throughout the wind-down.

## Positions and orders need their own review

The [trade-management guide](https://help.dexari.com/trade/manage-trades) lists open perpetual positions separately from asset holdings and active orders. Each position's details include entry and mark prices, liquidation price, margin, funding paid and profit or loss. The trading interface lets users close positions individually or together. These controls are separate from the key-export process, which gives users access credentials for the wallet.

The Orders view shows active limit, stop, scale and time-weighted average price orders, with controls to modify or cancel them. The guide also describes a dedicated view of active or recent time-weighted orders and their execution details. Neither the shutdown announcement nor the ordinary trading instructions says orders will be cancelled automatically when the app closes.

Completed trades appear in the history view with their direction, size, price, profit or loss, fees and transaction identifier. A separate funding-history view lists positive and negative funding payments on perpetual positions. These views let users inspect completed transactions and ongoing position costs separately from the combined portfolio balance on the home screen.

Dexari has not announced the final operating date or a detailed exit schedule. The team says it will leave the app live long enough for users to move assets or export keys, with timing still to follow.
