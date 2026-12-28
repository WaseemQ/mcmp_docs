---
title: "Cost recommendations"
description: "Ways to save: idle or oversized servers, unattached volumes, old backups and more, with the estimated saving for each."
---

<div class="mc-banner ch-cost" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cost-recommendations.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-piggy-bank-outline:</span> Chapter 5 · Cost</span>

# Cost recommendations

<p class="mc-lead">Ways to save: idle or oversized servers, unattached volumes, old backups and more, with the estimated saving for each.</p>
<span class="mc-path">Menu › Cost › Recommendations</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cost-recommendations.png" width="980" alt="The Cost recommendations page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:21.45%" data-n="1" aria-label="1. Savings"><span>1</span><span class="mc-tip"><b>Savings</b>How many opportunities were found and what they could save each month and year.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:15.27%" data-n="2" aria-label="2. Business application"><span>2</span><span class="mc-tip"><b>Business application</b>Show the savings of one business application, or of resources in none.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:33.61%" data-n="3" aria-label="3. By application"><span>3</span><span class="mc-tip"><b>By application</b>Savings per business application. Click one to filter the page to it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:49.56%" data-n="4" aria-label="4. Categories"><span>4</span><span class="mc-tip"><b>Categories</b>Open a category to list its resources, then a resource for why it was flagged and what to do.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:11.20%" data-n="5" aria-label="5. Export"><span>5</span><span class="mc-tip"><b>Export</b>Download the recommendations shown as PDF or Excel.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:65.50%;top:31.50%" data-n="6" aria-label="6. Hidden by your rules"><span>6</span><span class="mc-tip"><b>Hidden by your rules</b>Recommendations your recommendation rules leave out, with what they would save under the default rules. Review the rules opens Cost › Settings.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Savings.</b> How many opportunities were found and what they could save each month and year.</li>
<li data-n="2"><b>Business application.</b> Show the savings of one business application, or of resources in none.</li>
<li data-n="3"><b>By application.</b> Savings per business application. Click one to filter the page to it.</li>
<li data-n="4"><b>Categories.</b> Open a category to list its resources, then a resource for why it was flagged and what to do.</li>
<li data-n="5"><b>Export.</b> Download the recommendations shown as PDF or Excel.</li>
<li data-n="6"><b>Hidden by your rules.</b> Recommendations your recommendation rules leave out, with what they would save under the default rules. Review the rules opens Cost › Settings.</li>
</ol>


## Find this month's biggest savings and share them

<ol class="steps">
<li>Open <b>Cost › Recommendations</b>.</li>
<li>Optional: pick a business application to see only its savings.</li>
<li>Open a category to list its resources, then a resource for why it was flagged and what to do.</li>
<li>Click <span class="ui">Export</span> and choose PDF or Excel.</li>
</ol>

!!! note "Disaster-recovery resources"
    Standby resources for disaster recovery sit idle on purpose, so they are left out by default. Include them under Cost › Settings.

!!! note "Hidden by your recommendation rules"
    Administrators can change when a resource is raised, for the whole organization or one environment, under Cost › Settings › Recommendation rules. When the rules leave recommendations out, a line under the totals says how many, and what they would save each month with the default rules. It counts the whole organization, whatever business application is picked. Click <span class="ui">Review the rules</span> to open the settings.

!!! note "One server or volume at a time"
    When you come from a resource in the [Inventory](../inventory.md), the page lists only its recommendations and, for a server, those of its disks. The totals and the export follow. Click <span class="ui">Show all</span> to go back to the whole organization.
