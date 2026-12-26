---
layout: blog
title: "Brale adds Nx stablecoin clearing to its live API"
url: /brale-nx-stablecoin-clearing.html
h1title: "Brale adds Nx stablecoin clearing to its live API"
pagetitle: "Brale launches Nx for stablecoin clearing and settlement"
metadescription: "Brale's Nx clears stablecoin positions before settlement across its network integrations, with no gas fees and access for existing API clients."
category: blog
featured-image: /images/blog/brale-nx-stablecoin-clearing-ogp.png
intro: "Brale has made Nx available to every API client, adding continuous stablecoin clearing before settlement to blockchains or United States bank accounts."
author: sawinyh
tags: ["Stablecoins", "News"]
date: 2026-12-26T06:30:42+00:00
---

On December 23, 2026, Brale [made Nx live in its API](https://brale.xyz/blog/introducing-nx) for every client at no cost. The stablecoin clearing service lets participants maintain positions between transfers and settle them out when needed, using Brale's existing blockchain and bank connections.

Brale says mainnet already runs in its own workflows and is available in managed accounts, swaps and transfers. The launch adds an intermediate clearing state to infrastructure the company already operates. Brale puts its reach at 30 blockchains plus American bank accounts. Bank payouts remain subject to the selected rail's processing rules.

## Clearing before settlement

Nx grew out of Brale's work on ION, a protocol for moving stablecoins between networks. Before authorizing a mint on a destination network, an issuer needs to check the burn on the source network. Brale's announcement describes a service that can retain the resulting state or balance until settlement is required.

In Brale's existing [cross-chain swap model](https://docs.brale.xyz/guides/stablecoin-to-stablecoin-swap.md), Brale-issued stablecoins are native to each supported chain, burned at the source and minted at the destination. Nx adds a place where participants can clear positions before completing that outward movement. Brale says the blockchain implementations are already in place.

The announcement describes different network preferences among Brale's customers: payments companies use Stellar and Solana, embedded-finance businesses gravitate toward EVM networks, and institutions often use Canton. Brale presents the shared clearing state as a place to hold positions between those ecosystems, including for companies organizing payouts across multiple blockchains.

The issuer decides who may mint and burn its asset. A holder signs a transfer, and the validator checks the signature, permissions and balance. Under the process Brale describes, acceptance by the validator makes the transfer final. Value then settles out when directed. The separate [Nx product description](https://nx-protocol.com/llms.txt) calls the protocol permissioned.

Brale gives payment-channel preparation and split distributions as uses for the interval between clearing and settlement. The clearing window can last microseconds or days, depending on the workflow. In its payout example, a position accrues continuously and is visible to both counterparties, while settlement waits until the accumulated amount is worth moving.

Brale operates an Nx validator and says it has approached other ecosystems about operating validators. There is no token-based incentive for running one. Brale says operators would run validators for their usefulness to their own businesses or customers. The announcement also names Brale's Canton and LayerZero validator operations, separately from Nx.

The company says Nx transfers use ML-DSA-87 signatures and carry no gas fee. These deployment and pricing details come from the operator. The product site's description also says an Nx network token is never required to transact. Clients access the service through Brale's product. The separate Nx website describes itself as a marketing surface that holds no balances and runs no funds path.

## The API documentation sets the integration rules

The announcement calls the transfer types Nx on mainnet and Nx-test on testnet. Brale's [case-sensitive API reference](https://docs.brale.xyz/coverage/transfer-types) lists the actual identifiers as `nx` and `nx_testnet`. Integrations need the documented identifiers in their `transfer_type` fields; the announcement's display labels are not the identifiers to copy into a request.

Chain coverage also needs to be checked against the asset being moved. The documentation separates `transfer_type`, the rail or chain, from `value_type`, the asset. It explicitly says that every asset is not available on every transfer type. Its supported-network tables cover assets including $USDC, $USDT and $USDG, while Brale-issued stablecoins have a separate contract and network registry. Choosing an asset's destination requires checking that coverage beyond the headline network count.

Managed-account support retains the platform's [existing account distinctions](https://docs.brale.xyz/guides/managed-accounts.md). Custodial accounts have Brale-managed internal wallet addresses and can hold stablecoin balances. Transactional accounts use external destinations, hold no Brale-custodied balance and cannot originate on-chain transfers. Both models require verified customer accounts, with different rules for custody and transfers.

Account availability depends on customer type, jurisdiction, verification and program approval. Brale's documentation warns that availability in a jurisdiction does not guarantee approval for every payment rail, direction or funds flow. The managed-account model associates each verified customer with its own `account_id`, which the platform uses to organize supported activity.

The [transfer documentation](https://docs.brale.xyz/key-concepts/transfers.md) sets out the limits behind the launch's broad settlement language. Stablecoin transfers have no standard per-transaction maximum, but remain subject to account-specific controls, compliance review, available liquidity and blockchain constraints. Those conditions apply to the platform through which clients access Nx.

## Bank reach keeps its own settlement conditions

Continuous clearing on Nx sits in front of destination-specific completion rules. Brale's [timing documentation](https://docs.brale.xyz/documentation/platform/transfer-timing.md) gives typical settlement estimates, not guarantees. Bank processing, network congestion and other factors can change them. Wire and ACH processing retain business-day schedules and cutoffs; requests submitted after the applicable cutoff wait for the next business day.

FedNow provides an around-the-clock bank option, including weekends and holidays, but requires the recipient's bank or payer's bank to participate. Even there, Brale reviews, bank processing and the on-chain mint or burn can add time. The documentation tells clients to track transfer status instead of assuming that the availability of an instant-payment rail means the entire transaction has finished.

A successful transfer normally moves from `pending` through `processing` to `complete`. An outbound domestic wire can later move from `complete` to `failed` if the receiving bank returns it. When an Nx-cleared position is ultimately paid into a bank account, the API's bank-payment record still needs reconciliation after the clearing step.

Brale says ION development remains paused while it works through outstanding questions, and describes Nx as a production pattern it can reuse with clients and partners. The launch announcement identifies Brale's own Nx validator, but leaves additional validators, features and channels to further discussions.
