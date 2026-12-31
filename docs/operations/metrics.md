---
title: "Metrics"
description: "One line per resource for servers, databases, load balancers, WAF, volumes, buckets and more, by scope or business application, with a forecast and capacity marks."
---

<div class="mc-banner ch-operations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-ops-metrics.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-chart-line:</span> Chapter 6 · Operations</span>

# Metrics

<p class="mc-lead">Each resource of one asset type as its own line, by scope or by business application, with a forecast and the capacity marks from Capacity planning.</p>
<span class="mc-path">Menu › Operations › Metrics</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-ops-metrics.png" width="980" alt="The Metrics page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:4.15%;top:7.71%" data-n="1" aria-label="1. View by"><span>1</span><span class="mc-tip"><b>View by</b>Scope (compartment, project or account) or Business application.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:78.68%;top:7.71%" data-n="2" aria-label="2. Time range"><span>2</span><span class="mc-tip"><b>Time range</b>From the last 24 hours to a year. With the forecast on, 30 days or more.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:4.15%;top:10.1%" data-n="3" aria-label="3. Scope"><span>3</span><span class="mc-tip"><b>Scope</b>One cloud account, or a compartment or project with everything under it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:4.15%;top:13.08%" data-n="4" aria-label="4. Asset type"><span>4</span><span class="mc-tip"><b>Asset type</b>One type at a time, with how many are in scope. Dashed ones have no metrics yet.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:33.23%;top:15.76%" data-n="5" aria-label="5. Metric"><span>5</span><span class="mc-tip"><b>Metric</b>The metrics of the selected type only.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:49.51%;top:17.37%" data-n="6" aria-label="6. Forecast"><span>6</span><span class="mc-tip"><b>Forecast</b>Projects each line 30, 60 or 90 days ahead, with a 90% range.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:4.15%;top:22.14%" data-n="7" aria-label="7. Graph"><span>7</span><span class="mc-tip"><b>Graph</b>One line per ticked resource, with the limits and the nearly full and under-used marks.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.8%;top:36.47%" data-n="8" aria-label="8. Resources"><span>8</span><span class="mc-tip"><b>Resources</b>Tick or untick to compare. Now, average, peak and, with the forecast, when each reaches the limit.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.71%;top:55.29%" data-n="9" aria-label="9. Section"><span>9</span><span class="mc-tip"><b>Section</b>Charts for the whole type in scope and every resource with its average and peak.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>View by.</b> Scope (compartment, project or account) or Business application.</li>
<li data-n="2"><b>Time range.</b> From the last 24 hours to a year. With the forecast on, 30 days or more.</li>
<li data-n="3"><b>Scope.</b> One cloud account, or a compartment or project with everything under it.</li>
<li data-n="4"><b>Asset type.</b> One type at a time, with how many are in scope. Dashed ones have no metrics yet.</li>
<li data-n="5"><b>Metric.</b> The metrics of the selected type only.</li>
<li data-n="6"><b>Forecast.</b> Projects each line 30, 60 or 90 days ahead, with a 90% range.</li>
<li data-n="7"><b>Graph.</b> One line per ticked resource, with the limits and the nearly full and under-used marks.</li>
<li data-n="8"><b>Resources.</b> Tick or untick to compare. Now, average, peak and, with the forecast, when each reaches the limit.</li>
<li data-n="9"><b>Section.</b> Charts for the whole type in scope and every resource with its average and peak.</li>
</ol>

## View by scope or by business application

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Pick <b>Scope</b> to look at your cloud's own structure. The list is grouped by cloud account: <b>Everything in</b> an account, or one compartment (OCI) or project (Google Cloud). A compartment includes its sub-compartments, which are indented under it. Each entry shows how many resources it has; empty ones are left out. The page opens on the account with the most resources.</li>
<li>Pick <b>Business application</b> to look at one application from the CMDB. You can then narrow it by <b>Environment</b>, for example to Production, and by <b>Cloud provider</b> and <b>Cloud account</b>. <b>All applications</b> with no other filter covers your whole organization, all cloud accounts together. <span class="ui">Clear filters</span> goes back to that.</li>
<li>The line under the filters says what is in scope and how many resources.</li>
</ol>
<p>A resource's environment comes from the business application environments it is in, else from its compartment or project name, as on the SLA page.</p>
</div>
<figure class="mc-shot" markdown>
![The scope set to the shop-prod compartment and its two sub-compartments.](../assets/shots/metrics-filters.png){ width="560" loading="lazy" }
<figcaption>A compartment with its sub-compartments.</figcaption>
</figure>
</div>

