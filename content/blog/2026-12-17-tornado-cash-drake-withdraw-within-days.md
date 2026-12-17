---
layout: blog
title: "Justin Drake urges Tornado Cash withdrawals within days"
url: /tornado-cash-drake-withdraw-within-days.html
h1title: "Justin Drake urges Tornado Cash withdrawals within days"
pagetitle: "Tornado Cash: Drake urges withdrawals within days"
metadescription: "Justin Drake shortened his Tornado Cash withdrawal advice from weeks to days, citing possible BN254 attacks whose technical details remain unpublished."
category: blog
featured-image: /images/blog/tornado-cash-drake-withdraw-within-days-ogp.png
intro: "Justin Drake urged Tornado Cash users to withdraw within days as he disclosed further unpublished cryptanalytic work at the Ethereum Foundation."
author: sawinyh
tags: ["News", "DeFi"]
date: 2026-12-17T11:21:54+00:00
---

On December 16, 2026, Ethereum Foundation researcher Justin Drake urged Tornado Cash users to withdraw their funds within days, shortening the weeks-long window in his earlier warning. Speaking at an [Ethereum Institutional webinar](https://www.youtube.com/watch?v=wou8PLzIN0M), he said a damaging attack on the protocol's BN254 cryptography was plausible and disclosed further cryptanalytic work that had not been published.

Drake addressed people holding funds in Tornado Cash directly, asking them to exit "very rapidly" and "potentially over the coming days". He gave no fixed withdrawal deadline. The warning concerned an attack that could become economically viable. He was not reporting a transaction that had drained the pools.

In his December 6 statement, Drake had recommended an orderly evacuation over the coming weeks. His new remarks shorten [the earlier Tornado Cash withdrawal warning](/ethereum-bn254-warning-tornado-cash-withdrawals.html) to days for the same exposed funds. The details of the newly described attack remain unpublished, leaving depositors with a faster withdrawal recommendation but no technical account of that attack to examine.

## A shorter exit window for an immutable proof system

Drake's [original statement](https://x.com/drakefjustin/status/2129579814008893844) identified BN254 as immutably hardcoded into Tornado Cash's smart contracts. It described a possible drain using a single forged proof. The risk concerns the proof system protecting pooled assets, rather than a depositor revealing a private key or signing a malicious approval. The webinar announced no Tornado Cash contract upgrade or replacement pool.

The earlier statement also said the curve should be considered insecure against a classical attacker. Drake argued that AI-assisted mathematical discoveries could bring attacks forward, before the quantum threat that had previously shaped migration planning. His warning thus covers attacks that would not require quantum computing. These remain Drake's assessments of the risk; this article presents no independently reproduced cryptanalytic result.

At the webinar, Drake said an attack could cost "significantly less than the hundreds of millions of dollars" secured by the protocol. He cited that gap as the reason to accelerate withdrawals. He supplied neither a priced attack implementation nor a measured current pool balance. This report has not independently verified the attack cost or the funds held by the protocol on-chain.

His earlier withdrawal precautions were specific: spread withdrawals across fresh addresses to preserve privacy and beware of scams. He asked users to plan an orderly exit for assets beyond pocket change. The new recommendation brings that exit forward to the coming days. Throughout the webinar, Drake continued to discourage panic and rushed decisions, even as he shortened the window for Tornado Cash users.

## What Drake disclosed, and what remains private

Drake described a theoretical breakthrough by a Chinese mathematician and cryptographer that morning. Its constants were not yet practical enough for a short-term attack, he said, but were being improved. His account separated the theoretical improvement from the ability to deploy an attack economically against funds. He provided no working exploit in the remarks supporting his withdrawal warning.

The Ethereum Foundation also had a team of seven experts working on the problem, Drake said. That team had found a "much more devastating attack" and was still assessing its consequences while preparing responsible publication. He gave no publication date. The transcript does not establish the unpublished attack's technical scope or what it would cost to carry out in practice.

Drake separately encouraged large institutions holding other people's money, with exposed public keys, to move their funds relatively soon. He referred to moving into bunker mode. He expressly separated this institutional advice from his recommendation to people holding funds in Tornado Cash. The request to withdraw from that protocol within days was not an instruction he applied to every institution or Ethereum account.

His earlier statement also separated Ethereum itself from applications relying on BN254. Drake said Ethereum L1 was not at risk in that warning. For rollups using the curve, he described permissioned proving, settlement delays monitored by security councils and TEE multi-proving as additional protections. He said he had found none relying solely on the curve for security. That was a report of his findings, not an assurance covering every deployment.

For rollups and applications, Drake recommended moving toward hash-based proofs while avoiding a rushed contract migration. His earlier statement called for operators to review their on-chain and off-chain defenses in the meantime. That includes the safeguards around proof submission and settlement in each operator's own security arrangements. Operators were being asked to examine those defenses, not treat the Tornado Cash withdrawal warning as a universal shutdown instruction.

## Ethereum's migration work is still being integrated

Drake also described a change in the foundation's development work. Smaller teams had been working on isolated cryptographic modules; the effort had now shifted toward integrating them. Larger objects and their bandwidth requirements were among the engineering questions he identified. Alongside that integration work, developers needed familiarity with the cryptography and the tools used to work with it.

The official webinar description says the foundation favors releasing Hegotá, the upgrade after Glamsterdam, in Q1 2027. Core developers would confirm the final scope and date, the moderator said, and the plan remained subject to change. That target belongs to Ethereum's migration planning. The event gave no corresponding schedule for changing Tornado Cash's immutable contracts.

Institutional preparation discussed in the session included inventories of keys and permissions, reviews of custody arrangements, and checks on who controls upgrade, administrator and multisignature keys. The moderator also asked how quickly keys could be rotated and which third-party providers would perform that work. Institutions can carry out those operational checks while developers settle the upgrade's scope.

The Foundation's newly described attack remained unpublished at the webinar. Drake gave neither a release date for its details nor a fixed deadline after which Tornado Cash withdrawals would become unsafe.
