---
title: "SLA"
description: "How available your resources in each environment and each business application were this month, against their targets: the cloud resources, and the checks we run against them."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-sla.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-shield-check-outline:</span> Chapter 6 · Operations</span>

# SLA

<p class="mc-lead">How available your resources in each environment and each business application were this month, against their targets: the cloud resources, and the checks we run against them.</p>
<span class="mc-path">Menu › Operations › SLA</span>
</div>

## Two kinds of availability

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">I</span><b>INFRA</b><p>Were the cloud resources up? Read from the availability each cloud provider reports for servers, databases and other resources.</p></div>
<div class="mc-card"><span class="mc-num">A</span><b>APP</b><p>Did the endpoints answer? Read from HTTP(S) and TCP checks that the platform runs against your public addresses. Most are added for you.</p></div>
</div>

Both are measured for the **calendar month**, in your organization's time zone, and compared with a target such as 99.9%. The target leaves an **error budget**: the minutes that may be down in the month while still meeting it. They are measured for two kinds of **scope**:

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">O</span><b>Your environments</b><p>Every resource of the organization in one environment, for example <b>All Production resources</b>. Nothing to set up: they appear after the first discovery.</p></div>
<div class="mc-card"><span class="mc-num">B</span><b>Business applications</b><p>Each environment of a business application you define in the CMDB, for example <b>Customer Portal · Production</b>, split into tiers.</p></div>
</div>

!!! info "Not measured"
    A resource counts only when its provider publishes an availability signal for it. Others, such as some load balancers, WAFs and managed PostgreSQL, read <b>Not measured</b> and are left out rather than guessed. A scope with no APP checks reads <b>No checks</b>.

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-sla.png" width="980" alt="The SLA page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:18.27%" data-n="1" aria-label="1. Tabs"><span>1</span><span class="mc-tip"><b>Tabs</b>The SLA of each environment and business application, the APP checks we run, and the maintenance windows that do not count against the SLA.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:23.14%" data-n="2" aria-label="2. Filters"><span>2</span><span class="mc-tip"><b>Filters</b>Show your environments, business applications or both; pick an application, an environment and a month, and show INFRA, APP or both.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:27.34%" data-n="3" aria-label="3. Status"><span>3</span><span class="mc-tip"><b>Status</b>How many of the scopes shown meet their target, are at risk or breached, and the month&#x27;s incidents.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:37.49%" data-n="4" aria-label="4. Scopes"><span>4</span><span class="mc-tip"><b>Scopes</b>First every resource of the organization by environment, then each business application environment, worst first: availability against the target, error budget left, incidents and a strip of the month&#x27;s days. Click one for its detail.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Tabs.</b> The SLA of each environment and business application, the APP checks we run, and the maintenance windows that do not count against the SLA.</li>
<li data-n="2"><b>Filters.</b> Show your environments, business applications or both; pick an application, an environment and a month, and show INFRA, APP or both.</li>
<li data-n="3"><b>Status.</b> How many of the scopes shown meet their target, are at risk or breached, and the month&#x27;s incidents.</li>
<li data-n="4"><b>Scopes.</b> First every resource of the organization by environment, then each business application environment, worst first: availability against the target, error budget left, incidents and a strip of the month&#x27;s days. Click one for its detail.</li>
</ol>

## Check what missed its target this month

<ol class="steps">
<li>Open <b>Operations › SLA</b>. The month shown is the current one; pick another under the month filter.</li>
<li>Read the tiles: <b>Breached</b> names the worst scope, <b>At risk</b> counts those that used most of their error budget (75% by default).</li>
<li>In the list, <b>Organization, by environment</b> comes first, then <b>Business applications</b>; the worst rows of each come first. Use <b>Show</b> to see only one group.</li>
<li>The strip shows each day of the month: green up, red down, blue maintenance, grey stopped, light grey no data. Hover a cell for its minutes.</li>
<li>Click a row to open its own page.</li>
</ol>

## Your environments

Every organization gets one SLA per environment (Production, Development, DR and so on), covering **every resource** in it, whether or not it belongs to a business application. A new organization needs no setup: the environments are measured once the first discovery has found resources. An environment with no resources is left out of the list.

### Which environment a resource is in

The platform decides it in this order, the same way as on the Metrics page:

<ol class="steps">
<li>The environments of the business applications it belongs to.</li>
<li>Otherwise its compartment, project or resource group name, read for words such as <b>prod</b>, <b>dr</b>, <b>uat</b>, <b>staging</b>, <b>test</b> or <b>dev</b>.</li>
<li>Otherwise its own name, read the same way.</li>
<li>Otherwise <b>Unassigned</b>.</li>
</ol>

