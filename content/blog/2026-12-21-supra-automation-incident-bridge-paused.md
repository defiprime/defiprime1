---
layout: blog
title: "Supra pauses bridge redemptions after native automation exploit"
url: /supra-automation-incident-bridge-paused.html
h1title: "Supra pauses bridge redemptions after native automation exploit"
pagetitle: "Supra pauses bridge after native automation exploit"
metadescription: "Supra has paused automation and bridge redemptions after an exploit. Wrapped-asset holders must wait for reserves to be restored before the bridge reopens."
category: blog
featured-image: /images/blog/supra-automation-incident-bridge-paused-ogp.png
intro: "Supra has suspended native automation and bridge redemptions following an exploit that affected ecosystem pools, vaults and individual accounts."
author: sawinyh
tags: ["News"]
date: 2026-12-21T12:22:43+00:00
---

On December 18, 2026, an attacker exploited Supra's native automation feature and withdrew funds from ecosystem pools, vaults and individual accounts. Supra's [incident disclosure](https://supra.com/news/automation-incident/) says the bridge and automation remain paused, while mainnet continues processing transactions. Holders of its wrapped assets cannot redeem them until the bridge reopens.

Supra estimates that the attacker withdrew about 2.07 billion SUPRA, worth roughly $200,000, plus smaller amounts of other tokens, from 25 accounts. It places the attack between 10:50 and 13:00 UTC. The loss totals are the operator's estimates and have not been independently reconstructed here. Supra attributes the incident to an automation defect and says no private keys were compromised.

## Redemptions and pending transfers

The redemption suspension covers $supETH, $supBTC, $supUSDC and $supUSDT. Supra says it will restore the Ethereum reserves backing these tokens before reopening the bridge. The notice gives no reopening date. Restoring the reserves is still a commitment; Supra has not reported that recovery as complete.

Transfers already sent from Ethereum to Supra may also be pending. Supra says it will settle those transfers before reopening the bridge and tells users they do not need to send anything again. This instruction covers funds already in transit from Ethereum to Supra, alongside the suspension of wrapped-token redemptions in the other direction.

Supra also warns users about applications holding deposits. It says some ecosystem pools, vaults and lending applications were affected, and tells users not to deposit into an affected application until that application's team confirms it is safe. Users should check those teams' official channels for updates. Existing automation tasks will not run during the suspension, and users cannot register new tasks until Supra re-enables the feature.

Users whose accounts lost funds are asked to report through the Supra Support Portal linked in the disclosure. They should select Mainnet, include the wallet address and mention “automation incident.” Supra says users will receive a confirmation email with a ticket ID and should continue replying in that email thread. The notice also warns: “We will never ask for your private key or seed phrase, or ask you to send funds to recover tokens.”

## What Supra says was taken

According to the disclosure, most of the stolen $SUPRA came from lending and staking protocols, decentralized-exchange liquidity pools, user vaults and the bridge's own $SUPRA vault. The attacker also took funds from individual accounts. Supra reports that about 169.7 million OG was taken.

The operator divides the stolen $SUPRA into funds moved out of Supra and funds blocked on its own chain. It says the attacker bridged about 844.6 million SUPRA to Ethereum and sold it. About 1.23 billion SUPRA remains in the attacker's blocked accounts on Supra. The reported blocked balance is still held in those accounts; the disclosure does not describe it as funds distributed back to affected users.

Supra says the attacker also created unbacked $supETH, $supBTC, $supUSDC and $supUSDT, then redeemed some of them for about $33,000 of Ethereum bridge reserves. According to the notice, nearly all the remaining unbacked tokens are in blocked accounts. Supra reports the reserve loss separately from its estimate of stolen $SUPRA.

The [SupraNova documentation](https://docs.supra.com/supranova) describes a mainnet route between Ethereum and SupraMVM. On the source chain, the bridge locks an original asset or burns a wrapped token, then posts a transfer message. On the destination chain, the receiving application acts on the verified message. It mints the corresponding wrapped token or releases the original asset to the recipient. The incident notice says this redemption path is now unavailable.

The official [contract registry](https://docs.supra.com/supranova/reference/contract-addresses) identifies the Ethereum TokenBridge proxy and instructs integrators to call proxies rather than implementations. A [pinned reading of that proxy](https://etherscan.io/address/0x4ef3de5d92c9d5d49205c3ee16f84a1f538e70f5) at Ethereum block 26668158 confirmed deployed code. The generic reader returned no pause value. The check establishes deployment only. Supra's disclosure is the source for the pause status and the reserve-loss estimate.

## Automation remains disabled pending activation of the fix

Supra's response timeline records automation being disabled by governance on December 18 at 16:26 UTC. The bridge was paused on chain on December 19 at 00:09 UTC. A governance upgrade blocked attacker accounts at 01:32 UTC, and public RPC access was fully restored at 06:50 UTC. These are Supra's reported times. The governance-execution timestamps have not been independently verified here.

The [automation documentation](https://docs.supra.com/automation) sets out what users register: a target function, its arguments and limits covering gas, expiry and fee caps. The target function's own logic determines whether the action proceeds. Registration checks the function references, argument types and limits. The registering account pays a fee and locks a deposit equal to the fee cap, and an accepted task becomes active at the next cycle.

Validators process the task payload at the end of each block and execute the target function directly. They do not extract and evaluate a separate condition before calling it. Any conditional logic sits inside the function and uses the current blockchain state. The documentation describes these execution rules, but Supra has yet to publish a full technical postmortem explaining the defect.

Under normal operation, tasks persist across blocks until they expire or are cancelled. Users can cancel tasks manually. Fee-cap limits or insufficient balances can also trigger automatic cancellation. Automatic removals take place at a cycle boundary, and a manually cancelled active task is removed at the next cycle boundary. During the incident suspension, Supra says existing tasks do not execute at all.

Supra released node version v11.7.4 on December 20 at 11:02 UTC. The fix requires node operators to upgrade and a governance proposal to activate it. Supra says automation will remain off until both steps are complete. The bridge will remain paused until reserves are restored and checks are finished. Supra has promised a full technical postmortem once the fix is live.
