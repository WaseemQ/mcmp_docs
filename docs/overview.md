---
title: "Overview"
description: "Your starting point: a summary of your organization across every connected cloud. Each panel links to the page with the full detail."
hide:
  - navigation
---

<div class="mc-banner ch-overview" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../assets/shots/p-overview.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-view-dashboard-outline:</span> Chapter 2</span>

# Overview

<p class="mc-lead">Your starting point: a summary of your organization across every connected cloud. Each panel links to the page with the full detail.</p>
<span class="mc-path">Menu › Overview</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../assets/shots/p-overview.png" width="980" alt="The Overview page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:30.51%;top:7.92%" data-n="1" aria-label="1. Connect a cloud account"><span>1</span><span class="mc-tip"><b>Connect a cloud account</b>Add an AWS, Azure, Google Cloud or Oracle account. Discovery then fills the inventory, cost and change history.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:10.79%" data-n="2" aria-label="2. Accounts per cloud"><span>2</span><span class="mc-tip"><b>Accounts per cloud</b>How many accounts are connected for each cloud provider.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:19.61%" data-n="3" aria-label="3. Key figures"><span>3</span><span class="mc-tip"><b>Key figures</b>Estimated monthly cost, how many resources you have, and how many changed in the last day and week. Click a tile to open the page behind it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:14.95%" data-n="4" aria-label="4. Savings available"><span>4</span><span class="mc-tip"><b>Savings available</b>The estimated monthly savings found across your resources. Open it to see the recommendations.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:86.03%" data-n="5" aria-label="5. Cloud accounts"><span>5</span><span class="mc-tip"><b>Cloud accounts</b>Each connected account and its status. Manage them under Configurations, Cloud Accounts.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:32.50%" data-n="6" aria-label="6. Change risk"><span>6</span><span class="mc-tip"><b>Change risk</b>Changes from the last 7 days by risk level, and the riskiest ones. Click a level to open those changes in CMDB, Changes.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:53.67%" data-n="7" aria-label="7. Capacity risk"><span>7</span><span class="mc-tip"><b>Capacity risk</b>Servers heading for their CPU or memory limit, with the days left. Click a server to open its capacity forecast.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:70.05%" data-n="8" aria-label="8. Cost anomalies"><span>8</span><span class="mc-tip"><b>Cost anomalies</b>Resources and total spend that moved sharply in cost recently, biggest moves first.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:60.31%;top:86.03%" data-n="9" aria-label="9. Getting started"><span>9</span><span class="mc-tip"><b>Getting started</b>The setup steps for a new organization and how far along you are.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Connect a cloud account.</b> Add an AWS, Azure, Google Cloud or Oracle account. Discovery then fills the inventory, cost and change history.</li>
<li data-n="2"><b>Accounts per cloud.</b> How many accounts are connected for each cloud provider.</li>
<li data-n="3"><b>Key figures.</b> Estimated monthly cost, how many resources you have, and how many changed in the last day and week. Click a tile to open the page behind it.</li>
<li data-n="4"><b>Savings available.</b> The estimated monthly savings found across your resources. Open it to see the recommendations.</li>
<li data-n="5"><b>Cloud accounts.</b> Each connected account and its status. Manage them under Configurations, Cloud Accounts.</li>
<li data-n="6"><b>Change risk.</b> Changes from the last 7 days by risk level, and the riskiest ones. Click a level to open those changes in CMDB, Changes.</li>
<li data-n="7"><b>Capacity risk.</b> Servers heading for their CPU or memory limit, with the days left. Click a server to open its capacity forecast.</li>
<li data-n="8"><b>Cost anomalies.</b> Resources and total spend that moved sharply in cost recently, biggest moves first.</li>
<li data-n="9"><b>Getting started.</b> The setup steps for a new organization and how far along you are.</li>
</ol>


## Go from a figure to the detail behind it

<ol class="steps">
<li>Open <b>Overview</b> from the menu.</li>
<li>Click a key figure tile, for example <span class="ui">Resources</span>, to open the page behind it.</li>
<li>In <b>Change risk</b>, click a level such as <b>High</b> to open those changes in CMDB › Changes, already filtered.</li>
<li>In <b>Capacity risk</b>, click a server to open its capacity forecast.</li>
<li>In <b>SLA this month</b>, click an environment or application to open its SLA page.</li>
</ol>

## See what missed its SLA

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Scroll to <b>SLA this month</b>.</li>
<li>The top line counts, over those two lists, what meets its target, is at risk or breached this month, and the incidents.</li>
<li><b>Business applications</b> (left) lists every business application once, from its <b>Production</b> environment (the worst one if it has several production environments). Applications with no production environment are on the SLA page only. <b>Your environments</b> (right) lists every environment that has resources. Each row has a coloured dot for the status, the month's days (green up, red down) and the availability, worst first. Click one for its SLA page.</li>
<li>Click a list's title or <span class="ui">SLA →</span> for the full list, targets and error budgets.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![The SLA this month panel.](assets/shots/overview-sla.png){ width="560" loading="lazy" }
<figcaption>The SLA this month panel.</figcaption>
</figure>
</div>

!!! tip "New organization?"
    The <b>Getting started</b> panel at the bottom shows the setup steps and how far along you are. Start with <span class="ui">Connect account</span>.
