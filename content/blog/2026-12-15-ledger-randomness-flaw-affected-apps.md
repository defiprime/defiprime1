---
layout: blog
title: "Ledger details randomness flaw affecting signing keys across device apps"
url: /ledger-randomness-flaw-affected-apps.html
h1title: "Ledger details randomness flaw affecting signing keys across device apps"
pagetitle: "Ledger randomness flaw: affected apps and migration steps"
metadescription: "Ledger's technical report explains a signing flaw affecting Babylon Vault, Acre, Core and other apps, with OS updates and fund migration required."
category: blog
featured-image: /images/blog/ledger-randomness-flaw-affected-apps-ogp.png
intro: "Ledger disclosed how biased signature nonces exposed signing keys across device apps and why affected users need to move funds after updating."
author: sawinyh
tags: ["News", "Infrastructure"]
date: 2026-12-15T14:23:41+00:00
---

On December 15, 2026, Ledger published a [technical report on a randomness flaw](https://www.ledger.com/blog-os-randomness-signatures-technical-report) that could let an attacker recover a private key from enough signatures made by the same address. Ledger released the fix on December 11, but says addresses that signed before the update remain exposed and asks affected users to migrate funds.

The affected device apps include Bitcoin Taproot, Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar. Ledger traces the defect to its operating system and the use of its random output for Schnorr signing. The company says: “The blockchain protocols themselves were not impacted.” This disclosure concerns signing software, separate from the earlier [Ledger physical-device investigation](/ledger-tampered-devices-berlin-dubai.html).

## How the bias reached signatures

Ledger's security team received the report through its Bug Bounty Program on December 10. It described how an attacker could recover the private key behind a Bitcoin Taproot account under certain conditions, using signatures already public on the blockchain. The report identified signatures produced by Bitcoin app versions older than 2.6.0, which Ledger had released on November 12.

The November release introduced synthetic nonces and checked signatures before sending them, following BIP-340 recommendations. Ledger says those changes were part of broader defense-in-depth work that began before the vulnerability report. The same Bitcoin app update became available for Ledger Nano S on December 11.

The OS defect came from a mismatch between the amount of randomness requested and the size of the number allocated to hold it. For a 256-bit curve, the function needed 40 random bytes: 32 for the number and another 8 for extra bits. The big-number interface allocated space in whole words. With a 32-byte word for this curve, it rounded the request up to a 64-byte working number.

The function put its 40 random bytes in the most significant part of that allocation and left the remaining 24 bytes untouched. Newly allocated numbers started at zero, so those least significant bytes stayed zero. The subsequent reduction operated on the entire 64-byte number, including the untouched portion.

Ledger explains that reducing a multiple of 64 modulo another multiple of 64 leaves a multiple of 64. Adding 1 then produced a value whose six lowest bits were always 000001. The function returned numbers with a predictable low-bit pattern instead of the intended random distribution.

Most internal uses of the function escaped the effect. In those uses, the random value masked an internal computation and cancelled out of the final result. Schnorr signing in random-nonce mode was the exception: the SDK used the output of `cx_bn_rng()` as the signature nonce. That carried the bias into signatures and created the key-recovery risk the researchers described.

The patch fills the entire allocated working number with random bytes, including the space added by allocation rounding. For the 256-bit example, it fills all 64 bytes instead of the first 40. Ledger says the reduction now operates on a fully random value, with no portion left at zero.

## Affected versions and the migration requirement

Ledger identifies Bitcoin Taproot app version 2.5.1 and earlier as affected on its products other than Nano S. For Nano S, it names version 2.2.9. The affected-app list also includes Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar, but gives no individual app-version numbers for them.

The company explicitly excludes Secret Recovery Phrases and the hardware true random number generator from the affected components. The exposed material is the signing key that an attacker could recover from vulnerable signatures. Users still need to move funds away from addresses that produced those signatures, even though their recovery phrase is unaffected.

Ledger says that after users update the OS and reinstall device apps, signatures from a newly generated address no longer leak information about its private key through this attack. It adds: “Addresses that signed transactions before the update are still exposed”. Its instructions require users to migrate funds as well as update the device.

The report gives these OS versions for the update:

- Ledger Stax: 1.11.2.
- Ledger Flex: 1.7.2.
- Ledger Nano Gen5: 1.2.2.
- Ledger Nano X: 2.8.2.
- Ledger Nano S Plus: 1.7.2.

For Nano S, Ledger instructs users to update to OS version 2.1.0, reinstall device apps and migrate funds to a Native SegWit account beginning with `bc1q`. It asks users to choose a fee sufficient for quick confirmation and verify the destination on the device screen. Its instruction for the previous account is explicit: “Do not use Taproot on the previous account again.” Ledger tells users of the other affected apps to follow the same update steps.

Ordinals, Inscriptions and Runes require a separate sequence. Ledger says to move them first to a new 24-word Secret Recovery Phrase using an Ordinals-aware wallet, such as Xverse, before transferring the remaining bitcoin. It warns that handling those assets incorrectly can cause permanent loss.

The linked [Ledger migration guide](https://support.ledger.com/article/8460010791069-zd) describes transferring remaining crypto assets to temporary accounts under the user's control before resetting. It specifies using the Ledger device with Ledger Wallet, the application formerly called Ledger Live, to make those transfers. Tokens go first, followed by native coins such as $ETH or $BNB. That order leaves enough funds in the sending accounts to cover transaction fees.

The guide lists several temporary destinations: an account on a crypto exchange, a software wallet, or another account stemming from a different Secret Recovery Phrase than the potentially compromised one. Its references to a potentially compromised phrase are part of the general migration instructions. Ledger's technical report excludes Secret Recovery Phrases from this flaw and identifies signatures made by affected apps as the source of signing-key exposure.

After the transfers, the guide recommends removing the empty old accounts from Ledger Wallet to prevent accidental deposits back into compromised accounts. It also warns users never to enter a Secret Recovery Phrase into Ledger Wallet, another software application, a website or a computer.

## Testing commitments and investigation

Ledger says it is working with on-chain investigation and fund-tracking companies to monitor funds and seek freezes where feasible. This is Ledger's account of its response. This article makes no independently verified claim about transactions or losses.

The company plans regular statistical tests of every Ledger OS function that provides random numbers, checking for uniform output without bias. It says it will publish a test report with every OS release. Ledger also promises links to independent third-party assessment reports in release notes when those assessments are available.
