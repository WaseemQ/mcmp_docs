---
title: "CMDB settings"
description: "Decide what the change history records and how changes are scored. Administrators can change these settings; everyone else can read them."
---

<div class="mc-banner ch-cmdb" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cmdb-settings.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-cog-outline:</span> Chapter 4 · CMDB</span>

# CMDB settings

<p class="mc-lead">Decide what the change history records and how changes are scored. Administrators can change these settings; everyone else can read them.</p>
<span class="mc-path">Menu › CMDB › Settings</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cmdb-settings.png" width="980" alt="The CMDB settings page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:14.20%;top:6.68%" data-n="1" aria-label="1. Change threshold"><span>1</span><span class="mc-tip"><b>Change threshold</b>Small movements in counts, sizes and cost are left out of the history below this percentage. Structural changes are always kept.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:14.20%;top:25.34%" data-n="2" aria-label="2. Spot instances"><span>2</span><span class="mc-tip"><b>Spot instances</b>Track spot instance churn and report it, track it but leave it out of reports, or ignore it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:14.20%;top:47.36%" data-n="3" aria-label="3. Change risk scoring"><span>3</span><span class="mc-tip"><b>Change risk scoring</b>Adjust how changes are scored, for the whole organization, one environment or one application. Saving rescores existing changes.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Change threshold.</b> Small movements in counts, sizes and cost are left out of the history below this percentage. Structural changes are always kept.</li>
<li data-n="2"><b>Spot instances.</b> Track spot instance churn and report it, track it but leave it out of reports, or ignore it.</li>
<li data-n="3"><b>Change risk scoring.</b> Adjust how changes are scored, for the whole organization, one environment or one application. Saving rescores existing changes.</li>
</ol>


### Further down the page

<ul class="mc-more">
<li><b>Fields never recorded.</b> Fields the history never stores. Search to check whether a field is blocked.</li>
<li><b>Network ranges.</b> Name on-premises, VPN and partner networks so maps show the name instead of an address.</li>
<li><b>External peers.</b> Name the far end of VPN and peering links that discovery cannot identify.</li>
<li><b>Danger zone.</b> Delete the whole change history. Your resources are kept.</li>
</ul>

## Make changes to one environment score higher

<ol class="steps">
<li>Open <b>CMDB › Settings</b> and go to <b>Change risk scoring</b>.</li>
<li>Pick the business application and environment the change applies to, or leave both on All for the whole organization.</li>
<li>Change the values you want. An empty value inherits from the level above, which is shown beside it.</li>
<li>Save. Existing changes in that scope are rescored, and progress shows on the page.</li>
</ol>

## Name your office and partner networks

<ol class="steps">
<li>Go to <b>Network ranges</b> further down the page.</li>
<li>Add a range, such as <code>10.20.0.0/16</code>, and name it, for example <i>Head office</i> or <i>Partner VPN</i>.</li>
<li>Save. The network map and change history then show the name instead of the address.</li>
</ol>

## Name an unknown VPN or peering partner

<ol class="steps">
<li>Go to <b>External peers</b>.</li>
<li>Pick the peer that discovery could not identify and give it a name.</li>
<li>Save. The name shows on the network map from then on.</li>
</ol>

!!! warning "Danger zone"
    Deleting the change history cannot be undone. Your resources are kept.
