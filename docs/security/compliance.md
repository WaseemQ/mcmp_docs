---
title: "Compliance"
description: "Rules checked against every cloud resource: disks without backups, subnets without flow logs, load balancers without a WAF, ports open to the internet and more."
---

<div class="mc-banner ch-appendix" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-sec-compliance.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-shield-check-outline:</span> Chapter 10 · Security</span>

# Compliance

<p class="mc-lead">Rules checked against every cloud resource: disks without backups, subnets without flow logs, load balancers without a WAF, ports open to the internet and more.</p>
<span class="mc-path">Menu › Security › Compliance</span>
</div>

## How it works

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">1</span><b>Rules</b><p>Each rule says which resources it looks at and what they must meet, such as "attached disks have a backup policy". Built-in rules come ready; administrators change them or add their own.</p></div>
<div class="mc-card"><span class="mc-num">2</span><b>Checks</b><p>Rules are checked against the latest inventory, on a schedule (every day by default), after each discovery scan and whenever someone presses Recheck.</p></div>
<div class="mc-card"><span class="mc-num">3</span><b>Findings</b><p>A resource that fails a rule is a finding. It stays one until a later check sees it pass, or someone waives it with a reason.</p></div>
</div>

Rules never name a cloud provider. Each check a rule uses, such as *Backup policy assigned*, is defined for every provider that supports it, so the same rule covers OCI and Google Cloud, and a provider added later as soon as its checks are defined. Where a check is not defined for a provider, or its value could not be read on the last scan, the resource reads **Not checked**, never Pass.

### The built-in rules

| Rule | Applies to | Severity |
| --- | --- | --- |
| No SSH or RDP open to the internet | Security groups and firewall rules | Critical |
| Buckets are not public | Buckets | Critical |
| Disks have a backup policy | Disks attached to a server | High |
| Public load balancers are protected by a WAF | Public load balancers | High |
| Databases have automatic backups | Databases | High |
| Subnets have flow logs | Subnets | Medium |
| No unattached disks older than 30 days | Disks | Low |
| Disks are encrypted with a customer key | Disks | Medium, off by default |

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-sec-compliance.png" width="980" alt="The Compliance page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-l" style="left:63.13%;top:5.64%" data-n="1" aria-label="1. Checking"><span>1</span><span class="mc-tip"><b>Checking</b>When rules were last checked, the schedule (administrators change it here) and Recheck to check every rule again now.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:14.65%" data-n="2" aria-label="2. Tabs"><span>2</span><span class="mc-tip"><b>Tabs</b>Findings to work on, the Rules, and Coverage: which checks each provider supports.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:18.84%" data-n="3" aria-label="3. Score and tiles"><span>3</span><span class="mc-tip"><b>Score and tiles</b>The compliance score with its change over 7 days, failing Critical and High findings, Not checked and Waived.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:27%" data-n="4" aria-label="4. By category"><span>4</span><span class="mc-tip"><b>By category</b>The score of each category: backup, logging, protection, exposure, hygiene and encryption.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:34.92%;top:27%" data-n="5" aria-label="5. By rule"><span>5</span><span class="mc-tip"><b>By rule</b>Failing, passing and not checked resources per rule. Click a rule to list only its findings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:50.5%" data-n="6" aria-label="6. Status and filters"><span>6</span><span class="mc-tip"><b>Status and filters</b>Failing, Not checked, Waived, Passing or All, then rule, category, severity, kind, provider, account and search.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:56.14%" data-n="7" aria-label="7. Findings"><span>7</span><span class="mc-tip"><b>Findings</b>Each resource and rule with the value read and since when. Click one for the evidence, how to fix it and its history. Tick several to recheck or waive them together.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Checking.</b> When rules were last checked, the schedule (administrators change it here) and Recheck to check every rule again now.</li>
<li data-n="2"><b>Tabs.</b> Findings to work on, the Rules, and Coverage: which checks each provider supports.</li>
<li data-n="3"><b>Score and tiles.</b> The compliance score with its change over 7 days, failing Critical and High findings, Not checked and Waived.</li>
<li data-n="4"><b>By category.</b> The score of each category: backup, logging, protection, exposure, hygiene and encryption.</li>
<li data-n="5"><b>By rule.</b> Failing, passing and not checked resources per rule. Click a rule to list only its findings.</li>
<li data-n="6"><b>Status and filters.</b> Failing, Not checked, Waived, Passing or All, then rule, category, severity, kind, provider, account and search. Filters stay in the page address, so a filtered view can be shared.</li>
<li data-n="7"><b>Findings.</b> Each resource and rule with the value read and since when. Click one for the evidence, how to fix it and its history. Tick several to recheck or waive them together.</li>
</ol>

