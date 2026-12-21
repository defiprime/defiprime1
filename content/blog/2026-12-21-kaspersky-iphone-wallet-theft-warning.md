---
layout: blog
title: "Kaspersky warns of iPhone wallet theft and social account takeovers"
url: /kaspersky-iphone-wallet-theft-warning.html
h1title: "Kaspersky warns of iPhone wallet theft and social account takeovers"
pagetitle: "Kaspersky iPhone wallet warning: updates and victim protection"
metadescription: "Kaspersky reports iPhone attacks targeting crypto wallets and social accounts, with guidance on updates, clean-device wallets and Lockdown Mode."
category: blog
featured-image: /images/blog/kaspersky-iphone-wallet-theft-warning-ogp.png
intro: "Kaspersky says an iPhone campaign targets crypto wallets and social accounts, urging updates and clean-device wallet migration after suspected exposure."
author: sawinyh
tags: ["News"]
date: 2026-12-21T13:28:24+00:00
---

On December 21, 2026, Kaspersky [disclosed an iPhone campaign](https://www.kaspersky.com/about/press-releases/kaspersky-uncovers-iphone-attacks-using-coruna-and-darksword-to-steal-cryptocurrency-and-hijack-instagram-and-telegram-accounts) targeting cryptocurrency wallets and personal data with the Coruna and DarkSword exploit kits. Its researchers reported successful takeovers of victims’ Instagram and Telegram accounts and urged exposed users to update their phones, move assets to fresh wallets on clean devices, and review active account sessions.

Kaspersky’s Global Research and Analysis Team discovered the campaign in early December. The company says malicious web content can infect a vulnerable iPhone as soon as it loads, without the user clicking or interacting with it. Refusing a suspicious wallet transaction prompt would leave that device exposure unaddressed.

The disclosure contains the researchers’ findings, with no independently verified accounting of stolen assets. Kaspersky says Apple has patched the vulnerabilities used by these exploit chains. According to the company, devices running current iOS releases are protected against them.

## Wallets and personal accounts are both targets

Kaspersky names Coinbase, MetaMask, imToken, TokenPocket, TronLink and Trust Wallet as targets. It describes Tonkeeper support as latent. The list identifies wallet products the campaign targets; it does not confirm successful theft from every product named. The release separately reports that attackers compromised Instagram and Telegram accounts.

The researchers describe Coruna as covering iOS 13 through 17 and DarkSword as covering the examined iOS 18 chain. Those ranges describe the tooling they examined. They do not establish that every device running one of those major versions remains vulnerable after security updates. Kaspersky’s protection claim concerns current releases with the relevant patches installed.

The implants also collect audio, screenshots, photos, clipboard contents, files, protected keychain records, and device and application metadata, Kaspersky says. Collection continues until the device is rebooted. Someone responding to suspected wallet exposure has personal accounts and information to address alongside the remaining assets.

The company identified exploit kit execution originating inside Instagram. It advises users to avoid unfamiliar links or promotional pages within social apps, particularly on older, unpatched phones. Organizations managing employee iPhones should monitor network-level indicators of compromise, it says. Kaspersky also recommends blocking known malicious webpages through mobile threat defense and centralized security monitoring.

## Reboot, update and contain account exposure

A reboot disrupts the campaign’s active in-memory implants, according to Kaspersky. Installing the latest iOS security updates addresses the vulnerabilities that permit reinfection. The company recommends doing both immediately. It also cautions that iOS restrictions prevent third-party security tools from inspecting deep system processes after attackers have bypassed operating system protections.

Apple’s [security releases page](https://support.apple.com/en-us/100100) lists official software updates and links to their security advisories. The list includes Background Security Improvements with advisories that contain vulnerability identifiers. Users can open the security information associated with a release to check what it addresses. Apple describes keeping software current as one of the most important measures for device security. Its release list is the place to check available updates; the campaign’s broad operating-system ranges are not a patch checklist.

Kaspersky recommends that people who suspect exposure while using older, unpatched iOS versions transfer cryptocurrency to fresh wallets created on a clean device. It also calls for reviewing and terminating active login sessions in Instagram and Telegram security settings. These account checks accompany the phone update and asset transfer. Moving funds alone leaves out the social accounts the researchers say attackers compromised.

MetaMask’s [compromised-account guidance](https://support.metamask.com/stay-safe/protect-yourself/ive-been-hacked-scammed-unauthorized-transactions-on-my-account) tells users to check an unfamiliar transaction before treating it as theft. Review its date and time, recipient address, associated application and value on a block explorer and in wallet activity. The transaction may match a legitimate swap, deposit or gas payment. If those checks leave it unauthorized, MetaMask says the wallet is most likely compromised.

The wallet provider tells mobile users to create a new instance of MetaMask on a second device. It warns that deleting the application without a backed-up Secret Recovery Phrase can prevent access to the existing wallet. A wallet created through a Google or Apple account needs another precaution: its instructions say not to connect that same account to the replacement wallet, because the account may also be compromised.

MetaMask tells users to store the new Secret Recovery Phrase safely and never give it to anyone. After moving whatever funds they can remove, users should discontinue the old wallet and all accounts associated with its compromised phrase. The provider also recommends reporting the scam to the relevant authorities.

Attempts to move remaining assets have a limit. MetaMask warns against sending additional tokens into a compromised account to pay gas when a sweeper script is suspected. Its guidance covers damage limitation and offers no guarantee of recovery. The provider says it cannot reverse transactions, restore missing funds or intervene to rescue a self-custody account.

## Lockdown Mode has practical trade-offs

Kaspersky recommends considering Lockdown Mode for elevated-risk individuals. Apple’s [official explanation](https://support.apple.com/en-us/105120) describes an optional protection that restricts apps, websites and features. Some experiences become unavailable. Apple advises updating devices to the latest software before enabling Lockdown Mode to receive the full set of protections.

On an iPhone, the setting is under Settings, Privacy & Security, then Lockdown Mode. Apple’s activation instructions finish with Turn On & Restart and the device passcode. Once enabled, the feature blocks most message attachment types except certain images, video and audio. Features such as links and link previews also become unavailable.

Lockdown Mode restricts web browsing too. Apple says it blocks complex web technologies, which can make sites slower or prevent them from working correctly. Web fonts and images can also be affected. Phone calls, plain text messages and emergency features continue to work, although incoming calls will not ring on a paired Apple Watch.

Apple warns that excluding a website, app or contact reduces Lockdown Mode’s protections and may increase security risk. It recommends making exclusions only for trusted destinations or contacts and only when necessary. Users have to weigh these restrictions when enabling the feature. The restrictions themselves are not evidence that a phone has been infected.

Kaspersky has not confirmed the campaign’s exact delivery route. Social media advertisements and shared links remain possibilities suggested by the observed Instagram execution; the disclosure does not establish either route.
