---
title: "Operations settings"
description: "When a capacity forecast counts as a risk, what raises an alert, and the SLA targets and rules."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-settings.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-tune-vertical:</span> Chapter 6 · Operations</span>

# Operations settings

<p class="mc-lead">When a capacity forecast counts as a risk, what raises an alert, and the SLA targets and rules.</p>
<span class="mc-path">Menu › Operations › Settings</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-settings.png" width="980" alt="The Operations settings page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:22.29%;top:6.22%" data-n="1" aria-label="1. CPU limits"><span>1</span><span class="mc-tip"><b>CPU limits</b>The CPU percentages at which a server counts as over-utilized and as saturated.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:22.29%;top:9.6%" data-n="2" aria-label="2. Memory limits"><span>2</span><span class="mc-tip"><b>Memory limits</b>The same for memory.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:22.29%;top:12.98%" data-n="3" aria-label="3. Forecast"><span>3</span><span class="mc-tip"><b>Forecast</b>How far ahead to plan, how steep a trend counts as rising, and how much history a forecast needs.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.17%;top:19.7%" data-n="4" aria-label="4. Save"><span>4</span><span class="mc-tip"><b>Save</b>Save and recompute your forecasts. Owners and administrators only.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:33.04%;top:19.7%" data-n="5" aria-label="5. Reset"><span>5</span><span class="mc-tip"><b>Reset</b>Put the defaults back in the form.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>CPU limits.</b> The CPU percentages at which a server counts as over-utilized and as saturated.</li>
<li data-n="2"><b>Memory limits.</b> The same for memory.</li>
<li data-n="3"><b>Forecast.</b> How far ahead to plan, how steep a trend counts as rising, and how much history a forecast needs.</li>
<li data-n="4"><b>Save.</b> Save and recompute your forecasts. Owners and administrators only.</li>
<li data-n="5"><b>Reset.</b> Put the defaults back in the form.</li>
</ol>


## Change when a server counts as running out of room

<ol class="steps">
<li>Open <b>Operations › Settings</b>.</li>
<li>Under <b>CPU limits</b> and <b>Memory limits</b>, set the percentages at which a server counts as over-utilized and as saturated.</li>
<li>Under <b>Forecast</b>, set how far ahead to plan, how steep a trend counts as rising, and how much history a forecast needs.</li>
<li>Click <span class="ui">Save</span>. Every forecast is worked out again. <span class="ui">Reset</span> puts the defaults back in the form.</li>
</ol>

!!! note "Who can change these"
    Owners and administrators can save these settings. Saving the capacity settings recomputes every forecast in the organization.

## Choose what raises an alert

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>In the <b>Alerts</b> card, switch <b>Risky changes</b> on or off and tick the change levels that raise an alert (Critical and High by default).</li>
<li>Switch <b>Compliance</b> on to be alerted when resources start to fail in a control. See <a href="#get-alerts-for-compliance">Get alerts for compliance</a>.</li>
<li>Switch <b>Resources not linked to an application</b> on or off. Set <b>Alert after</b> (days a resource may stay unlinked, 7 by default), the <b>Minimum monthly cost</b> worth an alert, and the <b>Resource kinds</b> that count.</li>
<li>Click <span class="ui">Save alert settings</span>.</li>
</ol>
<p>Risky-change alerts already raised stay when a level is removed. The alerts themselves are on the <a href="../alerts/">Alerts</a> page.</p>
</div>
<figure class="mc-shot" markdown>
![The Alerts card: risky change levels, compliance and unlinked resources.](../assets/shots/ops-settings-alerts.png){ width="560" loading="lazy" }
<figcaption>The Alerts card: risky change levels, compliance and unlinked resources.</figcaption>
</figure>
</div>

## Get alerts for compliance

