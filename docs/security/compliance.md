---
title: "Compliance"
description: "Rules checked against every cloud resource, scored by a template: the platform's Default, ECC, NCA cloud controls, ISO 27001 or your own. With a history of what was fixed, and PDF and Excel reports."
---

<div class="mc-banner ch-appendix" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-sec-compliance.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-shield-check-outline:</span> Chapter 10 · Security</span>

# Compliance

<p class="mc-lead">Rules checked against every cloud resource: disks without backups, subnets without flow logs, load balancers without a WAF, ports open to the internet and more. A template decides which rules count, so the same resources can be scored against the Default rules, ECC, NCA, ISO 27001 or your own.</p>
<span class="mc-path">Menu › Security › Compliance</span>
</div>

## How it works

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">1</span><b>Rules</b><p>Each rule says which resources it looks at and what they must meet, such as "attached disks have a backup policy". Built-in rules come ready; administrators add their own.</p></div>
<div class="mc-card"><span class="mc-num">2</span><b>Templates</b><p>A template groups rules into controls and sets which are on, how strict they are and how the score is worked out. The organization uses one at a time.</p></div>
<div class="mc-card"><span class="mc-num">3</span><b>Checks</b><p>Rules are checked against the latest inventory, on a schedule (every day by default), after each discovery scan and whenever someone presses Recheck.</p></div>
<div class="mc-card"><span class="mc-num">4</span><b>Findings</b><p>A resource that fails a rule is a finding. It stays one until a later check sees it pass, or someone waives it with a reason.</p></div>
</div>

Rules never name a cloud provider. Each check a rule uses, such as *Backup policy assigned*, is defined for every provider that supports it, so the same rule covers OCI and Google Cloud, and a provider added later as soon as its checks are defined. Where a check is not defined for a provider, or its value could not be read on the last scan, the resource reads **Not checked**, never Pass.

### The Default template

Every organization starts with it.

| Rule | Applies to | Severity |
| --- | --- | --- |
| No SSH or RDP open to the internet | Security groups and firewall rules | Critical |
| Buckets are not public | Buckets | Critical |
| Disks have a backup policy | Disks attached to a server, except the system disks of Kubernetes nodes | High |
| Public load balancers are protected by a WAF | Public load balancers | High |
| Databases have automatic backups | Databases | High |
| Certificates are valid, with at least 30 days left | Certificates in use | High |
| Certificates use RSA 4096 or stronger | RSA certificates in use | High |
| Subnets have flow logs | Subnets | Medium |
| Disks are encrypted with a customer key | Disks | Medium, off by default |

The platform has 31 more rules, for sign-in, access keys, encryption, log retention, vulnerability scanning, recovery and more. ECC, NCA and ISO 27001 use most of them, and you can add any of them to Default or to a template of your own.

!!! note "Certificates in use"
    Both certificate rules check only certificates that are **in use**: a load balancer serves them, or your provider links them to another service such as an API gateway. An old copy that nothing uses is not counted. When the platform cannot tell, it checks the certificate anyway.

    To see what uses a certificate, open [Inventory](../inventory.md) and choose **Security**, then **Certificates**. The **Used by** column names the load balancer, or says **Not used**. An unused certificate can usually be deleted, but first make sure no server or application uses a copy of it.

!!! note "Certificate expiry"
    A finding names the date: **Expired 61 days ago (Oct 31, 2026)** or **Expires in 13 days (Jan 14, 2027)**. Days are full days, counted from the moment you open the page or export a report.

    The certificates list in the inventory, and each certificate's details, mark it **Expired**, or **Expires soon** with fewer than 30 days left. This is separate from its status, which comes from your provider: a certificate can still read *Active* after it has expired. Unused certificates get these marks too, although the rule does not check them.

    A certificate starts to fail at the next check after it drops below 30 days.

