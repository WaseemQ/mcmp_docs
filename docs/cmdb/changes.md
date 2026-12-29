---
title: "Changes"
description: "Everything discovery saw change in your clouds: created, updated and deleted resources, who made the change, and how risky it is."
---

<div class="mc-banner ch-cmdb" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cmdb-changes.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-history:</span> Chapter 4 · CMDB</span>

# Changes

<p class="mc-lead">Everything discovery saw change in your clouds: created, updated and deleted resources, who made the change, and how risky it is.</p>
<span class="mc-path">Menu › CMDB › Changes</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cmdb-changes.png" width="980" alt="The Changes page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.04%;top:9.14%" data-n="1" aria-label="1. Counts over time"><span>1</span><span class="mc-tip"><b>Counts over time</b>How many changes were created, updated and deleted in the period. Click a card to show only that type; the chart shows when they happened.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:44.00%;top:13.60%" data-n="2" aria-label="2. Filters"><span>2</span><span class="mc-tip"><b>Filters</b>Narrow the counts and the list by asset type, provider, change type, account, region or changed field. Each option shows how many changes it has.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.12%;top:14.79%" data-n="3" aria-label="3. Period"><span>3</span><span class="mc-tip"><b>Period</b>Pick the time range: from the last 24 hours to all time, or a custom range. Last month is the default.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:14.49%;top:14.79%" data-n="4" aria-label="4. Search"><span>4</span><span class="mc-tip"><b>Search</b>Find changes to one resource by its name or provider id.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:76.60%;top:14.79%" data-n="5" aria-label="5. Risk"><span>5</span><span class="mc-tip"><b>Risk</b>Show only changes the scoring engine rated Critical, High, Medium or Low.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.04%;top:19.57%" data-n="6" aria-label="6. The list"><span>6</span><span class="mc-tip"><b>The list</b>The changes, newest first. Click Changed at to flip the order, and page through at the bottom.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:76.38%;top:20.06%" data-n="7" aria-label="7. By change or by field"><span>7</span><span class="mc-tip"><b>By change or by field</b>By change: one row per change. By field: one row per changed field, with the value before and after.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:16.36%;top:22.68%" data-n="8" aria-label="8. Risk score"><span>8</span><span class="mc-tip"><b>Risk score</b>The change&#x27;s risk level and its score out of 100.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:59.68%;top:22.68%" data-n="9" aria-label="9. What it affects"><span>9</span><span class="mc-tip"><b>What it affects</b>A one-line description of the change, and tags for what it affects: security, availability, performance, capacity or cost. Hover a tag for the reason.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.10%;top:22.68%" data-n="10" aria-label="10. Change details"><span>10</span><span class="mc-tip"><b>Change details</b>Click a row to expand it: why it scored as it did, the suggested action, the fields before and after, and who made the change.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:10.52%;top:7.23%" data-n="11" aria-label="11. Email notification"><span>11</span><span class="mc-tip"><b>Email notification</b>Get these changes by email every day, week or month. The filters and risk level set on this page are copied in.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:25.93%;top:7.23%" data-n="12" aria-label="12. Export"><span>12</span><span class="mc-tip"><b>Export</b>Download every change matching the filters as CSV, one row per change or one per changed field.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Counts over time.</b> How many changes were created, updated and deleted in the period. Click a card to show only that type; the chart shows when they happened.</li>
<li data-n="2"><b>Filters.</b> Narrow the counts and the list by asset type, provider, change type, account, region or changed field. Each option shows how many changes it has.</li>
<li data-n="3"><b>Period.</b> Pick the time range: from the last 24 hours to all time, or a custom range. Last month is the default.</li>
<li data-n="4"><b>Search.</b> Find changes to one resource by its name or provider id.</li>
<li data-n="5"><b>Risk.</b> Show only changes the scoring engine rated Critical, High, Medium or Low.</li>
<li data-n="6"><b>The list.</b> The changes, newest first. Click Changed at to flip the order, and page through at the bottom.</li>
<li data-n="7"><b>By change or by field.</b> By change: one row per change. By field: one row per changed field, with the value before and after.</li>
<li data-n="8"><b>Risk score.</b> The change&#x27;s risk level and its score out of 100.</li>
<li data-n="9"><b>What it affects.</b> A one-line description of the change, and tags for what it affects: security, availability, performance, capacity or cost. Hover a tag for the reason.</li>
<li data-n="10"><b>Change details.</b> Click a row to expand it: why it scored as it did, the suggested action, the fields before and after, and who made the change.</li>
<li data-n="11"><b>Email notification.</b> Get these changes by email every day, week or month. The filters and risk level set on this page are copied in.</li>
<li data-n="12"><b>Export.</b> Download every change matching the filters as CSV, one row per change or one per changed field.</li>
</ol>


## Investigate a risky change

<ol class="steps">
<li>Open <b>CMDB › Changes</b>.</li>
<li>In <span class="ui">Risk</span>, tick <b>Critical</b> and <b>High</b>.</li>
<li>Click a row to expand it.</li>
<li>Read <b>Why this score</b> for the points behind the level, then the suggested action, the fields before and after, and who made the change. A created resource shows its values; a deleted one shows its last values.</li>
</ol>

<figure class="mc-shot" markdown>
![An expanded change: its score out of 100 and the reasons behind it.](../assets/shots/change-detail.png){ width="1121" loading="lazy" }
<figcaption>An expanded change: its score out of 100 and the reasons behind it.</figcaption>
</figure>

## Get these changes by email

<ol class="steps">
<li>Set the filters and risk level you want on this page.</li>
<li>Click <span class="ui">Email notification</span>. The filters and risk level are copied into a new email notification.</li>
<li>Choose the recipients and how often, then save. See <a href="../../settings/notifications/">Notifications</a>.</li>
</ol>

!!! note "How risk is scored"
    Every change gets a score out of 100 and a level: Low, Medium, High or Critical. Administrators can tune the scoring under CMDB › Settings.


!!! tip "Export"
    <span class="ui">Export CSV</span> downloads every change that matches the filters, one row per change or one per changed field.
