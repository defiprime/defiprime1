---
layout: blog
title: "Ethereum Foundation urges Tornado Cash withdrawals over BN254 risk"
url: /ethereum-bn254-warning-tornado-cash-withdrawals.html
h1title: "Ethereum Foundation urges Tornado Cash withdrawals over BN254 risk"
pagetitle: "Ethereum Foundation warns Tornado Cash users over BN254"
metadescription: "The Ethereum Foundation urges orderly Tornado Cash withdrawals after a BN254 warning. Ordinary wallets are unaffected; RAILGUN cites an upgrade path."
category: blog
featured-image: /images/blog/ethereum-bn254-warning-tornado-cash-withdrawals-ogp.png
intro: "The Ethereum Foundation is urging Tornado Cash users to withdraw over the coming weeks after warning that BN254 should be treated as insecure against classical attackers."
author: sawinyh
tags: ["News", "DeFi"]
date: 2026-12-06T18:22:20+00:00
---

On December 6, 2026, the Ethereum Foundation [urged Tornado Cash users to withdraw their funds](https://blog.ethereum.org/2026/12/06/bn254-security-warning) over the coming weeks, warning that the BN254 curve used to verify proofs should now be treated as insecure. The warning covers classical, non-quantum attackers. It asks depositors to prepare an orderly exit without waiting for a future quantum computer to make the risk relevant.

Researchers Justin Drake and Antonio Sanso signed the notice. They distinguish deposits in affected applications from ordinary wallet holdings and state explicitly: "Ethereum L1 is not at risk." The researchers say $ETH and tokens in ordinary wallets need no action. Most Ethereum applications remain unaffected.

The disclosure also names RAILGUN and Privacy Pools as applications that depend on BN254. It directs users of those systems to their respective applications for guidance. Rollups, bridges and other applications using the curve, on any chain, are asked to review the additional security protections they have in place.

## What Tornado Cash users are being told

The Foundation recommends withdrawing calmly over the coming weeks. Each deposit requires one withdrawal transaction, and users should send the funds to a wallet they control. For better privacy, the notice recommends a fresh address for each withdrawal. It gives depositors a period in which to plan an exit. It specifies no block number at which withdrawals stop.

The notice warns users about the withdrawal process itself: "Never share your note. It is the key to your deposit and no one legitimate should ask for it." Users should expect fake websites and fake recovery services. The Foundation tells them to enter a note only into a Tornado Cash interface they trust. A recovery service asking for the note would violate that guidance.

In his [separate statement](https://x.com/drakefjustin/status/2129579814008893844), Drake urges users to start planning withdrawals of assets beyond pocket change. He describes practical attacks as within reach of well-resourced adversaries and calls for an orderly evacuation. That assessment comes from Drake. The Foundation's published notice includes neither a working attack nor a reproducible cryptanalytic method.

Drake says BN254 is immutably hardcoded into Tornado Cash's contracts. The project's [published contract source](https://raw.githubusercontent.com/tornadocash/tornado-core/master/contracts/Tornado.sol) declares the verifier immutable. Before processing a transfer, the withdrawal function requires a recognized deposit-tree root, rejects a previously spent nullifier and calls the verifier with the proof and withdrawal inputs. The proof check is part of the contract's withdrawal authorization.

The code comments describe what those inputs contain. They include the root of the deposits' Merkle tree and a unique deposit nullifier used to prevent double spending. The recipient and an optional fee for the transaction sender, usually a relayer, are also inputs. These details come from the published source; they provide no measurement of deployed pool balances or withdrawals since the warning.

## RAILGUN points to its upgrade path

RAILGUN's response focuses on the lack of a public demonstration and its ability to change cryptography. In an [official statement](https://x.com/RAILGUN_Project/status/2129601273343402406), the project said: "So far, no specific vulnerabilities have been detailed or proven." It said a verified practical attack could be addressed through a staking security upgrade path. Research for cryptographic upgrades already exists, according to the project.

A [later project statement](https://x.com/RAILGUN_Project/status/2129618103109587330) said no successful attack method was known and again told users not to rush. It described RAILGUN v2 as upgradeable and v3 as modular. Those designs allow the project to adopt newer proving systems, including hash-based systems, as they mature. RAILGUN described its ability to upgrade; it did not announce that a replacement proving system had been activated.

## Rollups are asked to review their safeguards

Among the rollups he reviewed, Drake says he found none that relied solely on BN254 for security. He lists permissioned proving, settlement delays monitored by security councils and TEE multi-proving as examples of additional protections. His statement names neither the reviewed rollups nor the safeguards each uses. Operators have a set of controls to examine, but no published project-by-project assessment identifying which systems are unaffected.

Drake encourages rollups and applications using BN254 proofs to move to hash-based SNARKs in due course. He also tells them to avoid rushing contract changes. In the meantime, they should review their on-chain and off-chain security infrastructure and policies. His recommendation covers how teams carry out an upgrade as well as their current dependence on the curve: hurried changes to contracts introduce risks of their own.

Ethereum's underlying interface was designed around fixed curve parameters. [EIP-197](https://eips.ethereum.org/EIPS/eip-197) specifies a pairing check for smart-contract proof verification and explains why precompiled operations are needed: they allow zkSNARK verification to fit within the block gas limit. Its rationale says accepting curve and field parameters as inputs was considered and rejected. That approach complicated the specification and made gas costs harder to determine. The resulting verification facility is specialized, so callers cannot freely switch it to a different curve.

Drake says SEAL_911 has been notified and is ready to help. He also identifies leanPCS as a planned Ethereum upgrade intended to provide native support for scalable privacy and proofs resistant to quantum and AI-driven attacks. That work is a future upgrade in his statement. Applications currently exposed to BN254 are being directed to examine their existing protections and plan changes to the proving systems they use.

Drake attributes the urgency to cryptanalytic discoveries by Anthropic and OpenAI. He forecasts that open-weight models will rediscover them within months and advises conservative planning for accidental leaks within weeks. Those timelines are his forecasts; he provides no published attack benchmarks for them.

The Foundation's notice does not disclose the underlying mathematical result. RAILGUN's response says a specific vulnerability has yet to be detailed or proven.
