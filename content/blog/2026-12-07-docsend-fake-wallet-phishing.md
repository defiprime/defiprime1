---
layout: blog
title: "SlowMist traces DocSend phishing to fake Ledger and Trezor apps"
url: /docsend-fake-wallet-phishing.html
h1title: "SlowMist traces DocSend phishing to fake Ledger and Trezor apps"
pagetitle: "DocSend phishing delivers fake Ledger and Trezor apps"
metadescription: "SlowMist traced a DocSend installation lure to fake wallet apps and credential-stealing code. Entered seed phrases should be treated as compromised."
category: blog
featured-image: /images/blog/docsend-fake-wallet-phishing-ogp.png
intro: "SlowMist traced a malicious DocSend installation prompt to counterfeit wallet applications designed to collect recovery phrases and passwords."
author: sawinyh
tags: ["News", "Infrastructure"]
date: 2026-12-07T12:23:14+00:00
---

On December 7, 2026, SlowMist published an investigation into a DocSend phishing lure that delivers counterfeit Ledger and Trezor applications designed to collect passwords and wallet recovery phrases. Its [technical report](https://slowmist.medium.com/threat-intelligence-docsend-document-phishing-stealing-wallet-mnemonics-and-passwords-20c65a864821) follows the document's installation prompt through Windows payloads to code that sends wallet inputs to Telegram.

SlowMist examined files, configurations and static code without running the samples. The report describes what the recovered code can do; it documents no observed infection or confirmed theft. Anyone who entered a recovery phrase into the counterfeit apps should create a new wallet on a trusted, clean device and migrate the assets, the firm advises, even if the interface rejected the phrase.

## A document prompt becomes a Windows installation

The investigation began when an X user asked SlowMist to examine a suspicious document. Its first page displayed the Dropbox DocSend logo, a "Viewing Restricted" notice and a "Download App" button. The document sat on the legitimate sharing platform, but the button took readers to a different domain. The downloaded application displayed the official website while its code fetched additional programs.

The installer uses Windows ClickOnce deployment. Its manifest starts `Launcher.exe`, which launches `DocSend.exe` and loads `DocSend.dll`. The permission declaration lets the application run with the current user's privileges. A downloader runs alongside the visible document-viewing window, using the genuine website displayed inside the application as part of the disguise.

Before fetching its configuration, the program checks process names for analysis tools, including Procmon, Wireshark and IDA. If it finds a match, it suppresses the configuration download. Antivirus detection takes a separate branch: the program records and reports the detected process, then allows the download to continue. The recovered code treats the two checks differently.

Analysts obtained an archive named `UpdatePNG.rar` containing three files with image extensions. All were Windows executables. The downloader writes their contents unchanged under executable filenames and launches them. When more executables remain, it pauses for one minute after launching the first. The image extensions disguise the programs; the downloader runs them as executables instead of opening them in an image viewer.

## Fake wallet errors collect real secrets

A wallet-deployment component fetches separate archives containing `Ledger Wallet.exe` and `Trezor.exe`. Its monitoring loop looks for Ledger Wallet and Trezor Suite processes and includes branches that forcibly terminate them and start replacements. The component also writes a deployment path into the current user's Run registry key to start the program at login. It checks whether application files and persistence entries need restoring.

The fake Ledger lock screen passes any non-empty password input to its collection routine. It then displays "The password entered is incorrect" and clears the field. The Forgot Password route asks for the recovery phrase, claiming it needs the words to reset the password and confirm ownership. The displayed error follows collection of the input, without authenticating it against the user's wallet.

Recovery words reach the sending routine before the application checks them against the mnemonic wordlist. By the time a user sees an invalid-phrase warning, their input has already reached the code that prepares it for transmission. The sending function places passwords and recovery phrases into a Telegram message and submits it over HTTPS.

The fake Trezor application handles input separately. Its recovery button joins the contents of the phrase fields and calls a function that sends the result to Telegram. SlowMist found a shared Telegram recipient configuration in the counterfeit wallet applications. The deployer used a separate destination to report deployment status.

Defiprime previously covered [malware reaching Ledger's website through Optimizely](/optimizely-malware-ledger-website.html). This disclosure concerns a DocSend lure and replacement wallet programs. SlowMist traces the recovered applications and the code that handles their inputs. The report contains no finding of compromised hardware-wallet firmware.

## Browser sessions and developer credentials are also targets

The companion modules can collect information beyond what users type into the fake wallets. A remote-control component includes keyboard monitoring and clipboard collection. It records keystrokes with the window in use, filters and temporarily stores clipboard text, and passes locally recorded input through its control connection.

Another module targets browser cookies through a local database and the browser's debugging interface. SlowMist also identified code intended to process protected browser data. Whether decryption succeeds depends on the browser version, permissions and service status. Finding that capability in the sample does not establish that it accessed every targeted browser account.

The information stealer searches the user's directory for development configuration files that match its filtering criteria, then passes them to packaging and upload modules. It targets cloud, container and deployment tooling, including configurations for AWS, Kubernetes, Google Cloud, Azure and Docker. GitHub CLI, Terraform, Vercel and Netlify configurations are also targets. These files may contain service tokens and credentials.

## The response depends on what ran

SlowMist distinguishes devices that merely viewed the document from those that executed the counterfeit application. It recommends isolation and forensic collection for devices that ran the application. Investigators should check the ClickOnce cache, the launcher-to-application startup chain, randomly named executables in the temporary update directory, and the actual path behind the `MicrosoftEdgeAutoLaunch` Run entry. They should correlate file hashes, scheduled tasks and network records.

Deleting the application or changing its interface password cannot reverse the disclosure of a recovery phrase. SlowMist recommends moving assets to a new wallet created on a clean device. Where devices are confirmed to have run the payloads, it also calls for a review of browser sessions and local cloud and deployment configurations. Relevant sessions should then be revoked or keys rotated from a clean device, according to the data stored.

To avoid the installation lure, the firm recommends confirming the sender through a familiar contact channel and checking where document buttons lead. Software requested by a suspicious document should be obtained independently through an official channel, not through the document's download button. A logo and a legitimate document-hosting domain do not establish that the embedded links are safe.

SlowMist had not obtained the dynamically delivered code that the information stealer can receive from its server. The report also says the complete collection and output paths for every target had not been individually verified.
