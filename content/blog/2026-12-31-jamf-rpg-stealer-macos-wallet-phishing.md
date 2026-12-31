---
layout: blog
title: "Jamf exposes RPG Stealer targeting Mac wallets with fake updates"
url: /jamf-rpg-stealer-macos-wallet-phishing.html
h1title: "Jamf exposes RPG Stealer targeting Mac wallets with fake updates"
pagetitle: "Jamf RPG Stealer disclosure: Mac wallet data and seed phishing"
metadescription: "Jamf details a fake Chrome updater targeting Mac wallet data and posing as Ledger and Trezor software to request recovery phrases."
category: blog
featured-image: /images/blog/jamf-rpg-stealer-macos-wallet-phishing-ogp.png
intro: "Jamf's RPG Stealer disclosure describes Mac malware that collects wallet data, imitates recovery prompts and keeps remote access alive after the initial theft."
author: sawinyh
tags: ["News", "Infrastructure"]
date: 2026-12-31T11:18:08+00:00
---

On December 29, 2026, Jamf Threat Labs disclosed RPG Stealer, signed macOS malware posing as a Google Chrome updater that targets wallet data and keeps remote access to the infected computer. Its collection targets include MetaMask, Phantom and Coinbase Wallet, while separate phishing windows impersonate Ledger Live and Trezor Suite to ask for recovery phrases.

The [Jamf disclosure](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/) documents automatic data collection, fake permission requests and hidden browser sessions on a compromised host. Researchers analyzed the code and ran the malware in a sandbox against its live command server. The report identifies no verified wallet drain and gives no amount of stolen funds.

Jamf reported the Developer ID used to sign the malicious software to Apple and says it has since been revoked. On an already infected Mac, the malware maintains persistence through a watchdog that restarts its main process when that process stops.

## Wallet files first, recovery phrases later

The collector targets more than a dozen browser wallet extensions. Its desktop-wallet list includes Exodus, Ledger Live, Trezor Suite and Electrum. Jamf identified these products as collection targets; its test did not establish that every listed product surrendered usable signing keys.

The hardware-wallet lure waits for the user to open Ledger Live or Trezor Suite. It then displays a look-alike window titled “Confirm your recovery phrase” and asks for the 24-word phrase. By appearing when the real application launches, the malicious window seems connected to software the user deliberately opened.

Jamf's warning is explicit: “A hardware wallet never needs its recovery phrase typed into a desktop app, so such a window is a reliable sign of compromise.” The attack asks the user to hand over the secret. The report presents no evidence of breached Ledger or Trezor firmware, and users should not enter recovery phrases into these windows.

Defiprime previously covered this kind of impersonation in its reporting on [fake Ledger and Trezor apps used in DocSend phishing](/docsend-fake-wallet-phishing.html). In RPG Stealer, the recovery prompt accompanies malware that also collects browser data and files from local applications.

Collection starts before the victim answers a prompt. In Jamf's sandbox, the initial archive contained keychain files, shell history and a system report with the host's public IP address and installed applications. The malware sent that archive to its server. A later agent instance ran another collection and reached the extended collection steps as well.

The agent saves each core collection step as it finishes, so it can send partial results if collection stops before completion. Failed uploads stay in a local queue, and the agent can recover older checkpoints when it starts again. An interrupted collection may leave a queued copy on the computer as well as material already transmitted to the server.

## Fake Chrome and system requests

The loader carries the signing identifier Chrome.Updater and was signed with a Developer ID belonging to DRASA STUDIO LTD. Jamf found that the application lacked Apple's notarization and the hardened runtime. The loader contained the malicious payload and unpacked it on the victim's Mac; it did not fetch the payload as a separate download.

Another lure asks for Full Disk Access, a permission macOS does not let an application grant itself. The agent displays a Chrome-branded window titled “Google Chrome needs a security update” and claims Chrome Updater needs the permission to finish. A button takes the user to the relevant privacy settings. Jamf identifies this as a malware-generated window, not a request from Chrome or macOS.

The code limits that lure to macOS 27 and later. Jamf tested the sample in a macOS 27.3 virtual machine and granted Full Disk Access partway through the run. Before researchers granted it, the agent repeatedly checked for access and relaunched through its supporting processes. It had already completed the initial core collection without that grant.

The malware also has a login-password dialog that masquerades as System Settings or asks the user to confirm a password. It checks the submitted password and asks again after incorrect entries. With a verified password, it accesses the keychain and reads Chrome's Safe Storage key. This fake system request collects a different secret from the wallet recovery lure.

A further password prompt waits for Chrome to open, then claims the browser needs updating. Jamf found that this trigger refuses to run on Macs whose keychain uses on-device entropy. That condition applied in the researchers' test, so the Chrome password prompt never appeared. Jamf identified the capability in the malware but did not observe it running during the test.

## Access survives the first collection

The persistence component impersonates an Apple service and uses the System Settings icon. Its watchdog restarts the main agent, and the operating system's launch service restarts the watchdog. Jamf states: “Killing the agent alone therefore does not end the infection.” Closing a suspicious window or stopping the visible process leaves the persistence described in the report unaddressed.

The operator's remote access includes an interactive shell, file browsing and transfers, traffic proxying, and the ability to direct updates. A hidden-browser feature copies a Chrome or Firefox profile and reuses stolen cookies. The operator can then use the victim's logged-in sessions from the victim's own machine without a browser appearing on screen.

The collector also targets data outside self-custody software. Jamf lists password managers, messaging applications, cloud credentials, developer configuration files and shell history. Other targets include Apple Notes, Safari data, backup codes and selected files in Desktop, Documents and Downloads. An investigation into wallet exposure on an affected Mac also has evidence of wider credential exposure to consider.

Jamf advises its Mac customers to configure threat prevention, advanced threat controls and web protection to block and report similar threats. The disclosure publishes host indicators for investigators, including the Chrome.Updater signing identifier and the Apple-styled com.apple.systemservices.launcher persistence label.

Jamf gives no victim count or confirmed loss total, and its sandbox findings leave the extent of RPG Stealer's deployment unknown. The company says it continues to monitor related infrastructure and variants.