### How an environment adds up

By default every resource's minutes add up: with 10 resources, one down for 30 minutes counts 30 down minutes out of 10 × the minutes of the month, and the outage names it. You can count an environment by tiers instead, as a business application, in [Operations settings](settings.md#set-sla-targets-and-rules). Its APP checks are its own and those of the business applications in the same environment.

<figure class="mc-shot" markdown>
![All Production resources: availability, timeline, resources by kind, incidents and checks.](../assets/shots/p-ops-sla-org.png){ width="760" loading="lazy" }
<figcaption>All Production resources: availability, timeline, resources by kind (worst first), incidents and checks.</figcaption>
</figure>

## A business application's page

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

### How INFRA is worked out for an application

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

## APP checks added for you

The platform looks for your public endpoints in the CMDB every 15 minutes: the listeners of your load balancers (Oracle Cloud and Google Cloud) and, for business applications, their DNS names. Each new one is **tested once** and added as a check **only if it answers**. HTTP(S) endpoints count as up for any answer below 500, so a login page or a 404 still means the service is there; TCP endpoints must accept a connection.

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the <span class="ui">APP checks</span> tab. Checks the platform added carry an <b>Auto</b> badge.</li>
<li>Pick a scope under <b>Scope</b> to see its <b>Candidates from the CMDB</b>: endpoints found but not added.</li>
<li><b>Did not answer</b>: tested and no answer, with the error; it is tried again after 24 hours. <b>Over the limit</b>: more endpoints than allowed for one scope (20). <b>Not tested yet</b>: waiting for the next run.</li>
<li>Click <span class="ui">Add</span> to add one yourself anyway, or <span class="ui">Restore</span> on a dismissed one to have it tested again.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![Candidates of a scope: one did not answer, one dismissed, one not tested yet.](../assets/shots/sla-candidates.png){ width="560" loading="lazy" }
<figcaption>Candidates of a scope: one did not answer, one dismissed, one not tested yet.</figcaption>
</figure>
</div>

| You… | Then |
| --- | --- |
| Edit an automatic check | It becomes yours: the platform no longer pauses or changes it. |
| Delete an automatic check | Its endpoint is marked dismissed and not added again, until you restore it. |
| Remove the load balancer listener or DNS name | Its check is paused (<b>paused: source removed</b>) and resumes if it comes back. |
| Add a check by hand | The platform leaves it alone and does not add the same endpoint again. |

Automatic checks can be switched off, and their interval, timeout, limit per scope and retry time changed, in [Operations settings](settings.md#set-sla-targets-and-rules).

!!! warning "Let the checks through"
    Checks come from the platform's public address, a few requests a minute per endpoint. If your firewall or WAF only lets known addresses in, ask your platform contact for that address and allow it, or the endpoint reads as not answering.

## Add an APP check yourself

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the <span class="ui">APP checks</span> tab, or <span class="ui">Manage checks</span> on a scope's page.</li>
<li>Click <span class="ui">Add check</span> and pick the scope: one of your environments or a business application environment.</li>
<li>Choose <b>HTTPS</b> (a URL, the status codes that mean up or <b>any answer below 500</b>, optional text the page must contain, certificate check) or <b>TCP</b> (a host and port that must accept a connection).</li>
<li>Set how often it runs, from every 30 seconds to every 5 minutes, and save.</li>
</ol>
<p>Pause a check during planned work, or edit and delete it from its row.</p>
</div>
<figure class="mc-shot" markdown>
![APP checks with their last result; Auto marks the ones the platform added.](../assets/shots/sla-checks.png){ width="560" loading="lazy" }
<figcaption>APP checks with their last result; Auto marks the ones the platform added.</figcaption>
</figure>
</div>

!!! note "Only public addresses"
    Checks run from the platform, so they reach only public addresses. A private or internal address reads as no data, never as down. APP counts as down after a number of failed attempts in a row (2 by default), so a single blip does not count.

## Plan a maintenance window

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the <span class="ui">Maintenance windows</span> tab and click <span class="ui">Add window</span>.</li>
<li>Pick the whole organization, one of its environments or one business application environment.</li>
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
    Everyone in the organization can see the SLA. Operators and above add and edit maintenance windows. Administrators and owners add APP checks, restore dismissed endpoints and change the SLA settings.

!!! tip "A new organization, environment or application"
    Numbers appear after the first measurement run, a few minutes after discovery has found resources or the application is defined. A change to the settings or the maintenance windows works the current month out again.
