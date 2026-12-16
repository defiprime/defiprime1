---
layout: blog
title: "Weak nonce study reports exposed signing keys across crypto wallets"
url: /weak-nonces-signing-keys.html
h1title: "Weak nonce study reports exposed signing keys across crypto wallets"
pagetitle: "Weak nonce study finds exposed crypto wallet signing keys"
metadescription: "Researchers report 410,566 recoverable signing keys across crypto wallets and network protocols, with exposed holdings distinct from confirmed losses."
category: blog
featured-image: /images/blog/weak-nonces-signing-keys-ogp.png
intro: "A new study reports weak signing nonces across crypto wallets, exposing keys while leaving owner notification and implementation causes unresolved."
author: sawinyh
tags: ["News", "Infrastructure"]
date: 2026-12-16T15:34:16+00:00
---

On December 11, 2026, researchers submitted a [study of weak signing nonces](https://arxiv.org/abs/2612.18307) reporting the recovery of 410,566 private keys associated with wallets holding about $6.6 million. The survey examined more than 10 billion signatures across blockchains and network security protocols, including failures affecting Solana and Cardano wallets.

The paper, by Samson Umezulike, Fabian Bäumer and colleagues, reports exposed signing keys and wallet holdings, not a $6.6 million theft. The recovery results, balances and account of suspected exploitation are the authors' findings. Defiprime has not independently reproduced the key recoveries or verified the reported balances on-chain.

Bitcoin Taproot wallets account for the largest reported financial exposure. The authors attribute 98% of the funds to wallets associated with 678 recoverable Taproot keys. They also identify a separate failure in systems that sign for multiple keys: reusing a secret signing value across those keys can expose them together.

## Valid signatures can still expose keys

A signing nonce is a secret value used to produce a digital signature. The study examines ECDSA, Schnorr and EdDSA, which require that value to remain unpredictable to an attacker. Reuse and predictable patterns can expose the long-term signing key even when the resulting signatures pass verification. Transactions can carry apparently valid authorization while the signing implementation exposes the key that authorized them.

The authors report cross-key nonce reuse when one operator signs for many keys in a single operation. The failure can affect several keys together, beyond repeated signing with a single vulnerable key. Their findings include Solana and Cardano, whose EdDSA signing procedures are intended to derive nonces deterministically from secret material.

In the [paper's account of those networks](https://arxiv.org/html/2612.18307v1), cross-key reuse affected at least 779 Cardano wallets, representing 394,567 private keys, and 2,876 Solana private keys. The associated wallets were mostly empty. The authors say the Cardano wallets were empty by construction. They describe funds associated with the recoverable Solana keys as having been swept in June 2026, “plausibly by an attacker.” The identity of the party moving those funds and the purpose of the transfers remain unresolved.

The disclosure covers more than [Ledger's separate randomness flaw and migration instructions](/ledger-randomness-flaw-affected-apps.html). The study does not establish that its Taproot cohort came from Ledger devices. Its recovery figures cannot be treated as a count of affected Ledger customers, and its findings do not replace the vendor's app-specific remediation guidance.

## Detection has limits

The researchers describe their recovery rates as a lower bound. Their method detects keys whose biased signatures occur in sufficiently dense, contiguous and aligned runs within sampled windows. Intermittent failures can escape those checks. A signer may produce vulnerable signatures without appearing in the reported recovery count, leaving the dataset short of a complete inventory of affected wallets.

Some keys produced a mixture of biased and unbiased nonces. The authors say this suggests faulty nonce generation was corrected at some point, though their data cannot identify the root causes. They offer unintended memory contents as one possible explanation for intermittent bias. They have not confirmed that hypothesis or diagnosed the failure in a named wallet product.

The testing problem predates this survey. [RFC 6979](https://www.rfc-editor.org/rfc/rfc6979.html), which specifies deterministic DSA and ECDSA signature generation, warns that automatic tests cannot reliably detect whether a randomized implementation uses sufficiently good randomness. Signatures produced under the standard work with unmodified verifiers, which need not know how they were generated. A successful verification therefore gives an operator no assurance about the quality of the signing nonce.

The researchers recommend monitoring nonce generation and measuring its statistical properties as part of continuous integration pipelines. Implementers would check their signing behavior during software delivery. The authors found nonce-generation failures in deployed systems even where the signature scheme already specifies how to generate nonces; their recommendation calls for testing the behavior of the implementation.

## Disclosure runs into wallet ownership

Protecting exposed funds requires moving them to non-vulnerable wallets, the authors write. Finding someone authorized to act proved difficult. A public wallet address can show where funds sit without providing a way to contact the rightful owner. The paper treats identifying and notifying owners as part of disclosing the vulnerability, alongside discovering the cryptographic weakness itself.

The researchers searched for each vulnerable wallet address with substantial funds and manually examined the results for ownership information. They linked three addresses to cryptocurrency exchanges and contacted operators through public bug bounty or vulnerability disclosure channels. The search depended on publicly discoverable ownership links. Wallets without those links were harder for the researchers to trace to an owner they could contact.

The researchers associated two of the addresses with a major exchange. According to the paper, its bug bounty program closed the reports as duplicates while funds remained in the vulnerable wallets at the time of writing. The researchers had attempted notification and still observed exposed funds. Those duplicate closures are not evidence that the wallets had been secured.

The team withheld private keys, non-trivial nonces and specific information identifying affected keys from public disclosure. Access remained limited to the research team under technical controls. Readers therefore cannot use the published paper to check exposure address by address. This article also provides no affected-key identifiers or instructions for recovering keys.

The researchers say they performed no operations with recovered keys, including wallet transactions or signing. They investigated ownership and contacted operators without moving exposed funds themselves. The reported balances are their observations at the time of the research disclosure. They are neither funds the team rescued nor a verified total stolen by someone else.

The paper leaves implementation root causes unidentified and describes affected exchange funds still exposed at the time of writing. It does not establish when every reachable owner will move funds or how owners without public contact information can be notified.