## Asset type and metric

<ul>
<li>One asset type is always selected, servers first. The chips show how many of each type are in scope; a dashed chip means its provider publishes no metrics for it yet.</li>
<li>The metric buttons are that type's own: CPU and memory utilization, network and disk throughput for servers; requests, 5xx errors, bandwidth and connections for load balancers; blocked requests for WAF, and so on. A metric made of several provider figures, such as network in and out, is drawn as their sum.</li>
</ul>

## Compare resources on the graph

<ul>
<li>Each ticked resource gets its own line, starting with the eight highest averages. The others are a grey shaded range, where most of them are, until you tick them. Up to eight lines keep a colour while they stay ticked; any more are drawn in grey. Point at a grey line to see its name.</li>
<li>Hover the graph for every line's value at that time, or point at a row in the list to bring its line forward. <span class="ui">Show as table</span> gives the same figures as a table.</li>
<li>In the list, click a row or its checkbox to take its line off the graph or put it back. <span class="ui">Select all</span>, <span class="ui">Clear all</span>, <span class="ui">Top 8</span> (highest average) and <span class="ui">At risk only</span> change the ticks at once; <span class="ui">Only this</span> keeps one resource. Click a name to open the resource.</li>
<li>Now, Average and Peak are for the selected range. Badges mark servers that are <b>Nearly full</b> or <b>Under-used</b>.</li>
</ul>

## Forecast and capacity marks

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Tick <span class="ui">Forecast</span> and pick <b>30</b>, <b>60</b> or <b>90 days</b>. The graph then shows the 7-day median of each day's 95th percentile, and the shaded part on the right projects each line as a dashed line. Point at a line for its 90% range.</li>
<li>For server CPU and memory the forecast and the limits come from <a href="../capacity-planning/">Capacity planning</a>: the dashed <b>Over-utilized</b> and <b>Saturated</b> lines are your organization's limits. Every other metric gets a growth-only projection worked out the same way. A resource needs 28 days of history to be forecast.</li>
<li>The line above the graph sums it up, for example "2 of 8 are over the 75% limit or will reach it within 90 days", naming them.</li>
<li>The list adds <b>In N days</b> (the forecast value and its range), <b>Reaches</b> the limit (already over, or the date) and the <b>Status</b>.</li>
</ol>
<p>Marks at the end of server lines: a red triangle means <b>nearly full</b> (over its limits or forecast to reach them), a hollow circle <b>under-used</b> (idle or under-utilized, as in the cost recommendations).</p>
</div>
<figure class="mc-shot" markdown>
![The 90-day forecast of the shop-prod servers' CPU, with the limits and marks.](../assets/shots/metrics-forecast.png){ width="560" loading="lazy" }
<figcaption>The shop-prod servers' CPU, 90 days ahead.</figcaption>
</figure>
</div>

## A business application's load balancers

<figure class="mc-shot" markdown>
![The Web Shop Production load balancers, requests over 7 days, with the Scope column.](../assets/shots/metrics-app-view.png){ width="760" loading="lazy" }
<figcaption>By business application, the list adds a Scope column: where each resource sits in your cloud.</figcaption>
</figure>

## The section below the graph

<ol class="steps">
<li>Below the graph, the selected type has its own section: how many resources are in scope and have data, up to four charts for the whole type, and a table.</li>
<li>It follows the filters, not the ticks. The table gives each resource's environment, business application, and its average over the range with the peak beside it. Click a column to sort, search by name or account, and click <span class="ui">Show all</span> past 25 rows.</li>
<li>Click a row to open the resource. Servers, caches, search and messaging open on their <span class="ui">Operations</span> tab.</li>
</ol>

!!! info "Stopped and no metrics"
    A stopped resource publishes no metrics: it is marked <b>stopped</b> and counted as such, not as missing data. A disaster recovery environment, where most servers are on standby, shows its running servers and lists the rest as stopped. Types with no metrics at all, for example BigQuery datasets, show a dashed chip.

## Check which servers will run out of CPU this quarter

<ol class="steps">
<li>Open <b>Operations › Metrics</b> and keep <b>Scope</b>.</li>
<li>Pick your production account, compartment or project.</li>
<li>Keep <b>Servers</b> and <b>CPU utilization</b>, tick <span class="ui">Forecast</span> and pick <b>90 days</b>.</li>
<li>Click <span class="ui">At risk only</span>, then sort by <b>Reaches</b>. Click a name to open the server, or see <a href="../capacity-planning/">Capacity planning</a> for the details.</li>
</ol>
