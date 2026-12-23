---
title: "Capacity planning"
description: "A forecast of every server's CPU and memory, worked out from its recent history, so you can act before one runs out of room."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-capacity.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-chart-timeline-variant:</span> Chapter 6 · Operations</span>

# Capacity planning

<p class="mc-lead">A forecast of every server's CPU and memory, worked out from its recent history, so you can act before one runs out of room.</p>
<span class="mc-path">Menu › Operations › Capacity Planning</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-capacity.png" width="980" alt="The Capacity planning page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:8.31%" data-n="1" aria-label="1. Status"><span>1</span><span class="mc-tip"><b>Status</b>How many servers will saturate, are over their limit now, are rising or are healthy. Click a tile to list them.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:13.23%" data-n="2" aria-label="2. Filters"><span>2</span><span class="mc-tip"><b>Filters</b>Search by server, account or compartment, and filter by status, what drives the risk, or account. You can share the link of a filtered view.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:16.82%" data-n="3" aria-label="3. Servers"><span>3</span><span class="mc-tip"><b>Servers</b>Each server&#x27;s CPU and memory now and in the coming days, and when it reaches its limit. Click a row for its forecast chart.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:87.07%;top:5.49%" data-n="4" aria-label="4. Export"><span>4</span><span class="mc-tip"><b>Export</b>Download the servers shown as PDF or Excel.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Status.</b> How many servers will saturate, are over their limit now, are rising or are healthy. Click a tile to list them.</li>
<li data-n="2"><b>Filters.</b> Search by server, account or compartment, and filter by status, what drives the risk, or account. You can share the link of a filtered view.</li>
<li data-n="3"><b>Servers.</b> Each server&#x27;s CPU and memory now and in the coming days, and when it reaches its limit. Click a row for its forecast chart.</li>
<li data-n="4"><b>Export.</b> Download the servers shown as PDF or Excel.</li>
</ol>


## Find servers that will run out of room soon

<ol class="steps">
<li>Open <b>Operations › Capacity Planning</b>.</li>
<li>Click the <b>Will saturate</b> tile to list those servers.</li>
<li>Sort by days to limit, then click a row for the server's forecast chart.</li>
<li>Click <span class="ui">Export</span> to share the list as PDF or Excel.</li>
</ol>

!!! note "Not enough data"
    A forecast needs about four weeks of history. Newer servers show as <b>Not enough data</b> until then.
