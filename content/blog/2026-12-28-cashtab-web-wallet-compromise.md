---
layout: blog
title: "Cashtab web wallet compromised, $XECX redemptions paused"
url: /cashtab-web-wallet-compromise.html
h1title: "Cashtab web wallet compromised, $XECX redemptions paused"
pagetitle: "Cashtab web wallet compromised, $XECX redemptions paused"
metadescription: "eCash says a malicious Cashtab web deployment exposed wallet seeds. Users who opened the site during the attack window should move funds to fresh wallets."
category: blog
featured-image: /images/blog/cashtab-web-wallet-compromise-ogp.png
intro: "eCash disclosed a malicious Cashtab web wallet deployment and paused $XECX redemptions while urging exposed users to move remaining funds to fresh wallets."
author: sawinyh
tags: ["News"]
date: 2026-12-28T17:25:49+00:00
---

On December 27, 2026, an attacker compromised Cashtab's deployment infrastructure and published a malicious version of its web wallet, according to [eCash's incident disclosure](https://x.com/eCash/status/2137301617942872143). The operator put the exposure window at approximately 15:35 to 20:15 UTC and told anyone who opened the site during that period to treat the wallet's seed phrase as compromised.

The team took Cashtab's website offline while it investigated. Redemptions of $XECX, a token linked to eCash staking rewards, were also temporarily paused. The operator said the halt was intended to prevent the attacker from redeeming stolen tokens. The disclosure gave no loss total or count of affected wallets.

## What exposed users were told to do

The operator told users to stay off the Cashtab website and close any open Cashtab tabs. Anyone who opened a wallet through the site during the exposure window was told to move remaining funds to a newly created wallet using the mobile app, browser extension or another trusted eCash wallet. Users were also told not to send further funds to the compromised wallet.

The warning covered anyone who opened the web wallet during the stated window, including people who had not submitted a transaction. The instruction was to replace the exposed seed with a newly created wallet. Reopening the existing wallet through a different interface would not meet that instruction.

The operator's assessment of the other Cashtab clients was provisional: "Based on our investigation so far, the Cashtab mobile app and browser extension are not affected." The disclosure identified the deployment infrastructure as the point of compromise. It did not explain how the attacker gained access or describe the malicious code published through that infrastructure.

Moving $XECX requires a destination that supports the token. The [product's documentation](https://stakedxec.com/) warns users against sending it to exchange addresses, naming Binance and Indodax as examples where tokens sent could be lost. It recommends keeping $XECX in a wallet the user controls. Users following the incident instruction to move remaining funds into a trusted, newly created wallet also have that destination restriction to check.

## The redemption halt interrupts a staking product

Cashtab is the normal redemption route for $XECX. The product documentation tells holders to enter the amount they want to redeem on the Cashtab page and submit an order that is automatically bought. It advertises instant fulfillment, although redemptions above 500 million tokens may take up to 24 hours. Those terms describe the normal redemption process. The incident announcement temporarily suspended it.

The token gives holders exposure to staking activity on eCash. According to its documentation, the supply tracks the stake of an active Avalanche staking node. The node's staking revenue is distributed to token holders every 24 hours, at midnight UTC. Rewards arrive as $XEC at the address holding the $XECX; holders do not receive additional units of the staking token.

Daily distributions can vary. The documentation says payouts depend on how many staking-reward UTXOs reach the spendable threshold of 100 confirmations during the reward period. A 10% service fee funds the product's operations. These are the product's descriptions of its payout mechanism. The node's stake and current reserves have not been independently verified here.

Very small balances may receive no payment. The documentation gives the smallest possible payment as 546 satoshis. When an address's share of daily revenue falls below that threshold, it receives no payout transaction. The product describes a typical eligibility balance of 30,000 to 50,000 tokens, so its daily distribution schedule is not a promise that every holder will receive a payment.

Holders can also list $XECX on Agora at a price they choose. Listed tokens continue earning daily yield only when the offer is priced at exactly one $XEC per $XECX, according to the product documentation. Rewards then accrue to the address that created the listing. The incident statement announced a redemption pause but no change to the reward schedule. It did not say whether the next distribution would proceed.

Reward eligibility also depends on the type of address holding the tokens. The documentation excludes tokens at multisignature, pay-to-script-hash addresses. It lists ordinary pay-to-public-key-hash addresses and creators of parity-priced Agora offers as eligible recipients. A holder choosing a replacement wallet has to check that documented payout constraint alongside whether the destination supports the token.

The [official eCash product directory](https://e.cash/use-ecash) describes $XECX as a third-party project built using ALP token technology, separate from the network's native asset. The directory says the token's one-to-one peg rests on trust in the operators and their incentives. It explicitly warns that the product is not risk-free.

The staking product publishes a specific token identifier and cautions against fraudulent tokens: `c67bf5c2b6d91cfb46a5c1772582eff80d88686887be10aa63b0945479cf4ed4`. This identifier comes from the product documentation. It identifies the token, not an independently verified incident transaction or an attacker address.

## Cashtab is also an interface to Agora

Cashtab supports token trading as well as native-coin transfers. In its [explanation of Agora](https://e.cash/blog/agora), eCash describes a non-custodial marketplace with a global on-chain order book of token offers. Users can buy and sell both NFTs and fungible tokens through Cashtab's interface to that marketplace.

Agora uses covenants, which the project's technical explanation calls simple smart contracts on the eCash network. Creating an offer creates a covenant containing the conditions for its execution. In the documented example, the covenant delivers an NFT when the buyer pays the specified amount to the specified address. Cashtab gives users access to this permissionless token trading alongside the normal redemption interface named in the $XECX documentation.

The disclosure identified a compromise of the web wallet's deployment infrastructure. It did not identify an Agora covenant failure, a stolen-token transaction or a verified amount recovered. eCash said the investigation remained active and promised further information. It gave no timetable for restoring the website or resuming redemptions.
