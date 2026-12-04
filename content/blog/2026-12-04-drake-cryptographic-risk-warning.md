---
layout: blog
title: "Justin Drake urges custodians and bridges to rotate exposed keys"
url: /drake-cryptographic-risk-warning.html
h1title: "Justin Drake urges custodians and bridges to rotate exposed keys"
pagetitle: "Justin Drake warns custodians and bridges about exposed keys"
metadescription: "Justin Drake urges large custodians and bridge operators to shield public keys, while calling his attack-runtime estimates speculative."
category: blog
featured-image: /images/blog/drake-cryptographic-risk-warning-ogp.png
intro: "Justin Drake urged custodians and bridge operators to rotate exposed public keys while acknowledging that the alleged attack's runtime is not public."
author: sawinyh
tags: ["News"]
date: 2026-12-04T03:20:54+00:00
---

On December 3, Justin Drake [urged custodians, bridge operators and security councils to shield exposed public keys](https://x.com/drakefjustin/status/2128545577956782355), saying an AI-discovered attack had weakened the mathematical assumptions behind blockchain signatures. He advocated migration within 8-12 weeks, while acknowledging that the attack's runtime is not public and calling his estimates speculative.

Drake's warning reports his assessment, not a published demonstration of a successful attack. He named secp256k1, BLS12-381 and BN254 as concerns and explicitly said the alleged advance required no quantum computer. His operational advice was aimed at sophisticated actors. Holders with less than $10M in assets needed to take no action for now, he said, and should watch for scams. That threshold is his guidance, not a measured boundary of cryptographic safety.

## What Drake is asking operators to change

Drake described the custody response as putting cold storage in “bunker mode.” At a minimum, he recommended shielding ECDSA public keys from public view by rotating to a fresh address with every spend. Custodians should also treat public keys as sensitive material internally, he said, to reduce the risk of an insider exposing them. He paired these recommendations for changing custody procedures with repeated instructions not to panic or rush.

Security councils and bridge operators received a separate instruction: rotate public keys with every signature as a short-term contingency. Drake said hash-based signature support in contracts and wallets would reach production grade over the coming months. He presented that development as the longer-term response, with key rotation serving as an interim measure. The post announced no deployed bridge migration or completed security-council key change.

His proposed timetable rests partly on his assessment of AI availability. Drake said open-weight models trail unreleased frontier models by months. He argued that knowledge of the alleged attack and possible leaks narrowed the time available to respond. The 8-12 week window was his preferred migration schedule, not a runtime measurement. He also instructed operators to take enough time to migrate safely.

Drake asked the industry to assume that cracking a key had moved from physically impossible to extremely costly, leaving the largest targets most exposed. He described this as a move from “cryptographic safety” to “cryptoeconomic safety.” The post gave no cost estimate for recovering a key. It also did not name the model behind the alleged discovery or provide a reproducible method for carrying out the attack.

## The attack estimates remain speculative

Drake wrote: “Unfortunately the attack runtime is not public. Full disclosure: this paragraph is me making speculative best guesses.” He offered several possible forms the attack could take, without identifying an established algorithm. In one scenario, he suggested secp256k1's security could fall from 128 bits to roughly 85 bits. Those figures describe his hypothetical scenario; they are not results reproduced by defiprime.

His candidate explanations included a 2^{n/3} attack and a weak L_{1/2} subexponential attack, though he explicitly allowed that the method could be something else entirely. Drake singled out BLS12-381 and BN254 as more exposed because of their additional pairing structure. He also said secp256k1 had no security margin beyond 128 bits. His call for caution rests on these mathematical assumptions. The post supplies neither an implementation nor a benchmark to choose between the proposed explanations.

Drake had raised the prospect of classical attacks in [an earlier post](https://x.com/drakefjustin/status/2127538864520671319). There, he said novel classical attacks could threaten elliptic curves before quantum computers did, potentially as early as 2027 or 2028. In the new statement, he asserted that an improved classical attack had already been found. Neither statement supplies the missing runtime for that alleged attack.

The earlier post also described an Ethereum Foundation research effort. Drake said a team of elliptic-curve cryptanalysts had been assembled to prompt unreleased frontier models. Its goals included disclosing positive results and giving visibility into negative results. His later warning called for Ethereum researchers and developers to concentrate on eliminating the cryptographic exposure. It did not report a result from that team that readers could independently reproduce.

## Buterin describes the wallet work still underway

In a [separate statement](https://x.com/VitalikButerin/status/2128671226604495203), Vitalik Buterin described how Ethereum accounts could move toward hash-based signatures. He named EIP-8141, or Frames, and companion changes as the execution-layer work needed. One would let existing accounts permanently set their code, with SETCODEFROM given as an example. Another would provide a leanSPHINCS frame so accounts could specify that signature scheme.

Buterin said the frame was not strictly necessary because SPHINCS could already be implemented in the Ethereum Virtual Machine. Implementations existed, he said, and comprehensive formal verification was in progress. The frame would provide forward compatibility with EIP-8288: an account created earlier could become more efficient when that later change arrived. He described a proposed compatibility path, without announcing activation of either proposal.

Wallet development accounted for most of the remaining work in his description. Buterin said efforts were underway to create a standardized leanSPHINCS smart-contract account with comprehensive formal verification. The account was intended to work through an EVM implementation before the relevant protocol upgrade, fit mempools and FOCIL, and support the account-abstraction features users expect. These were design goals for work still in progress, not features of a finished wallet release.

His guidance for ordinary users was to wait for the leanSPHINCS wallet and then switch to it. Multisig users would switch their signers, which Buterin said was also his plan for his personal multisig. Drake's immediate key-rotation recommendation addressed custodians and bridge operators. Buterin directed ordinary users toward a wallet still being developed, with their switch following its availability.

Drake has not published the alleged classical attack's runtime in his warning. Buterin's post gives no release date for the wallet he intends to use.
