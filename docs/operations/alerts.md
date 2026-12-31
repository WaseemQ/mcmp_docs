---
title: "Alerts"
description: "Risky changes, compliance controls that started to fail, and resources left out of every business application."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-alerts.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-bell-alert-outline:</span> Chapter 6 · Operations</span>

# Alerts

<p class="mc-lead">Risky changes, compliance controls that started to fail, and resources left out of every business application.</p>
<span class="mc-path">Menu › Operations › Alerts</span>
</div>

## Three kinds of alert

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">1</span><b>Risky change</b><p>A change discovery found, scored at one of the levels set in Operations settings (Critical and High by default). It links to the change.</p></div>
<div class="mc-card"><span class="mc-num">2</span><b>Compliance</b><p>A control of your compliance template in which resources newly fail, with each resource and the reason. Off until an administrator <a href="../settings/#get-alerts-for-compliance">switches it on</a>.</p></div>
<div class="mc-card"><span class="mc-num">3</span><b>Unlinked resource</b><p>A server, database, volume, load balancer or other resource still in no business application after a number of days (7 by default), with its monthly cost and the cost so far.</p></div>
</div>

A compliance alert clears by itself when none of its resources fails any more. An unlinked-resource alert clears by itself when the resource is added to an application or deleted.

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-alerts.png" width="980" alt="The Alerts page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:14.57%" data-n="1" aria-label="1. At a glance"><span>1</span><span class="mc-tip"><b>At a glance</b>Active alerts, risky changes, controls with new failures, unlinked-resource alerts with their monthly cost, and every resource unlinked now whatever its age. Click a figure to open it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:24.46%" data-n="2" aria-label="2. Active, acknowledged, unlinked now"><span>2</span><span class="mc-tip"><b>Active, acknowledged, unlinked now</b>Acknowledged alerts keep who acknowledged them and their note. Unlinked now lists every resource in no business application today, including the ones not alerted yet.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:28.63%" data-n="3" aria-label="3. Filters"><span>3</span><span class="mc-tip"><b>Filters</b>By type, level, compliance group and control, business application, account and period.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:32.03%" data-n="4" aria-label="4. Alerts"><span>4</span><span class="mc-tip"><b>Alerts</b>Click a name for the resource&#x27;s details. Risky changes link to the change; compliance alerts open to list their resources and link to the findings; unlinked resources show their monthly cost and cost so far. Tick alerts to acknowledge them.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>At a glance.</b> Active alerts, risky changes, controls with new failures, unlinked-resource alerts with their monthly cost, and every resource unlinked now whatever its age. Click a figure to open it.</li>
<li data-n="2"><b>Active, acknowledged, unlinked now.</b> Acknowledged alerts keep who acknowledged them and their note. Unlinked now lists every resource in no business application today, including the ones not alerted yet.</li>
<li data-n="3"><b>Filters.</b> By type, level, compliance group and control, business application, account and period.</li>
<li data-n="4"><b>Alerts.</b> Click a name for the resource&#x27;s details. Risky changes link to the change; compliance alerts open to list their resources and link to the findings; unlinked resources show their monthly cost and cost so far. Tick alerts to acknowledge them.</li>
</ol>

## Work through today's alerts

<ol class="steps">
<li>Open <b>Operations › Alerts</b>. The <span class="ui">Active</span> tab lists the alerts no one has acknowledged, newest first.</li>
<li>Filter by <b>Type</b> or <b>Level</b> to start with critical risky changes.</li>
<li>For a risky change, click <span class="ui">View change</span> to read why it scored high, then check it with its owner.</li>
<li>For a compliance alert, click its name to see the resources, then <span class="ui">View findings</span> for how to fix them.</li>
<li>For an unlinked resource, click <span class="ui">Link to app</span> to add it to a business application, or open it and delete it if no one needs it.</li>
<li>Tick the alerts you handled, click <span class="ui">Acknowledge</span> (the button counts the alerts ticked) and add a note. They move to <span class="ui">Acknowledged</span> with your name and note.</li>
</ol>

## Read a compliance alert

There is one alert for each control, however many resources fail in it. Click the control's name to list them.

<figure class="mc-shot" markdown>
![Two compliance alerts. The second is open and lists three disks: a new resource, one that started to fail and one already fixed.](../assets/shots/ops-alerts-compliance.png){ width="760" loading="lazy" }
<figcaption>An open compliance alert, with its resources.</figcaption>
</figure>

- **New failures** counts the resources added to this alert, and how many of them are left. **Failing now** counts every resource that fails in the control, including those that already failed before alerts were switched on.
- **Started to fail** means the resource passed before. **New resource** means it failed its first check.
- **Fixed**, **Waived** and **Gone or out of scope** mark resources that no longer count. When none is left, the alert clears.
- If another resource starts to fail in the same control, it joins the active alert. If you already acknowledged the alert, a new one is raised.
- **Compliance score dropped** is a separate alert, raised only if an administrator asked for it. <span class="ui">View history</span> shows what moved the score. It clears when the score recovers.

An alert is raised within about 15 minutes of the check that found the failure.

## Find everything that is in no application

<ol class="steps">
<li>Open the <span class="ui">Unlinked now</span> tab.</li>
<li>It lists every resource in no business application today, whatever its age, with its monthly cost. Search, or filter by kind and account.</li>
<li>Click a resource for its details, or <span class="ui">Link to app</span> to add it to an application.</li>
</ol>

## Get alerts by email

<ol class="steps">
<li>Click <span class="ui">Email me alerts</span>. The notification form opens with <b>Alerts</b> selected.</li>
<li>Choose <b>Instant</b> (as alerts are raised), <b>Daily digest</b> or <b>Weekly digest</b>, and which alert types to send. Tick <b>Compliance</b> if you want it: it is not ticked at first.</li>
<li>Add recipients and save. See <a href="../../settings/notifications/">Notifications</a> for the rest of the form.</li>
</ol>

!!! note "Who can do what"
    Auditors and above see alerts. Operators and above acknowledge them. Administrators and owners choose what raises an alert, in [Operations settings](settings.md#choose-what-raises-an-alert).