Compliance alerts are off until you switch them on. They follow the compliance template your organization uses.

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>In the <b>Alerts</b> card, under <b>Compliance</b>, tick <b>On</b>.</li>
<li>Under <b>What to watch</b>, keep <b>Every control, and any added later</b>, or choose <b>Chosen groups and controls</b> and tick the ones you want. A whole group also covers controls added to it later.</li>
<li>Set the <b>Lowest severity</b> (High and critical by default). Rules below it raise nothing.</li>
<li>Under <b>Raise when</b>, choose what counts: a resource that passed starts to fail, a new resource fails its first check, or the total score drops within a day by the points you set.</li>
<li>Click <span class="ui">Save alert settings</span>.</li>
</ol>
<p>To get them by email too, tick <b>Compliance</b> in an <a href="../../settings/notifications/#get-alerts-by-email">alerts notification</a>.</p>
</div>
<figure class="mc-shot" markdown>
![The Compliance part of the Alerts card, with two whole groups and one control chosen.](../assets/shots/ops-settings-compliance.png){ width="560" loading="lazy" }
<figcaption>Two whole groups and one control are watched.</figcaption>
</figure>
</div>

!!! info "Only new failures raise an alert"
    What already fails when you switch this on, or change these settings, raises nothing. You find it under [Security › Compliance](../security/compliance.md). These raise nothing either: choosing another template, editing a rule or template, and a waiver that ends.

!!! note "If you choose another compliance template"
    Active compliance alerts of the old template clear. Groups and controls that are not in the new template are kept but raise nothing, and the card lists them so you can remove them.

## Set SLA targets and rules

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>In the <b>SLA</b> card, pick a <b>Business application</b> and an <b>Environment</b>. The line under them says what your choice applies to.</li>
<li>Under <b>Targets</b>, set the INFRA and APP targets and the share of the error budget that marks an application <b>At risk</b>.</li>
<li>Under <b>What counts</b>, choose how maintenance and no-data minutes count, and which kinds of resource count in INFRA.</li>
<li>Under <b>Organization environments</b> (organization and environments only), choose whether an environment adds up the minutes of every resource (the default) or counts by tier like a business application.</li>
<li>Under <b>Tiers</b>, choose each tier's rule (every member up, at least N up, or a percentage), and whether a Kubernetes node pool counts each node or as one member.</li>
<li>Under <b>APP checks</b>, set after how many failed attempts in a row a check counts as down, and whether APP is up while every check passes or while any one does.</li>
<li>Under <b>Checks added automatically</b>, switch them on or off, and set how often they run, their timeout, the most added for one scope (20) and after how many hours an endpoint that did not answer is tested again (24).</li>
<li>Click <span class="ui">Save SLA settings</span>. The current month is worked out again.</li>
</ol>
<p>Each value shows what it inherits and from where. Leave a value empty to inherit it; <span class="ui">Inherit everything</span> and then <span class="ui">Save SLA settings</span> removes the selection's own values. The month's time zone is set for the whole organization only.</p>
</div>
<figure class="mc-shot" markdown>
![The SLA card for one application in all its environments. Empty values are inherited.](../assets/shots/ops-settings-sla.png){ width="560" loading="lazy" }
<figcaption>The SLA card for one application in all its environments. Empty values are inherited.</figcaption>
</figure>
</div>

| Business application | Environment | The settings apply to |
| --- | --- | --- |
| All applications | All environments | The whole organization |
| All applications | One environment | All the organization's resources in that environment |
| One application | All environments | That application in every environment |
| One application | One environment | That application in that environment |

!!! info "Which value an SLA uses"
    An application uses the value set for the environment. If there is none, it uses the application's value for all environments, then the organization's value, then the platform default. The SLA of all resources in an environment uses that environment's value, then the organization's, then the platform default. Tier rules are inherited tier by tier.

!!! warning "Earlier months"
    A new target, or a change to how maintenance and no-data minutes count, also applies to earlier months. Their recorded minutes stay the same, but a month can change from *Meets* to *Breached*, or back.

!!! note "Who can change these"
    Owners and administrators save the alert and SLA settings; everyone else sees them read-only.
