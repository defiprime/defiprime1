---
layout: blog
title: "IOTA EVM reopens for withdrawals before January shutdown"
url: /iota-evm-withdrawals-january-shutdown.html
h1title: "IOTA EVM reopens for withdrawals before January shutdown"
pagetitle: "IOTA EVM withdrawals reopen before January 31 shutdown"
metadescription: "IOTA EVM reopened for withdrawals on December 18 ahead of its January 31 shutdown, with manual approval, a minimum withdrawal and official-only endpoints."
category: blog
featured-image: /images/blog/iota-evm-withdrawals-january-shutdown-ogp.png
intro: "IOTA EVM has reopened for withdrawals ahead of its permanent shutdown, with delayed payouts and a deadline for initiating claims."
author: sawinyh
tags: ["News"]
date: 2026-12-20T09:23:57+00:00
---

IOTA EVM reopened in withdrawal-only mode on December 18, 2026, with permanent shutdown set for January 31, 2027. In its [shutdown notice and withdrawal guide](https://blog.iota.org/iota-evm-sunset/), the IOTA Foundation says holders can unwind existing DeFi positions, but deposits and new contract deployments are disabled.

The reopening follows December exploits. Withdrawals now become claims that must be checked and approved before funds reach IOTA Layer 1, replacing the automatic payouts used before the halt. The foundation says it will cover legitimate balances in full. The [live bridge interface](https://evm-bridge.iota.org/) warns that withdrawals require manual approval and will be delayed.

## Existing positions can close, but deposits cannot enter

Deployed contracts remain available for swaps, loan repayment, closing lending positions, removing liquidity and executing multisig transactions, according to the notice. Holders with funds in application contracts can move them into an address they control before withdrawing. The foundation asks application teams to notify users of the deadline and direct them to the official instructions. Teams that need help coordinating can contact IOTA through its Discord.

Incoming deposits from Layer 1 are disabled, including those through the EVM bridge. The foundation says an accidental deposit will not be credited on the EVM chain. It will instead be returned to the originating Layer 1 address. New smart-contract deployments and new ERC-20 wrappers for Layer 1 tokens are permanently disabled. Accounts linked to the December exploits have been frozen.

The bridge handles only $IOTA withdrawals. Holders must move other bridged assets back to their home chains, as the foundation's guide instructs. The page lists a minimum withdrawal of 10 IOTA. An attempt below that threshold fails and leaves the funds in the EVM account, according to the notice. The foundation says the minimum is intended to keep the verification and approval queue responsive.

## A confirmed withdrawal becomes a claim

Previously, the Layer 1 anchor reserve paid withdrawals automatically in the transaction that recorded the EVM block. Under the new process, an EVM withdrawal first confirms and debits the user's EVM balance. The network then records a claim in a dedicated Layer 1 security-gate contract instead of releasing the funds immediately.

Each claim records the chosen Layer 1 recipient, the exact amount and a reference to the EVM withdrawal transaction. Automated verification checks that the claim matches a valid EVM withdrawal and traces the originating account's balance history back to the December 6 halt. A discrepancy or a connection to attacker-controlled accounts sends the claim for manual investigation.

After verification and approval, the contract pays the Layer 1 recipient recorded in the claim. The notice says it cannot pay a different address. Each approval is an on-chain Layer 1 transaction that can be inspected. The foundation says it funds a dedicated payout reserve in controlled tranches to limit how much is exposed while claims await verification.

The stated processing target for verified claims is four business days. The foundation asks holders not to retry or resubmit a withdrawal because the funds have not arrived. Once the withdrawal confirms on the EVM network, the claim has already been recorded on Layer 1. The bridge interface also warns users to expect a delay while their withdrawals await manual approval.

## Wallets need the official endpoint

Third-party RPC providers and indexers have stopped syncing IOTA EVM and continue to display pre-halt state, the foundation says. Transactions submitted through those endpoints will not reach the network, according to the notice. It directs users to configure their wallet with the official JSON-RPC endpoint, `https://json-rpc.evm.iotaledger.net/`, before they move funds on the reopened chain.

The withdrawal guide directs holders to the official EVM bridge to move $IOTA to a Layer 1 address they control. It separately instructs users to close lending positions and remove pool liquidity before withdrawing. That instruction includes multisig and application-contract balances: holders need to act at the contract holding the assets as well as at the bridge.

Recovery offers sent through private messages should be treated as scams. The foundation says its staff will not contact users directly to offer recovery or migration assistance, or ask for seed phrases or private keys. Users seeking support are directed to the official IOTA Discord, which is linked from the announcement.

## Balances and backing are different parts of the recovery

The foundation says individual EVM account balances were not altered in the incidents, but the Layer 1 reserve backing them was depleted. EVM balances were consequently no longer fully backed on Layer 1. It has committed to funding all legitimate withdrawals in full. This account relies on that commitment and the withdrawal interface; it does not include an independent reconciliation of the reserve.

Before reopening, the foundation says it audited the EVM ledger across the 30 days preceding the halt, covering 111,386 blocks. It reports that every individual balance decrease corresponded to a valid, user-signed transaction. IOTA Layer 1 continued operating normally throughout, according to the announcement. The shutdown applies to the EVM network. The foundation says both vulnerabilities were confined to EVM node software, not the Layer 1 protocol.

The notice also says affected Stargate bridge liquidity pools are being restored in coordination with LayerZero. The foundation describes pool restoration as work in progress, separate from the funded claims process for holder withdrawals. Those withdrawals remain subject to verification under the process set out in the notice.

IOTA had planned to retire the EVM environment before the December incidents. The foundation says usage declined after the IOTA Rebased upgrade in 2025 brought native Move smart contracts to Layer 1. Its earlier plan was to wind down the EVM network in 2027 so engineering and security work would no longer be divided between the environments. The reopened chain now exists to let remaining holders exit.

On January 31, 2027, block production will stop and the public RPC endpoints and EVM block explorer will go offline, making new transactions and withdrawal requests impossible. The foundation urges holders to complete withdrawals well ahead of the deadline; valid claims initiated before shutdown will continue to be verified and paid afterward.
