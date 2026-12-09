---
layout: blog
title: "Morpho launches Connect with fees built into lending APIs"
url: /morpho-connect-launches-lending-action-apis.html
h1title: "Morpho launches Connect with fees built into lending APIs"
pagetitle: "Morpho Connect launches lending APIs with integrator fees"
metadescription: "Morpho Connect prepares lending transactions with per-action integrator fees, signed responses and local verification. Its agent server remains experimental."
category: blog
featured-image: /images/blog/morpho-connect-launches-lending-action-apis-ogp.png
intro: "Morpho launched Connect to let applications offer lending and borrowing through APIs with configurable transaction fees and wallet-side signing."
author: sawinyh
tags: ["Lending", "News"]
date: 2026-12-09T19:23:58+00:00
---

On December 9, 2026, Morpho [launched Connect](https://morpho.org/blog/introducing-morpho-connect), a set of APIs for applications offering lending and borrowing on the protocol. Integrators can attach fees to supported actions, including deposits and borrows, and receive them when users complete transactions.

The release brings together Read APIs, Action APIs and tools for coding agents. The APIs prepare transactions for users to sign in their own wallets. Morpho also announced a Developer Console for managing keys and usage. That component is still coming soon.

## Fees attach to actions

Connect separates the data an application displays from the transactions it sends to a wallet for approval. Read APIs supply market information, rates, vault data and user positions. Action APIs prepare deposits, withdrawals, borrowing, repayments and collateral management. The application no longer has to assemble that transaction logic itself.

Applications can offer variable or fixed yield through supported vaults and markets. Borrow products can offer variable or fixed loans against supported collateral, including $BTC, $ETH and tokenized stocks, with stablecoins as the borrowed asset. Users can deposit and withdraw through the integrating app. Morpho says a team that starts with either earn or borrow can add the other through additional requests.

Each integrator chooses what to charge on supported actions. Fee options sit within the Action APIs and need no separate setup. An application can set different prices for its earn and borrow products, then include the chosen fee in its request to prepare a transaction. The response contains the transaction, a preview of its result and proof that the response came from Morpho. Once the user signs and the transaction executes, the fees go to the integrator's address.

Connect gives teams an API route alongside direct contract calls and the TypeScript SDK. Teams can call the APIs from other languages. These are additional ways to build on the lending infrastructure used by projects such as [Lido Lend, based on Morpho Blue](/lido-lend-morpho-blue-isolated-markets.html), whose contributors unveiled their product earlier this year.

Access depends on the endpoint. Morpho's [API-key page](https://docs.morpho.org/request-api-key/) says the private API authenticates requests through an API-key header. Public endpoints remain keyless under standard rate limits. Teams seeking private access submit a form and receive a follow-up by email.

## Verification runs before the wallet signs

Morpho's [security description](https://morpho.org/blog/how-morpho-action-apis-preserve-security-and-control) assigns transaction validation to a separate, isolated service. The service checks that calls use supported Morpho contracts and functions, then simulates them against live on-chain data. Validated responses receive a cryptographic signature bound to the original request and response. The signature expires after a few minutes.

Integrators can also run an open-source Calldata Verifier in their own environment. Available in TypeScript and Go, it compares the returned network, contract, market or vault, amount, recipient and fees with the original request. The integrator can reject a mismatch before the transaction reaches the user. This check runs independently of Morpho's API infrastructure.

The [response-verification guide](https://docs.morpho.org/api/actions/verify-responses/) sets out a restriction on checking those signatures: the proof binds the request path, not the host. Requests must go to the designated private API origin without following redirects. The guide tells integrators to pin the signing-key address rather than accept a remote key source supplied by a proof header. A request sent elsewhere could be relayed with a genuine response.

A missing proof, failed verification, expired proof or mismatched binding stops the flow. Morpho states: “A valid signature alone does not mean the action was approved.” Applications still need to check the response's decision and transaction contents. The same proof can also be presented again, unchanged, before it expires.

Users retain the signing step. The APIs never take custody of funds, hold private keys or move assets independently. Morpho says Connect also blocks borrowing or collateral withdrawals that would push a position past its market's liquidation limit. Transactions can fail if prices move beyond the tolerance the integrator allows.

The verifier simulates the final ordered calls, including prerequisite calls and collected signatures, and rejects caller-selected state overrides. A successful simulation checks conditions at that point in time. Wallets still apply their own gas estimates, batch limits and support for atomic execution, and state can change before a transaction reaches the chain.

The guide also covers wallets that send calls sequentially. A wallet must wait for each receipt and stop at the first rejection, failure or expiry. Approvals already confirmed remain in place; the API does not revoke them. The application should show what completed and request a fresh action reflecting that state, instead of sending the remaining calls from the previous response.

If the API is unavailable or rejects a request, the documentation preserves a route through Morpho's SDK with the integrator's own RPC, or through direct contract calls. That route requires a fresh reading of state and the relevant simulation, authorization and consent checks. Calls from a rejected API response must not be executed.

## Agent access has an experimental boundary

Connect also includes a hosted MCP server that gives compatible agents live access to vaults, markets, fixed-rate markets and positions. It can prepare unsigned transactions for review. The server is public and requires no client API key. It never signs or broadcasts transactions.

Its [documentation](https://docs.morpho.org/developers/agents/mcp/) labels the MCP interface experimental and warns that tool names, schemas and behavior may change without notice. Developers are instructed not to build production systems against it yet. Production agents and backends should call the Read API directly. The launch announcement describes the agent tools as live, but the documentation keeps that restriction on production use.

Separate builder skills guide coding agents through API selection, loan-to-value and interest calculations, and presentation of those figures in an app. The Developer Console remains forthcoming. Morpho gave no release date in the announcement.