!!! note "Certificate key size"
    An RSA certificate needs a key of at least 4096 bits. This limit is the platform's own, not a number stated by ECC, NCA or ISO 27001, so among the ready templates only Default has the rule. To check it with a standard, [copy the standard's template](#copy-a-standard-to-change-it) and add the rule to the copy. Elliptic-curve certificates are not covered, and a certificate whose key size could not be read shows **Not checked**.

    Certificates uploaded straight to an Oracle load balancer are checked too, once per load balancer. The certificate's details in the inventory name the load balancer and its listeners. Certificates installed inside servers or Kubernetes are not read.

    To fix a finding, request the certificate again with a **new 4096-bit key**. Renewing with the same key keeps its size. On a load balancer, add the new certificate, choose it on every listener that uses the old one, then delete the old one.

    If your organization edited Default or built its own template before a certificate rule was added, add it with [Add rules](#add-rules-to-a-template).

!!! note "Kubernetes disks and backups"
    The backup rules leave out the **system disk of a Kubernetes node**, in every template. A node that breaks is replaced with a new one, not restored, so its system disk needs no backup. Other rules still cover these disks.

    The **data volumes** your applications use in Kubernetes are still checked, because they hold data. If one is backed up another way, waive the finding and give the reason.

    A server counts as a node when a node pool of a discovered cluster contains it, whatever its name.

!!! note "Unattached disks"
    A disk attached to no server is mainly a cost matter, so it is not part of Default: find these disks under [Cost › Recommendations](../cost/recommendations.md), with what each one costs.

    ISO/IEC 27001:2022 does include the rule **No unattached disks older than 30 days**, under A.8.10, because a forgotten disk can still hold data that should have been deleted. To check it in Default or a template of your own, add it with [Add rules](#add-rules-to-a-template).

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-sec-compliance.png" width="980" alt="The Compliance page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-l" style="left:62.28%;top:5.37%" data-n="1" aria-label="1. Checking"><span>1</span><span class="mc-tip"><b>Checking</b>When rules were last checked, the schedule (administrators change it here) and Recheck to check every rule again now.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:13.69%" data-n="2" aria-label="2. Template"><span>2</span><span class="mc-tip"><b>Template</b>The template shown, with its version beside it when it follows a standard. Look at another one without changing anything; administrators choose the one the organization uses.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:86.26%;top:13.69%" data-n="3" aria-label="3. Export"><span>3</span><span class="mc-tip"><b>Export</b>A PDF or Excel report of the template shown.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:17.1%" data-n="4" aria-label="4. Tabs"><span>4</span><span class="mc-tip"><b>Tabs</b>Findings to work on, the Controls of the template, the Templates, the library of Rules, Coverage: which checks each provider supports, and the History of the score and of what was fixed.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:21.09%" data-n="5" aria-label="5. Score, failing and controls"><span>5</span><span class="mc-tip"><b>Score, failing and controls</b>The template's score, with what was not checked or is waived; the failing findings by severity; and how many controls are met. Click a severity to list only its findings, and again to list them all. Click the Controls card to open the Controls tab.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:33.12%" data-n="6" aria-label="6. By group"><span>6</span><span class="mc-tip"><b>By group</b>The score of each group of controls. Click a group to list only its findings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:34.63%;top:33.12%" data-n="7" aria-label="7. By rule"><span>7</span><span class="mc-tip"><b>By rule</b>Failing, passing and not checked resources per rule. Click a rule to list only its findings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:57.75%" data-n="8" aria-label="8. Status and filters"><span>8</span><span class="mc-tip"><b>Status and filters</b>Failing, Not checked, Waived, Passing or All, then rule, group, severity, kind, provider, account and search.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:63.12%" data-n="9" aria-label="9. Findings"><span>9</span><span class="mc-tip"><b>Findings</b>Each resource and rule with the value read and since when. Click one for the evidence, how to fix it and its history. Tick several to recheck or waive them together.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Checking.</b> When rules were last checked, the schedule (administrators change it here) and Recheck to check every rule again now.</li>
<li data-n="2"><b>Template.</b> The template shown, with its version beside it when it follows a standard. Look at another one without changing anything; administrators choose the one the organization uses.</li>
<li data-n="3"><b>Export.</b> A PDF or Excel report of the template shown.</li>
<li data-n="4"><b>Tabs.</b> Findings to work on, the Controls of the template, the Templates, the library of Rules, Coverage: which checks each provider supports, and the History of the score and of what was fixed.</li>
<li data-n="5"><b>Score, failing and controls.</b> The template's score, with what was not checked or is waived; the failing findings by severity; and how many controls are met. Click a severity to list only its findings, and again to list them all. Click the Controls card to open the Controls tab.</li>
<li data-n="6"><b>By group.</b> The score of each group of controls. Click a group to list only its findings.</li>
<li data-n="7"><b>By rule.</b> Failing, passing and not checked resources per rule. Click a rule to list only its findings.</li>
<li data-n="8"><b>Status and filters.</b> Failing, Not checked, Waived, Passing or All, then rule, group, severity, kind, provider, account and search. Filters stay in the page address, so a filtered view can be shared.</li>
<li data-n="9"><b>Findings.</b> Each resource and rule with the value read and since when. Click one for the evidence, how to fix it and its history. Tick several to recheck or waive them together.</li>
</ol>

A template scores in one of two ways:

- **Every resource equally** (Default): passing ÷ (passing + failing), over all its rules.
- **Every control equally** (ECC, NCA and ISO 27001): the average of the controls' pass rates, so 200 disks do not outweigh 5 users.

Not checked and waived resources are left out either way, so the score is never raised by what could not be checked. A control where some values could not be read counts by the resources that were checked.

## Choose a template

| Template | What it holds | Can it be changed? |
| --- | --- | --- |
| **Default** | The platform's own rules, by category. | Yes, for your organization |
| **ECC** | The Essential Cybersecurity Controls of the Saudi National Cybersecurity Authority (NCA). | No, but you can copy it |
| **NCA cloud controls** | ECC together with the authority's Cloud Cybersecurity Controls (CCC) for cloud customers. | No, but you can copy it |
| **ISO 27001** | The controls of ISO/IEC 27001, Annex A. | No, but you can copy it |
| **Your own** | Whatever you build. | Yes |

Choose **ECC** to see that standard alone, or **NCA cloud controls** to see ECC and CCC in one score.

!!! warning "Likely readiness, not a certificate"
    ECC, NCA and ISO 27001 hold only the controls the platform can measure from your cloud accounts. Policies, training, contracts and other controls that need a person to judge are not in them. The score shows how likely you are to be ready; it is not a certification or an audit.

<div class="mc-split" markdown>
<div markdown>

**Look at a template.** Open the **Template** menu and click <span class="ui">View</span>. The whole page shows your resources as that template sees them, and a bar reminds you which template the organization uses. Nothing is saved.

**Use a template.** Administrators click <span class="ui">Use</span>. You first see the score before and after, how many findings open and how many close. The change is for everyone in the organization, and you can switch back at any time. Waivers are kept. Findings whose rule is not in the new template close as **Not in the current template**, not as fixed.

</div>
<figure class="mc-shot" markdown>
![The Template menu: Default in use, then ECC, NCA cloud controls and ISO 27001, each with a version list, and an own template.](../assets/shots/w-comp-picker.png){ width="420" loading="lazy" }
<figcaption>The Template menu, with the score of each.</figcaption>
</figure>
</div>

### Choose a version

Standards are published in editions. ECC, NCA and ISO 27001 each offer the current version and the one before it, so you can see how ready you are for either.

| Template | Version | Controls |
| --- | --- | --- |
| ECC | **ECC-2:2024** (current) | 19 |
| | ECC-1:2018 | 20 |
| NCA cloud controls | **2024** (ECC-2:2024 + CCC-2:2024) (current) | 21 |
| | 2020 (ECC-1:2018 + CCC-1:2020) | 22 |
| ISO 27001 | **ISO/IEC 27001:2022** (current) | 18 |
| | ISO/IEC 27001:2013 | 15 |

<div class="mc-split" markdown>
<div markdown>

**Look at a version.** Pick it in the **Version** list beside the template's name, in the **Template** menu or on the template's card. The list shows the score of each version. Looking changes nothing for the organization.

**Use a version.** Administrators pick the version, then click <span class="ui">Use</span>. As with any template, you first see the score before and after.

An older version is marked **Superseded** and names the one that replaced it. You can still use it, for example while an audit is based on it.

When a new edition is added to the platform, it appears in the list as the current version. Your organization stays on the version it uses until an administrator changes it.

</div>
<figure class="mc-shot" markdown>
![The ECC card with version ECC-1:2018 chosen: marked Superseded, replaced by ECC-2:2024, with Use, View and Copy.](../assets/shots/w-comp-version.png){ width="420" loading="lazy" }
<figcaption>An older version of ECC, on its card.</figcaption>
</figure>
</div>

What differs between the versions, among the controls the platform can measure:

- **ECC and NCA**: the older versions also check that servers, databases and buckets are hosted inside the Kingdom (ECC 4-2-3-3). The 2024 edition removed that control.
- **ISO 27001**: the 2022 version adds secure configuration (A.8.9), deleting data no longer needed (A.8.10) and monitoring (A.8.16). The control numbers differ too.

### Controls

The **Controls** tab lists every control of the template with its reference, pass rate and status. Open one to see its rules, and click <span class="ui">Findings</span> to go to the resources behind them.

| Status | Meaning |
| --- | --- |
| Met | Every resource checked passes. |
| Partly met | Some resources pass and some fail. |
| Not met | Nothing passes, or a critical rule fails. |
| Not checked | Nothing fails, but some values could not be read. The score counts what was checked. |
| Waived | Every resource is waived. |
| No resources | You have nothing the control applies to. |

<figure class="mc-shot" markdown>
![The Controls tab for NCA, version 2024: 7 of 21 controls met, with one control opened to its rule.](../assets/shots/p-sec-compliance-controls.png){ width="760" loading="lazy" }
<figcaption>The controls of NCA, looked at while the organization uses Default.</figcaption>
</figure>

## Build and edit templates

Administrators manage templates on the **Templates** tab. Everyone else can view them.

<figure class="mc-shot" markdown>
![The Templates tab: Default, ECC, NCA cloud controls, ISO 27001 and Production baseline, each with its score and actions. The three standards are marked Locked and have a version list.](../assets/shots/p-sec-compliance-templates.png){ width="760" loading="lazy" }
<figcaption>The Templates tab.</figcaption>
</figure>

<ol class="steps">
<li>Click <span class="ui">New template</span> to start one, the copy button of a template to start from it, or <span class="ui">Edit</span> to change Default or one of your own.</li>
<li>Give it a name and choose how the score counts: every resource equally, or every control equally.</li>
<li>Click <span class="ui">Add rules</span> and tick rules from the library. Group them into controls, with a reference if you have one. See <a href="#add-rules-to-a-template">Add rules to a template</a>.</li>
<li>Open a control to switch a rule on or off, or to change its severity, its limits or the resources it covers. The change is for this template only.</li>
<li>Watch <b>Result now, before saving</b>: the score, the controls and the findings the template would give.</li>
<li>Click <span class="ui">Save template</span>. If the organization uses it, its resources are checked again straight away.</li>
</ol>

<figure class="mc-shot" markdown>
![The template editor, with the result it would give shown beside it.](../assets/shots/w-comp-editor.png){ width="760" loading="lazy" }
<figcaption>The template editor, with its live result.</figcaption>
</figure>

Changes to **Default** are for your organization only, and it is marked **Edited**. **Reset to original** drops your changes and brings the shipped version back. Default cannot be deleted.

Your own templates can be edited and deleted, except that the one in use cannot be deleted.

### Copy a standard to change it

ECC, NCA and ISO 27001 are marked **Locked**: nobody can edit or delete them, so their score always means the same thing. To add rules, switch some off or change a limit, work on a copy:

<ol class="steps">
<li>On the <b>Templates</b> tab, choose the version on the standard's card and click <span class="ui">Copy</span>.</li>
<li>Rename the copy if you like. It starts with the standard's name and year, such as <i>ECC 2024 (copy)</i>.</li>
<li>Change it and click <span class="ui">Save template</span>. It is now one of your own templates.</li>
<li>Click <span class="ui">Use</span> on its card if the organization should be scored by it.</li>
</ol>

A copy does not follow the standard: when a new version is added, the copy stays as it is.

### Add rules to a template

<div class="mc-split" markdown>
<div markdown>

There are two ways to open the window:

- <span class="ui">Add rules</span> above the controls: each rule you pick becomes a control of its own, in the group of its category.
- <span class="ui">Add rules to this control</span> inside an open control: the rules you pick go into that control.

Tick the rules you want and click <span class="ui">Add</span>. Search by rule, resource or category, or narrow the list with <span class="ui">Category</span>. The list has up to three parts:

- **Suggested**: rules in the same category as the control. Shown only when you add to a control and there are some left to add.
- **Other rules** (or **Rules**, when nothing is suggested): the rest of the library, including your own rules. Any rule can go into any control.
- **Already in this template**: these cannot be ticked. **Already in** names the control that holds the rule.

</div>
<figure class="mc-shot" markdown>
![The Add rules window for a backup control: four suggested backup rules first, then the other rules, each with its category and severity.](../assets/shots/w-comp-add-rules.png){ width="420" loading="lazy" }
<figcaption>Adding rules to a backup control.</figcaption>
</figure>
</div>

A rule can be in a template once. To move it to another control, remove it from the first one, then add it to the other. An added rule is on and starts with the severity and limits it has in the library. Nothing counts until you save the template.

## Export a report

<div class="mc-split" markdown>
<div markdown>

Click <span class="ui">Export</span> and choose PDF or Excel. The report covers the template on the page, whether the organization uses it or not. Filters are not applied. It holds:

- **Summary**: the score, the controls met, partly met and not met, the template with its version, and when it was last checked.
- **Controls** and **Checks**: each control's status, and each rule with its limit, severity and counts.
- **Failing resources**: name, resource ID, account, environment, business application, the value read, how to fix it and since when it fails.
- **Waivers**, with the reason, who made them and until when.
- **Not checked**, with why.

</div>
<figure class="mc-shot" markdown>
![The Export menu: Export as PDF or Export as Excel.](../assets/shots/w-comp-export.png){ width="420" loading="lazy" }
<figcaption>The Export menu.</figcaption>
</figure>
</div>

Excel has one sheet for each part with every row. The PDF lists the first 200 failing findings, worst first, and the first 100 waivers and resources that were not checked; it says so when there are more. Names written in Arabic or another non-Latin script show as question marks in the PDF; the Excel report has them as they are.

A failing resource has no "since" date for a template the organization does not use, because no finding is open for it.

## Fix a finding and recheck it

<ol class="steps">
<li>Open <b>Security › Compliance</b>. The list shows failing findings, most severe first.</li>
<li>Click a finding. The panel shows the rule as it was checked, <b>why it fails</b> (the value read and what the rule needs), <b>how to fix</b> it and its history.</li>
<li>Fix the resource in your cloud console, as the steps say.</li>
<li>Click <span class="ui">Recheck</span>. The resource's cloud account is scanned again for that kind of resource, then the rule is checked. When the fix is seen, the finding closes as <b>Fixed</b> and appears on the <a href="#see-what-was-fixed-and-what-it-did-to-the-score">History tab</a>, with the points it added to the score.</li>
</ol>

<figure class="mc-shot" markdown>
![A finding: the rule, why it fails, how to fix it and its history, with Recheck, Waive and Open resource.](../assets/shots/w-comp-drawer.png){ width="760" loading="lazy" }
<figcaption>A finding: the rule, why it fails, how to fix it and its history.</figcaption>
</figure>

### See the resource without losing the finding

<ol class="steps">
<li>In the finding, click <span class="ui">Open resource</span>. The resource's details open on top, with all their tabs.</li>
<li>To go back, close the details with <b>X</b> or <kbd>Esc</kbd>, or click the edge of the finding that still shows on the left. The finding is still open where you left it.</li>
</ol>

<figure class="mc-shot" markdown>
![A security group's details open on top of its finding, whose edge shows on the left.](../assets/shots/w-comp-resource.png){ width="760" loading="lazy" }
<figcaption>The resource opens on top; the finding stays open behind it.</figcaption>
</figure>

Findings about an access key, a cloud account or a business application have no <span class="ui">Open resource</span> button.

### How rechecks are limited

A finding's Recheck starts a real scan, so an organization can run a limited number an hour (6 by default). If a scan of that account is already running, the recheck waits for it. Rechecks that get no answer within 2 hours expire; the next check picks up the fix anyway.

## See what was fixed, and what it did to the score

The **History** tab, the last one, shows how the score of your organization's template moved, and which findings were fixed, improved or waived. Choose **30 days**, **90 days** or **This year** at the top right.

<figure class="mc-shot" markdown>
![The History tab: score 61.5%, 9.3 points up in 30 days, 7 findings fixed, the score over time, what moved it and the fixes by rule.](../assets/shots/p-sec-compliance-history.png){ width="760" loading="lazy" }
<figcaption>The History tab.</figcaption>
</figure>

- **Compliance score**: the score now, and its change over the period.
- **Findings fixed**: how many, how severe, and how long they were open on average.
- **Score over time**: the last check of each day. A green dot marks a day with fixes.
- **What moved the score**: the lines add up from the first score of the period to the score now.
    - **Fixes**: points gained.
    - **Started failing**: points lost to resources that passed before.
    - **Waivers**: points from findings that were waived, less those of waivers that ended.
    - **Other changes**: new or removed resources, changed rules and values that could not be read.
- **Fixes by rule**: where the points came from, most first.

### Check one entry

Under the summary, the list holds each finding that was fixed, improved, waived or removed. Filter it by result, search by resource or rule, and click a row for the details: the value **before** and **after**, since when it failed and which check found it. A waiver shows who made it, the reason and until when.

<figure class="mc-shot" markdown>
![The list with two entries opened: a certificate that expired 4 days ago before and expires in 210 days after, and a waived disk with who waived it, the reason and the end date.](../assets/shots/w-comp-history.png){ width="760" loading="lazy" }
<figcaption>A replaced certificate, with the value before and after, and a waived disk, with the reason.</figcaption>
</figure>

| Result | Meaning |
| --- | --- |
| Fixed | The resource failed the rule and now passes the same rule, with the same limits. "Was waived" means it was fixed while a waiver was running. |
| Improved | It still fails the rule, but less than before. No points. |
| Waived | Someone accepted the finding, so it no longer counts in the score. It is not a fix. |
| Waiver ended | The end date passed or someone revoked the waiver, and the finding is open again. The points of the waiver are taken back. |
| Failed again | It was fixed, then failed again. Its points are not counted. |
| Removed | The resource was deleted while it was failing. It is listed, but is not a fix and has no points. |

A waiver, a changed rule or limit, and a change of template are never counted as fixes.

### When part of a finding is fixed

Each resource counts on its own. If 10 disks have no backup policy and you give one to 4 of them, the list shows 4 fixes with their points.

When one resource gets better but still fails, it is listed as **Improved**:

- A security group was open to the internet on ports 22 and 3389, and now only on 22.
- Logs were kept for 30 days and are now kept for 60, while the rule needs 90.
- One of two conditions of the rule is now met.

An improvement has no points, because the resource still breaks the rule. Time that passes is not a change, such as a certificate that gets closer to its end date. If the resource goes back to how it was, the entry is removed.

### How points work

A point is one percentage point of the score. A fix's points are what it added to the score when it was found, and they do not change later. They depend on the template and on how many resources are checked, so the same fix is worth more in a small organization than in a large one.

Waiving a finding raises the score too, because the finding is left out of it. Those points are on the **Waivers** line and never under **Fixes**, so you can see how much of a better score comes from real work. A finding fixed while it is waived is worth less than usual: the waiver had already taken it out of the score.

Points of two templates cannot be compared. If the organization changed its template during the period, the score change and the points count from that day, and the page says so. Earlier fixes stay in the list with the template they were counted in.

### Report the history

On the History tab, <span class="ui">Export</span> gives a PDF or Excel report of the period: the summary, what moved the score, the fixes by rule, and each entry of the list with its values before and after. Waivers come with who made them, the reason and the end date. Excel lists more rows than the PDF, which has the newest 300, and adds the resource ID, environment and business application.

!!! note "When the history starts"
    The history is recorded from the day this feature reached your organization, and nothing earlier is added. Until there is something to show, the tab says **No fixes recorded yet**, with the date recording started.

    The tab always shows the template your organization uses. If you pick another template there, its findings open instead.

## Get an alert when something starts to fail

Administrators can switch on alerts for every control, or only for some groups and controls, in [Operations settings](../operations/settings.md#get-alerts-for-compliance). Only new failures raise one. The alerts are listed under [Operations › Alerts](../operations/alerts.md#read-a-compliance-alert) and can be [sent by email](../settings/notifications.md#get-alerts-by-email).

## Get a weekly or monthly summary by email

A **Compliance summary** email shows the score, what was fixed and what started to fail, compared with the week or month before. It can carry every failing finding as a CSV file. Create one under [Settings › Notifications](../settings/notifications.md#get-a-weekly-compliance-summary). Administrators can change its parts and texts with a [notification template](../settings/notification-templates.md).

## Waive a finding

Some findings are accepted on purpose, such as a disk rebuilt every night that needs no backup.

<ol class="steps">
<li>Open the finding, or tick several findings in the list.</li>
<li>Click <span class="ui">Waive</span>, write the reason, and optionally pick an end date (at most a year ahead by default).</li>
<li>The finding moves to <b>Waived</b> and is left out of the score. When the end date passes, it fails again if nothing changed.</li>
</ol>

To undo a waiver, open the finding and click <span class="ui">Revoke waiver</span>. Waivers keep who made them, when and why. Each waiver, and its end, is also listed on the <a href="#see-what-was-fixed-and-what-it-did-to-the-score">History tab</a> with what it did to the score.

## Check now, or change the schedule

<div class="mc-split" markdown>
<div markdown>

Click <span class="ui">Recheck</span> at the top of the page to check every rule again against the latest inventory, right away. It does not scan the cloud, so it takes only a moment.

Administrators set how rules are checked from the menu beside it:

- **Automatic**: every 1, 3, 6 or 12 hours, every day (the default), every 2 or 3 days, or every week, and after each discovery scan.
- **Manual only**: only when someone presses Recheck.

</div>
<figure class="mc-shot" markdown>
![The check schedule menu: Automatic with an interval, or Manual only.](../assets/shots/w-comp-schedule.png){ width="420" loading="lazy" }
<figcaption>The check schedule menu.</figcaption>
</figure>
</div>

## Rules

The **Rules** tab is the library templates are built from: what each rule needs, the resources it applies to, its category, severity and providers, and the templates that use it. A rule counts only once a template holds it. Whether it is on, its severity and its limits are set in each template.

<figure class="mc-shot" markdown>
![The Rules tab: the library of rules, with the templates each is used in.](../assets/shots/p-sec-compliance-rules.png){ width="760" loading="lazy" }
<figcaption>The Rules tab.</figcaption>
</figure>

The settings below the list hold the longest waiver and how many finding rechecks an hour. An empty field uses the platform default shown in it.

### Build a rule

<ol class="steps">
<li>Click <span class="ui">New rule</span>, or the copy button of a rule to start from it.</li>
<li><b>What it checks</b>: the kind of resource, and the providers (all by default).</li>
<li><b>Which resources</b>: conditions that pick the resources, such as an environment, a business application, a cloud account, a tag or a name pattern. Leave it empty for every resource of that kind.</li>
<li><b>What they must meet</b>: one or more conditions, all of them or any of them.</li>
<li><b>Name, severity and fix</b>: the steps shown on every finding.</li>
<li><b>What it would find now</b> previews the rule against the current inventory as you type: how many resources it covers, fail, pass or cannot be checked.</li>
<li><b>Add to template</b>: the template that gets the rule. Only Default and your own templates are listed. If the organization uses a standard, <a href="#copy-a-standard-to-change-it">copy it</a> first.</li>
<li>Click <span class="ui">Save rule</span>. If the organization uses that template, the rule is checked straight away.</li>
</ol>

<figure class="mc-shot" markdown>
![The rule builder with its live preview: 8 in scope, 3 failing, 4 passing.](../assets/shots/w-comp-builder-2.png){ width="760" loading="lazy" }
<figcaption>The rule builder's live preview.</figcaption>
</figure>

Built-in rules stay as they are in the library. To change one for your organization, edit it in Default or in a template of your own, or copy it to make a rule of your own. Your own rules can be edited or deleted here.

## Coverage

The **Coverage** tab lists every check, the kind of resource it applies to and its state for each provider:

| Mark | Meaning |
| --- | --- |
| ✓ | Defined: resources of that provider are checked. |
| ~ | Partly: some resources read Not checked. Hover for why. |
| – | Not defined yet: resources of that provider read Not checked. |
| n/a | Does not apply to that provider. |

<figure class="mc-shot" markdown>
![The Coverage tab: each check by provider, and how many rules use it.](../assets/shots/p-sec-compliance-coverage.png){ width="760" loading="lazy" }
<figcaption>The Coverage tab.</figcaption>
</figure>

## A resource's compliance

Every disk, subnet, load balancer, server, bucket, database and security group has a **Security Compliance** tab in its details panel (Inventory or wherever it opens): each rule's result for it, the value read, what the rule needs and how to fix it. **Open in Security › Compliance** takes you to its findings to recheck or waive them.

Under them, **Related resources** shows the results of what the resource relies on, such as a server's disks, security groups, subnet and load balancers. See [See a resource's compliance](../inventory.md#see-a-resources-compliance).

!!! note "Who can do what"
    Everyone in the organization sees findings, the history, every template and its result, rules and coverage, and can export the reports. Operators and above recheck and waive findings. Administrators and owners choose the template, build and edit templates and rules, and change settings and the check schedule.
