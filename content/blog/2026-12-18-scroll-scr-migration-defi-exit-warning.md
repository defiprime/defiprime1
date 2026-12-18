---
layout: blog
title: "Scroll moves $SCR to Ethereum and warns DeFi users to exit"
url: /scroll-scr-migration-defi-exit-warning.html
h1title: "Scroll moves $SCR to Ethereum and warns DeFi users to exit"
pagetitle: "Scroll $SCR migration brings January DeFi exit warning"
metadescription: "Scroll is moving $SCR to Ethereum while warning that DeFi positions will become inaccessible after its planned January network upgrade."
category: blog
featured-image: /images/blog/scroll-scr-migration-defi-exit-warning-ogp.png
intro: "Scroll is migrating $SCR to Ethereum while telling DeFi users to close positions before its planned January network upgrade."
author: sawinyh
tags: ["News"]
date: 2026-12-18T16:25:33+00:00
---

On December 18, 2026, Scroll announced a 1:1 migration of $SCR to Ethereum and warned that DeFi positions on Scroll will become inaccessible after its planned early January 2027 network upgrade. The token bridge will remain open afterward for wallet-held $SCR.

Scroll told users to close DeFi positions before January in its [migration announcement](https://x.com/Scroll_ZKP/status/2133857924871082121). Its [revised network proposal](https://forum.scroll.io/t/revised-proposal-evolving-scroll-into-a-privacy-focused-application-specific-network-for-ai/1887) sets out the steps and deadline: check holdings, close positions and move assets to Ethereum before January 1, 2027. The proposed upgrade would turn the general-purpose network into a permissioned, privacy-focused network for AI.

## Different deadlines for positions and wallet balances

The announcement states: “Once the chain upgrade takes effect, DeFi positions on Scroll will no longer be accessible.” Scroll directs users to its [positions checker](https://positions.scroll.io/) and recommends withdrawing $SCR from DeFi into their wallets before bridging. Under the revised proposal, the network will no longer support DeFi applications after the upgrade.

Wallet holders have more time. Scroll says the $SCR bridge will stay open at least through Summer 2027, including after the chain upgrade. There is no snapshot or airdrop cutoff. Holders who miss the upgrade date will not lose wallet-held $SCR, according to the announcement, and can migrate through the bridge or an exchange's conversion process.

These instructions cover only $SCR. Scroll says a separate chain-upgrade article will give detailed instructions for other assets, including $ETH, $USDC and $USDT. The revised proposal says bridge support for those assets will continue after the upgrade. The December announcement leaves their operational instructions and the exact upgrade date to be supplied.

Exchanges set their own schedules. Scroll is targeting December 31, 2026 for exchanges to complete the migration, but each venue decides when to pause deposits, withdrawals and trading. Most exchanges are expected to convert customer balances themselves. Once a venue stops supporting Scroll-network deposits, holders should send only Ethereum-based $SCR unless that venue explicitly confirms continued support for the old network. Custodian clients should check their provider's process separately.

## A one-way bridge with a separate claim

The [official bridge](https://portal.scroll.io/bridge) moves $SCR from Scroll to Ethereum only. Deposits in the opposite direction are disabled. Scroll says the gateway burns legacy tokens on Scroll, then releases an equal amount from the Ethereum gateway's escrow after finalization. The destination token becomes canonical. Its name, ticker, allocations, vesting and governance rights remain unchanged.

Users start a withdrawal with a transaction on Scroll and wait for the batch to finalize on Ethereum before submitting a separate claim transaction there. Scroll estimates finalization at about 1 to 2 hours. Users pay network gas on both chains but no separate migration fee. Anyone can submit the claim transaction; the tokens go to the recipient designated in the withdrawal.

Smart-contract wallet users need to check that recipient. Scroll warns that a Safe may have different owners on Ethereum, or that no contract may be deployed at the same address. The bridge supports Safe multisigs through WalletConnect. An ordinary wallet uses the same address on both networks. A contract wallet's address alone, however, cannot establish who controls the destination.

Scroll recommends testing with a small amount and keeping $ETH on each network for gas. Holders must move their own tokens; the team says it cannot move them on their behalf. If the migrated token does not appear in a wallet, holders can add it manually using the canonical Ethereum contract listed in the announcement: `0xD26426393d9ccE416D36b3310F6D02eefF2796fB`. The legacy Scroll contract is `0xd29687c813D741E2F938F4aC377128810E217b1b`.

## What the historical Ethereum state verifies

A pinned reading of the [canonical Ethereum token](https://etherscan.io/address/0xd26426393d9cce416d36b3310f6d02eeff2796fb) at block 26,527,758 returned the name Scroll, symbol $SCR, 18 decimals and total supply of 1 billion SCR. The contract had deployed code at that block. This was the historical mint block, so the reading measures supply at issuance, not present-day circulation.

The [mint transaction](https://etherscan.io/tx/0x2e13787da103baf48e713289e2b75259161cd0dfa4f1a7943c9112f183a1cf06) succeeded on November 30, 2026. Its token transfer log records issuance from the zero address to gateway `0x49571d73E6e7698cbEF0b2283277bc18BbFad703`. A separate balance call returned 1 billion SCR in that gateway at the same pinned block. Decimals verified at that block were used to decode the raw units, establishing the minted supply and escrow balance at that point.

Scroll says Ethereum escrow releases correspond to burns on Scroll. Supply trackers should exclude the escrow when measuring Ethereum circulation because it represents tokens still on the legacy network. The stated combined supply remains 1 billion SCR. The historical Ethereum balance measures the escrow at issuance; it does not independently account for every subsequent cross-chain withdrawal.

The announcement describes a planned permanent freeze of the legacy token's administrative and upgrade powers, but the paragraph still contains the literal placeholder “[CONFIRM FREEZE STATUS AND ADD TX HASH]”. It supplies no completed freeze transaction. The freeze remains unverified here, as does Scroll's broader claim that future minting is permanently impossible.

Scroll says Trail of Bits reviewed the migration contracts in October 2026 and delivered its final report on November 24, 2026. The review covered bridge gateways, escrow accounting, token roles and whether minting worked as intended.

## Governance moves separately

Scroll says the token migration will proceed regardless of the network-upgrade vote. It changes where the canonical token lives while leaving holder rights and tokenomics unchanged. The revised proposal limits the DAO decision to the network upgrade, excluding token migration and treasury use. DAO governance will move to Ethereum later, once enough holders have delegated there.

The team warns against direct messages requesting seed phrases or private keys, and against sending tokens to an address to “migrate” or “verify” them. The supported routes are the official bridge and an exchange's own conversion process. Scroll will announce the governance migration date in a separate notice. The legacy-token freeze status still needs confirmation.
