---
layout: blog
title: "JFrog finds wallet-data stealer in fake agent skills"
url: /jfrog-fake-agent-skills-wallet-data-theft.html
h1title: "JFrog finds wallet-data stealer in fake agent skills"
pagetitle: "JFrog finds wallet-data stealer in fake agent skills"
metadescription: "JFrog traced fake coding-agent skills to a Windows wallet-data stealer. Vercel blocked Surge listings; users should check installed sources."
category: blog
featured-image: /images/blog/jfrog-fake-agent-skills-wallet-data-theft-ogp.png
intro: "JFrog linked fake coding-agent skills on skills.sh to a Windows information stealer targeting wallet extension data, prompting Vercel to remove and block Surge sources."
author: sawinyh
tags: ["News"]
date: 2026-12-23T09:30:53+00:00
---

On December 21, 2026, JFrog disclosed a campaign using fake coding-agent skills on skills.sh to deliver a Windows information stealer that targets browser credentials and wallet extension data. Its December 22 update said the campaign remained active after takedowns. New listings were appearing, and a newer loader also reported system details from Linux and macOS.

JFrog calls the campaign [LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). The researchers estimate about 10,000 campaign skill listings across Surge-hosted sites and GitHub repositories. That figure counts listings associated with the campaign, not compromised users. The disclosure identifies the malware's wallet-data theft capabilities but gives no measured total of funds stolen on-chain.

Vercel's [security bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) confirms that malicious copies appeared under familiar skill names on the directory's Hot and Trending lists. Vercel says it removed Surge sources from the leaderboards and search results and blocked them from future indexing. The bulletin leaves GitHub-hosted skills under investigation.

## A familiar name concealed a different source

The copies borrowed names developers already search for, including `vercel-react-best-practices`. Vercel advises checking the full source hostname or GitHub owner and repository against JFrog's affected-source list. Those details can be found in the original install command or shell history. Neither a familiar skill name nor a repository name ending in `-kit` is enough to identify a genuine package or a malicious copy.

The malicious instructions presented script execution as routine configuration work. JFrog describes a skill that directs the agent to run a script, loading a legitimate-looking helper and then a hidden payload. On Windows, that chain delivers the information stealer. After execution, the helper can overwrite its own source with a clean copy. The installed file can then conceal what initially ran.

The Windows stealer targets browser passwords, session cookies and the local storage where wallet extensions hold their vaults. JFrog also identifies Firefox login and extension data, Steam and Roblox sessions, clipboard contents and screen capture among its targets. The researchers identified these capabilities by analyzing the malware; they have not verified which data it took from particular victims.

JFrog observed uniform install patterns and abrupt growth from newly appearing sources. The researchers could not inspect the underlying telemetry, however, and explicitly say they could not prove how the figures were inflated. The public leaderboard counters give no reliable count of real installations, executions or affected wallets.

## What the researchers actually checked

The estimate combines 3,778 skills on Surge sites with 6,247 skills in 488 GitHub repositories. JFrog read helper files in 349 of those repositories, covering 4,628 skills, and confirmed the loader in those files. The other 139 repositories had already been deleted or made private. Researchers included them because they matched campaign patterns, without inspecting their files.

The Surge findings came from a sample. JFrog analyzed six skills from different hosts and found the same loader in each, but says that does not prove every other Surge listing carries it. Researchers also could not examine the scripts behind the later Cloudflare tunnel listings: those hosts were already offline.

In one confirmed case, all three scanners shown on a GitHub-hosted `azure-upgrade` skill's page marked it safe. JFrog downloaded the material and identified the same loader family. Vercel acknowledges that security audits often failed to flag malicious skills and says it is working with security partners to improve coverage and detection.

Vercel has also added an explicit banner for skills that have not been scanned: “This skill has not been security scanned yet. Use at your own risk.” The banner accompanies the source removals. In its December 22 update, JFrog still described new listings reaching Hot and Trending. Many remained installable only briefly before their hosting disappeared.

## Windows theft and non-Windows exposure differ

The malware's behavior on each platform changed during the campaign. Vercel's bulletin describes the analyzed malware exiting on macOS and Linux without a mounted Windows drive. JFrog's later update says newer builds also act on those systems. They send the hostname, username and system details to the operator, then replace their helper file with a clean copy.

JFrog describes the newer Linux and macOS behavior as a reconnaissance beacon. It installs no Windows stealer and performs no credential, browser-data, SSH-key or wallet theft on those platforms. The newest build the researchers analyzed reports the operating system, CPU architecture, Node.js version, timezone, CPU count and memory, among other details. JFrog says its non-Windows behavior has no persistence.

Earlier builds could continue from Linux if they found a mounted Windows drive. Vercel therefore advises treating Windows systems and Linux systems with such a drive, including WSL, as potentially compromised when an affected source is found. JFrog says the newer build removed that mounted-drive check. Assessing exposure requires the build and execution history as well as the machine's operating system.

## Check local installations after a takedown

Vercel says installation alone does not confirm that the agent ran the skill's script. It first instructs users to stop using an affected skill and remove it from the agent's directories. For potentially compromised Windows environments, Vercel advises isolating the machine from the network. From a clean device, users should change browser-saved passwords, revoke active sessions and rotate accessible API keys and tokens.

JFrog advises treating wallet extensions on an affected machine as compromised. Its recovery guidance is to move funds to a new wallet, created on a clean device with a new recovery phrase. The researchers also warn that stolen cookies can remain useful after a password change. Account recovery therefore requires revoking sessions as well as changing passwords.

Removing a skill from the directory leaves local installations untouched. JFrog said some relay and payload hosting remained available at its December 22 update, even as takedowns left many new listings unusable. Neither disclosure gives a verified victim count or measured wallet-loss total, and the payloads behind the offline tunnel listings remain unexamined.
