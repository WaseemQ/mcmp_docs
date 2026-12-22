---
title: "SLA"
description: "How available each business application was this month, against its target: the cloud resources under it, and the checks we run against it."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-sla.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-shield-check-outline:</span> Chapter 6 · Operations</span>

# SLA

<p class="mc-lead">How available each business application was this month, against its target: the cloud resources under it, and the checks we run against it.</p>
<span class="mc-path">Menu › Operations › SLA</span>
</div>

## Two kinds of availability

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">I</span><b>INFRA</b><p>Were the cloud resources under the application up? Read from the availability each cloud provider reports for servers, databases and other resources.</p></div>
<div class="mc-card"><span class="mc-num">A</span><b>APP</b><p>Did the application answer? Read from HTTP(S) and TCP checks that the platform runs against your application's public addresses.</p></div>
</div>

Each is measured per **application environment** (for example Customer Portal · Production) for the **calendar month**, in your organization's time zone, and compared with a target such as 99.9%. The target leaves an **error budget**: the minutes the application may be down in the month and still meet it.

!!! info "Not measured"
    A resource counts only when its provider publishes an availability signal for it. Others, such as some load balancers, WAFs and managed PostgreSQL, read <b>Not measured</b> and are left out rather than guessed. An application with no APP checks reads <b>No checks</b>.

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-sla.png" width="980" alt="The SLA page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:22.67%" data-n="1" aria-label="1. Tabs"><span>1</span><span class="mc-tip"><b>Tabs</b>Applications, the APP checks run against them, and the maintenance windows that do not count against the SLA.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:28.65%" data-n="2" aria-label="2. Filters"><span>2</span><span class="mc-tip"><b>Filters</b>Pick a business application, an environment and a month, and show INFRA, APP or both.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:33.8%" data-n="3" aria-label="3. Status"><span>3</span><span class="mc-tip"><b>Status</b>How many application environments meet their target, are at risk or breached, and the month&#x27;s incidents.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:46.26%" data-n="4" aria-label="4. Applications"><span>4</span><span class="mc-tip"><b>Applications</b>Each application environment, worst first: availability against the target, error budget left, incidents and a strip of the month&#x27;s days. Click one for its detail.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Tabs.</b> Applications, the APP checks run against them, and the maintenance windows that do not count against the SLA.</li>
<li data-n="2"><b>Filters.</b> Pick a business application, an environment and a month, and show INFRA, APP or both.</li>
<li data-n="3"><b>Status.</b> How many application environments meet their target, are at risk or breached, and the month&#x27;s incidents.</li>
<li data-n="4"><b>Applications.</b> Each application environment, worst first: availability against the target, error budget left, incidents and a strip of the month&#x27;s days. Click one for its detail.</li>
</ol>

## Check which applications missed their target this month

<ol class="steps">
<li>Open <b>Operations › SLA</b>. The month shown is the current one; pick another under the month filter.</li>
<li>Read the tiles: <b>Breached</b> names the worst application, <b>At risk</b> counts those that used most of their error budget (75% by default).</li>
<li>In the list, the worst rows come first. Each shows INFRA and APP against the target, and how much error budget is left.</li>
<li>The strip shows each day of the month: green up, red down, blue maintenance, grey stopped, light grey no data. Hover a cell for its minutes.</li>
<li>Click a row to open the application's own page.</li>
</ol>