The **compliance score** is passing ÷ (passing + failing). Not checked and waived resources are left out, so the score is never raised by what could not be checked.

## Fix a finding and recheck it

<ol class="steps">
<li>Open <b>Security › Compliance</b>. The list shows failing findings, most severe first.</li>
<li>Click a finding. The panel shows the rule as it was checked, <b>why it fails</b> (the value read and what the rule needs), <b>how to fix</b> it and its history.</li>
<li>Fix the resource in your cloud console, as the steps say.</li>
<li>Click <span class="ui">Recheck</span>. The resource's cloud account is scanned again for that kind of resource, then the rule is checked. When the fix is seen, the finding closes as <b>Fixed</b> in its history.</li>
</ol>

<figure class="mc-shot" markdown>
![A finding: the rule, why it fails, how to fix it and its history, with Recheck, Waive and Open resource.](../assets/shots/w-comp-drawer.png){ width="760" loading="lazy" }
<figcaption>A finding: the rule, why it fails, how to fix it and its history.</figcaption>
</figure>

A finding's Recheck starts a real scan, so an organization can run a limited number an hour (6 by default). If a scan of that account is already running, the recheck waits for it. Rechecks that get no answer within 2 hours expire; the next check picks up the fix anyway.

## Waive a finding

Some findings are accepted on purpose, such as a disk rebuilt every night that needs no backup.

<ol class="steps">
<li>Open the finding, or tick several findings in the list.</li>
<li>Click <span class="ui">Waive…</span>, write the reason, and optionally pick an end date (at most a year ahead by default).</li>
<li>The finding moves to <b>Waived</b> and is left out of the score. When the end date passes, it fails again if nothing changed.</li>
</ol>

To undo a waiver, open the finding and click <span class="ui">Revoke waiver</span>. Waivers keep who made them, when and why.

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

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-sec-compliance-rules.png" width="980" alt="The Rules tab, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:24.74%" data-n="1" aria-label="1. Rules"><span>1</span><span class="mc-tip"><b>Rules</b>Each rule with what it needs and where it applies, its category, severity, the providers it covers and how many resources fail it. Switch it on or off, edit or duplicate it.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:87.65%;top:25.86%" data-n="2" aria-label="2. New rule"><span>2</span><span class="mc-tip"><b>New rule</b>Build your own rule from the checks catalog.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:73.46%" data-n="3" aria-label="3. Settings"><span>3</span><span class="mc-tip"><b>Settings</b>Whether built-in rules start on, the longest waiver and how many finding rechecks an hour.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Rules.</b> Each rule with what it needs and where it applies, its category, severity, the providers it covers and how many resources fail it. Switch it on or off, edit or duplicate it.</li>
<li data-n="2"><b>New rule.</b> Build your own rule from the checks catalog.</li>
<li data-n="3"><b>Settings.</b> Whether built-in rules start on, the longest waiver and how many finding rechecks an hour. An empty field uses the platform default shown in it.</li>
</ol>

### Build or change a rule

<ol class="steps">
<li>Click <span class="ui">New rule</span>, or the pencil of a rule.</li>
<li><b>What it checks</b>: the kind of resource, and the providers (all by default, including ones added later).</li>
<li><b>Which resources</b>: conditions that pick the resources, such as an environment, a business application, a cloud account, a tag or a name pattern. Leave it empty for every resource of that kind.</li>
<li><b>What they must meet</b>: one or more conditions, all of them or any of them.</li>
<li><b>Name, severity and fix</b>: the steps shown on every finding.</li>
<li><b>What it would find now</b> previews the rule against the current inventory as you type: how many resources it covers, fail, pass or cannot be checked.</li>
<li>Click <span class="ui">Save rule</span>. The rule is checked straight away.</li>
</ol>

<figure class="mc-shot" markdown>
![The rule builder with its live preview: 8 in scope, 3 failing, 4 passing.](../assets/shots/w-comp-builder-2.png){ width="760" loading="lazy" }
<figcaption>The rule builder's live preview.</figcaption>
</figure>

A built-in rule keeps only your changes for your organization, so it still gets platform updates for the rest. Click <span class="ui">Reset to built-in</span> to drop them. Duplicating a built-in rule makes an independent rule of your own.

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

!!! note "Who can do what"
    Everyone in the organization sees findings, rules and coverage. Operators and above recheck and waive findings. Administrators and owners change rules, settings and the check schedule.
