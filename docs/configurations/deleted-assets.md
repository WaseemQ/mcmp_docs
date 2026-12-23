---
title: "Deleted assets"
description: "Assets that disappeared from the cloud provider during discovery, with their last known configuration."
---

<div class="mc-banner ch-configurations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cfg-deleted-assets.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-delete-clock-outline:</span> Chapter 7 · Configurations</span>

# Deleted assets

<p class="mc-lead">Assets that disappeared from the cloud provider during discovery, with their last known configuration.</p>
<span class="mc-path">Menu › Configurations › Deleted assets</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cfg-deleted-assets.png" width="980" alt="The Deleted assets page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.04%;top:20.79%" data-n="1" aria-label="1. At a glance"><span>1</span><span class="mc-tip"><b>At a glance</b>How many deletions match the filters, how many a person made, how many the provider made on its own (spot reclaims, node pools scaling in, backups rotated out), and how many still need a reason.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.04%;top:30.91%" data-n="2" aria-label="2. Filters"><span>2</span><span class="mc-tip"><b>Filters</b>Narrow by period, provider, asset type, who deleted it (source) and the reason given.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:68.25%;top:30.91%" data-n="3" aria-label="3. Search"><span>3</span><span class="mc-tip"><b>Search</b>Find a deletion by name, provider ID or cluster.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:86.63%;top:34.61%" data-n="4" aria-label="4. Export"><span>4</span><span class="mc-tip"><b>Export</b>Download the rows shown as a file.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.04%;top:39.80%" data-n="5" aria-label="5. Deletions"><span>5</span><span class="mc-tip"><b>Deletions</b>Each deleted asset, when and by whom it went, and its reason. Deletions a person made are asked for a reason; provider deletions are not.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>At a glance.</b> How many deletions match the filters, how many a person made, how many the provider made on its own (spot reclaims, node pools scaling in, backups rotated out), and how many still need a reason.</li>
<li data-n="2"><b>Filters.</b> Narrow by period, provider, asset type, who deleted it (source) and the reason given.</li>
<li data-n="3"><b>Search.</b> Find a deletion by name, provider ID or cluster.</li>
<li data-n="4"><b>Export.</b> Download the rows shown as a file.</li>
<li data-n="5"><b>Deletions.</b> Each deleted asset, when and by whom it went, and its reason. Deletions a person made are asked for a reason; provider deletions are not.</li>
</ol>


## Give a reason for a deletion

<ol class="steps">
<li>Open <b>Configurations › Deleted assets</b>.</li>
<li>Click the tile of deletions that still need a reason, or set the reason filter to <b>Reason not included</b>.</li>
<li>On the row, pick a reason from the list and write a short description.</li>
<li>Click <span class="ui">Commit reason</span>. The reason is then fixed and shows with the date it was committed.</li>
</ol>

## Report on what was deleted

<ol class="steps">
<li>Pick the period, provider, asset type, source and reason, or search by name, provider ID or cluster.</li>
<li>Click <span class="ui">Export</span> to download the rows shown.</li>
</ol>

!!! note "Reasons"
    Deletions a person made are asked for a reason. Deletions the provider made on its own, such as spot reclaims or node pools scaling in, are not.
