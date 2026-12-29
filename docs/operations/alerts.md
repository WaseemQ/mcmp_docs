---
title: "Alerts"
description: "Changes at the risk levels you chose, and resources left out of every business application, with what they cost."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-alerts.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-bell-alert-outline:</span> Chapter 6 · Operations</span>

# Alerts

<p class="mc-lead">Changes at the risk levels you chose, and resources left out of every business application, with what they cost.</p>
<span class="mc-path">Menu › Operations › Alerts</span>
</div>

## Two kinds of alert

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">1</span><b>Risky change</b><p>A change discovery found, scored at one of the levels set in Operations settings (Critical and High by default). It links to the change.</p></div>
<div class="mc-card"><span class="mc-num">2</span><b>Unlinked resource</b><p>A server, database, volume, load balancer or other resource still in no business application after a number of days (7 by default), with its monthly cost and the cost so far.</p></div>
</div>

An unlinked-resource alert clears by itself when the resource is added to an application or deleted.

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-alerts.png" width="980" alt="The Alerts page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:16.63%" data-n="1" aria-label="1. At a glance"><span>1</span><span class="mc-tip"><b>At a glance</b>Active alerts, risky changes, unlinked-resource alerts with their monthly cost, and every resource unlinked now whatever its age. Click a figure to open it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:27.87%" data-n="2" aria-label="2. Active, acknowledged, unlinked now"><span>2</span><span class="mc-tip"><b>Active, acknowledged, unlinked now</b>Acknowledged alerts keep who acknowledged them and their note. Unlinked now lists every resource in no business application today, including the ones not alerted yet.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:51.0%;top:28.28%" data-n="3" aria-label="3. Filters"><span>3</span><span class="mc-tip"><b>Filters</b>By type, level, business application, account and period.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:32.57%" data-n="4" aria-label="4. Alerts"><span>4</span><span class="mc-tip"><b>Alerts</b>Click a name for the resource&#x27;s details. Risky changes link to the change; unlinked resources show their monthly cost and cost so far. Tick alerts to acknowledge them.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>At a glance.</b> Active alerts, risky changes, unlinked-resource alerts with their monthly cost, and every resource unlinked now whatever its age. Click a figure to open it.</li>
<li data-n="2"><b>Active, acknowledged, unlinked now.</b> Acknowledged alerts keep who acknowledged them and their note. Unlinked now lists every resource in no business application today, including the ones not alerted yet.</li>
<li data-n="3"><b>Filters.</b> By type, level, business application, account and period.</li>
<li data-n="4"><b>Alerts.</b> Click a name for the resource&#x27;s details. Risky changes link to the change; unlinked resources show their monthly cost and cost so far. Tick alerts to acknowledge them.</li>
</ol>

## Work through today's alerts

<ol class="steps">
<li>Open <b>Operations › Alerts</b>. The <span class="ui">Active</span> tab lists the alerts no one has acknowledged, newest first.</li>
<li>Filter by <b>Type</b> or <b>Level</b> to start with critical risky changes.</li>
<li>For a risky change, click <span class="ui">View change</span> to read why it scored high, then check it with its owner.</li>
<li>For an unlinked resource, click <span class="ui">Link to app</span> to add it to a business application, or open it and delete it if no one needs it.</li>
<li>Tick the alerts you handled, click <span class="ui">Acknowledge</span> (the button counts the alerts ticked) and add a note. They move to <span class="ui">Acknowledged</span> with your name and note.</li>
</ol>

## Find everything that is in no application

<ol class="steps">
<li>Open the <span class="ui">Unlinked now</span> tab.</li>
<li>It lists every resource in no business application today, whatever its age, with its monthly cost. Search, or filter by kind and account.</li>
<li>Click a resource for its details, or <span class="ui">Link to app</span> to add it to an application.</li>
</ol>

## Get alerts by email

<ol class="steps">
<li>Click <span class="ui">Email me alerts</span>. The notification form opens with <b>Alerts</b> selected.</li>
<li>Choose <b>Instant</b> (as alerts are raised), <b>Daily digest</b> or <b>Weekly digest</b>, and which alert types to send.</li>
<li>Add recipients and save. See <a href="../../settings/notifications/">Notifications</a> for the rest of the form.</li>
</ol>

!!! note "Who can do what"
    Auditors and above see alerts. Operators and above acknowledge them. Administrators and owners choose what raises an alert, in [Operations settings](settings.md#choose-what-raises-an-alert).