## The application page

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-sla-app.png" width="980" alt="The SLA page of one application environment, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:15.8%" data-n="1" aria-label="1. Availability"><span>1</span><span class="mc-tip"><b>Availability</b>INFRA and APP availability against their targets, the error budget used and the incidents. Minutes this month shows how every minute was counted.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:34.11%" data-n="2" aria-label="2. Timeline"><span>2</span><span class="mc-tip"><b>Timeline</b>Each day of the month for INFRA, APP and each tier. Click a day to see its 5-minute slots.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:52.77%" data-n="3" aria-label="3. Breakdown by tier"><span>3</span><span class="mc-tip"><b>Breakdown by tier</b>Entry, application, data and messaging tiers, each with the rule that keeps it up and every member, measured or not. Click a member for its details.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:51.02%;top:52.77%" data-n="4" aria-label="4. Incidents"><span>4</span><span class="mc-tip"><b>Incidents</b>Each time the application was down this month: when, INFRA or APP, what was down and for how long.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:51.02%;top:72.13%" data-n="5" aria-label="5. APP checks"><span>5</span><span class="mc-tip"><b>APP checks</b>The checks of this environment, their availability this month, response time and last result. Manage checks opens them.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Availability.</b> INFRA and APP availability against their targets, the error budget used and the incidents. Minutes this month shows how every minute was counted.</li>
<li data-n="2"><b>Timeline.</b> Each day of the month for INFRA, APP and each tier. Click a day to see its 5-minute slots.</li>
<li data-n="3"><b>Breakdown by tier.</b> Entry, application, data and messaging tiers, each with the rule that keeps it up and every member, measured or not. Click a member for its details.</li>
<li data-n="4"><b>Incidents.</b> Each time the application was down this month: when, INFRA or APP, what was down and for how long.</li>
<li data-n="5"><b>APP checks.</b> The checks of this environment, their availability this month, response time and last result. Manage checks opens them.</li>
</ol>

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>From the list, click an application environment. Switch environment or month at the top right.</li>
<li>Under <b>Timeline</b>, click a red day to open its 5-minute slots. Each slot says how many minutes were up and down, and for a tier how many members were up.</li>
<li>Under <b>Incidents</b>, read which tier, resources or checks were down, and the cause a check reported.</li>
<li>Click a resource under <b>Breakdown by tier</b> to open its details on the SLA tab.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![One day in 5-minute slots: the data tier was down for 3 minutes.](../assets/shots/sla-day-detail.png){ width="560" loading="lazy" }
<figcaption>One day in 5-minute slots: the data tier was down for 3 minutes.</figcaption>
</figure>
</div>

### How INFRA is worked out

An application is split into **tiers**: entry (load balancers, WAF), application (servers, containers), data (databases) and messaging. Each tier has a rule, for example <b>at least 1 member up</b> for the application tier or <b>every member up</b> for the entry tier. INFRA is up while every measured tier is up. The rules are set in [Operations settings](settings.md#set-sla-targets-and-rules).

### How the minutes count

| Minutes | Counted? |
| --- | --- |
| Up | Yes, as up. |
| Down | Yes, as down: they use the error budget. |
| Maintenance | Left out by default, or counted as down. |
| Stopped | Left out: a resource stopped on purpose is not an outage. |
| No data | Left out by default, or counted as up or down. |

Availability = up minutes ÷ counted minutes. Numbers are worked out again every 5 minutes.

## Add an APP check

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the <span class="ui">APP checks</span> tab, or <span class="ui">Manage checks</span> on an application's page.</li>
<li>Click <span class="ui">Add check</span> and pick the application environment.</li>
<li>Choose <b>HTTPS</b> (a URL, the status codes that mean up, optional text the page must contain, certificate check) or <b>TCP</b> (a host and port that must accept a connection).</li>
<li>Set how often it runs, from every 30 seconds to every 5 minutes, and save.</li>
</ol>
<p>When you filter on one application environment, <b>Suggested from the CMDB</b> lists the host names of its DNS records that have no check yet; one click fills in a check for it. Pause a check during planned work, or edit and delete it from its row.</p>
</div>
<figure class="mc-shot" markdown>
![APP checks with their last result.](../assets/shots/sla-checks.png){ width="560" loading="lazy" }
<figcaption>APP checks with their last result.</figcaption>
</figure>
</div>

!!! note "Only public addresses"
    Checks run from the platform, so they reach only public addresses. A private or internal address reads as no data, never as down. APP counts as down after a number of failed attempts in a row (2 by default), so a single blip does not count.

## Plan a maintenance window

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the <span class="ui">Maintenance windows</span> tab and click <span class="ui">Add window</span>.</li>
<li>Pick the whole organization or one application environment.</li>
<li>Choose <b>Once</b> (start and end) or <b>Weekly</b> (days, start time, duration and time zone), add a note and save.</li>
</ol>
<p>Down or no-data minutes inside a window count as maintenance, which is left out by default. Switch a window off to keep it without using it. Windows reported by the cloud provider are listed too and cannot be edited.</p>
</div>
<figure class="mc-shot" markdown>
![Maintenance windows: once, weekly and from the provider.](../assets/shots/sla-windows.png){ width="560" loading="lazy" }
<figcaption>Maintenance windows: once, weekly and from the provider.</figcaption>
</figure>
</div>

!!! note "Who can do what"
    Everyone in the organization can see the SLA. Operators and above add and edit maintenance windows. Administrators and owners add APP checks and change the SLA settings.

!!! tip "A new month or application"
    Numbers appear after the first measurement run, a few minutes after the application is defined. A change to the settings or the maintenance windows works the current month out again.
