---
layout: blog
title: "Keyring flags redemption risk in tokenized DeFi collateral"
url: /keyring-tokenized-collateral-redemption-risk.html
h1title: "Keyring flags redemption risk in tokenized DeFi collateral"
pagetitle: "Keyring flags redemption risk in tokenized DeFi collateral"
metadescription: "Keyring warns that off-chain redemption rights can conflict with DeFi collateral custody and calls for issuer checks and stronger lending agreements."
category: blog
featured-image: /images/blog/keyring-tokenized-collateral-redemption-risk-ogp.png
intro: "Keyring Research has warned that tokenized assets pledged in DeFi can carry redemption rights that lending contracts do not control."
author: sawinyh
tags: ["News", "RWAs"]
date: 2026-12-23T08:22:37+00:00
---

On December 23, 2026, Keyring Research [published a disclosure](https://x.com/KeyringResearch/status/2135558286514528267) warning that the legal rights attached to tokenized assets can conflict with their use as DeFi collateral. It asked risk managers to review collateral terms, particularly whether an issuer can redeem an investor's interest while the corresponding tokens remain in a lending contract.

Keyring says the issue affects almost all tokenized assets. The disclosure names no affected assets and reports no completed exploit transaction or measured loss. Its warning concerns issuer procedures and legal ownership, with consequences that depend on each asset's documents and the lender's rights. The claim about how widely the risk applies is Keyring's assessment.

The researchers say they contacted five leading tokenized-asset issuers as a stress test. Almost all could redeem to a new wallet, according to Keyring. Some clarified or reviewed their procedures after the researchers raised the issue. Keyring says nondisclosure agreements prevent it from identifying individual issuers, leaving the public record insufficient to establish which collateral markets are exposed.

## A token pledge can leave a separate legal claim

The disclosure starts with the token balance and the issuer's ownership register. A lending contract can hold the token while the issuer still recognizes a named investor as the legal holder of the underlying interest. Keyring asks whether that investor retains a route to redemption or recovery outside the contract that holds the collateral.

In its hypothetical, a borrower pledges tokenized assets, borrows against them and then obtains redemption through the issuer to another wallet. The amounts in the example are illustrative, not reported losses. The collateral review turns on whether the asset's terms and the issuer's procedures prevent the underlying interest from being paid out separately from the tokens pledged to the lending contract.

Keyring distinguishes a contractual right to redeem to the investor's legal person from an operational risk at the issuer. For the operational risk, it says the issuer's contractual relationship may extend only to its investors. The issuer may have no corresponding responsibility to users of lending markets that accept its tokens. Some issuers told the researchers that those markets were outside their responsibility.

The disclosure also asks protocols to consider circumstances beyond wallet recovery. Death, court orders such as divorce proceedings, and acquisitions can create competing claims over an interest represented on-chain. Keyring says issuers may be acting in good faith and within their legal obligations. Its concern is how lending protocols accommodate those obligations while holding the token as collateral.

## Existing terms leave different questions to different parties

[Euler's published terms](https://euler.finance/terms), cited in Keyring's discussion, separate the interface from the lending protocol. The products provide a means of interacting with the protocol, according to the terms. Neither the company nor the products manage or control protocol transactions or assets. The terms also say the company is not an intermediary or custodian and has no fiduciary relationship with users over their activities.

Those clauses describe the company's role. Keyring asks a separate question: whether a lender has an enforceable claim against a borrower who redeems the underlying collateral elsewhere. The researchers argue that pre-existing terms between the parties would help establish that claim. They acknowledge that its success depends on the issuer's documents, the lender's rights over the fund interest and applicable law.

The statutes linked in the disclosure concern different parts of that legal assessment. [New York corporate law](https://www.nysenate.gov/legislation/laws/BSC/624) requires a shareholder record containing names, addresses, holdings and the dates holders became owners of record. It permits records in written form or another form capable of conversion into writing. The requirement governs the corporate ownership record; it does not establish that a particular tokenized asset can be redeemed away from a lender.

[New York's secured-transactions rules](https://www.nysenate.gov/legislation/laws/UCC/9-315) provide, subject to their exceptions, that a security interest continues in collateral after disposition unless the secured party authorized a disposition free of that interest. A security interest also attaches to identifiable proceeds. Recovery analysis depends on the existence and protection of the lender's legal claim. These provisions leave room for lender recourse, rather than supporting a blanket conclusion that lenders have none.

Keyring calls its legal discussion preliminary. It says it used Claude and Codex sessions to explore the issue and checked the result with general counsel at a surface level. The disclosure is not legal advice, nor is it a court decision establishing that a borrower can defeat a lender's claim.

## Proposed fixes change redemption checks or lending agreements

The simplest mitigation Keyring proposes is for the issuer to check for an outstanding loan before processing redemption. Lending-protocol operations could remain unchanged under that approach. The issuer would need an operating procedure and a list of protocols to check. Keyring says protocols favor this approach more than issuers do because the issuer would have to carry out the checks.

A wrapper model would place a smaller network of direct investors between the original issuance and subsequent DeFi users. In Keyring's description, those investors would wrap the assets for use in protocols. Downstream users' rights would be tied to wallet ownership. The researchers present the wrapper as a way to mitigate the underlying legal risk, while acknowledging that it would not eliminate that risk.

A direct credit agreement would address the relationship between lender and borrower. Keyring proposes pooled agreements that give lenders a claim against borrowers when collateral fails, specify jurisdiction and limit claims in line with the intended collateral arrangement. Enforcing the agreements would require a way to identify borrowers and lenders. Keyring also flags regulatory complications from formally recognizing the credit relationship.

The disclosure leaves the issuer-by-issuer findings unnamed and gives no implementation timetable for the proposed remedies. Whether a particular market needs a change depends on its collateral's redemption and recovery terms, the issuer's procedures and the lender's enforceable rights.
