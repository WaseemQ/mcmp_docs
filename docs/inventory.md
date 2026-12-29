---
title: "Inventory"
description: "Every resource discovery found in your cloud accounts, one type at a time: servers, volumes, databases, networks, load balancers and more."
hide:
  - navigation
---

<div class="mc-banner ch-inventory" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../assets/shots/p-inventory.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-server:</span> Chapter 3</span>

# Inventory

<p class="mc-lead">Every resource discovery found in your cloud accounts, one type at a time: servers, volumes, databases, networks, load balancers and more.</p>
<span class="mc-path">Menu › Inventory</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../assets/shots/p-inventory.png" width="980" alt="The Inventory page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:0.50%;top:5.19%" data-n="1" aria-label="1. Asset types"><span>1</span><span class="mc-tip"><b>Asset types</b>Pick a type to list it: scopes, servers, volumes, databases, networks, load balancers and more. Networks and Identities have sub-types at the top of the page.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:22.11%;top:16.73%" data-n="2" aria-label="2. Search"><span>2</span><span class="mc-tip"><b>Search</b>Type to filter the resources of the selected type.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:40.48%;top:16.73%" data-n="3" aria-label="3. Filters"><span>3</span><span class="mc-tip"><b>Filters</b>Narrow the list with the filters for this type, such as provider, state or role. The X clears them.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:90.67%;top:10.74%" data-n="4" aria-label="4. Actions"><span>4</span><span class="mc-tip"><b>Actions</b>Refresh the list. When you tick rows, delete the selected resources from here.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.41%;top:20.86%" data-n="5" aria-label="5. The list"><span>5</span><span class="mc-tip"><b>The list</b>The resources of the selected type, in the view you picked.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.41%;top:24.20%" data-n="6" aria-label="6. Resource details"><span>6</span><span class="mc-tip"><b>Resource details</b>Click a row to open its details: properties, estimated cost, change history, tags and how it connects to other resources.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.41%;top:94.75%" data-n="7" aria-label="7. Pages"><span>7</span><span class="mc-tip"><b>Pages</b>Move between pages of results.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Asset types.</b> Pick a type to list it: scopes, servers, volumes, databases, networks, load balancers and more. Networks and Identities have sub-types at the top of the page.</li>
<li data-n="2"><b>Search.</b> Type to filter the resources of the selected type.</li>
<li data-n="3"><b>Filters.</b> Narrow the list with the filters for this type, such as provider, state or role. The X clears them.</li>
<li data-n="4"><b>Actions.</b> Refresh the list. When you tick rows, delete the selected resources from here.</li>
<li data-n="5"><b>The list.</b> The resources of the selected type, in the view you picked.</li>
<li data-n="6"><b>Resource details.</b> Click a row to open its details: properties, estimated cost, change history, tags and how it connects to other resources.</li>
<li data-n="7"><b>Pages.</b> Move between pages of results.</li>
</ol>


## Find a server and see its cost, changes and connections

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open <b>Inventory</b> and pick <b>Servers</b> in the list of asset types on the left.</li>
<li>Type part of the name in the search box, or narrow the list with the filters.</li>
<li>Click the row. Its details open in a panel on the right.</li>
<li>Use the tabs at the top of the panel: details, estimated cost, change history, tags and how it connects to other resources.</li>
</ol>
<p>The panel opens over the list, so the list keeps its filters. Related resources open as further panels on top; close them one at a time.</p>
</div>
<figure class="mc-shot" markdown>
![The details panel of a resource. Tabs differ by type of resource.](assets/shots/asset-drawer.png){ width="560" loading="lazy" }
<figcaption>The details panel of a resource. Tabs differ by type of resource.</figcaption>
</figure>
</div>

## Browse by type of resource

<ol class="steps">
<li>The list on the left groups every type by family: <b>Compute</b> (servers, containers, registries, serverless), <b>Storage</b> (objects, volumes, file systems, backups, images), <b>Data</b> (databases, messaging), <b>Network</b> (networks, DNS, load balancers, connectivity), <b>Identities</b>, <b>Security</b> (security groups, WAF, firewalls, vaults and keys, certificates) and <b>Developer</b>.</li>
<li>The number beside each type is how many you have. Types with none are left out.</li>
<li>Pick a type. Its own columns and filters appear; for servers that is provider, state, cost, OS, role, capacity and savings.</li>
</ol>

## Check how busy a server is, and for how long it has room

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open a server and go to the <span class="ui">Operations</span> tab.</li>
<li>Pick a range from 24 hours to a year. The gauges show CPU and memory now; the charts show them over time, with network below.</li>
<li>Go to the <span class="ui">Capacity</span> tab for the forecast of the next 90 days: which metric runs out first, in how many days, how sure the forecast is, and the date to plan by.</li>
<li>Read <b>Recommended action</b> at the bottom for what to do.</li>
</ol>
<p>A forecast needs about four weeks of history. <b>What the forecast is based on</b> lists the data used, so you can judge it yourself.</p>
</div>
<figure class="mc-shot" markdown>
![The Capacity tab: a 90-day forecast with the limits marked.](assets/shots/drawer-capacity.png){ width="560" loading="lazy" }
<figcaption>The Capacity tab: a 90-day forecast with the limits marked.</figcaption>
</figure>
</div>

## See how available a resource was this month

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open a server, database or other resource and go to the <span class="ui">SLA</span> tab.</li>
<li>Read its availability for the month, a strip of its days, and its minutes up, down, in maintenance, stopped and with no data.</li>
<li>Pick another month at the top right.</li>
<li><b>Organization</b> names the environment whose SLA it counts in, and <b>Business applications</b> the applications and tiers, each with its INFRA outages. Click one for its SLA page.</li>
</ol>
<p>A resource whose provider publishes no availability signal reads <b>Not measured</b>. See <a href="../operations/sla/">SLA</a>.</p>
</div>
<figure class="mc-shot" markdown>
![The SLA tab: the month's availability, day by day.](assets/shots/drawer-sla.png){ width="560" loading="lazy" }
<figcaption>The SLA tab: the month's availability, day by day.</figcaption>
</figure>
</div>

## See a resource's compliance

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open a disk, subnet, load balancer, server, bucket, database or security group and go to the <span class="ui">Security Compliance</span> tab.</li>
<li>Read how many rules it fails, passes, cannot be checked for or has waived, and each rule's result with the value read and what the rule needs.</li>
<li>Expand a failing rule for how to fix it, then <span class="ui">Open in Security › Compliance</span> to recheck or waive it.</li>
<li><b>Related resources</b> shows the results of what this resource relies on: for a server, its disks, security groups, subnet and the load balancers in front of it. Failing ones come first; click <span class="ui">Show … passing</span> for the rest.</li>
<li>Click a related resource to open it on its own <span class="ui">Security Compliance</span> tab.</li>
</ol>
<p>A related resource marked <b>may also serve other resources</b>, such as a security group, can be shared: a change to it can affect more than this one. See <a href="../security/compliance/">Compliance</a>.</p>
</div>
<figure class="mc-shot" markdown>
![The Security Compliance tab of a server, with the failing rules of its related resources.](assets/shots/drawer-compliance.png){ width="560" loading="lazy" }
<figcaption>A server's Security Compliance tab, with its related resources.</figcaption>
</figure>
</div>

## See what a server costs and why

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open a server and go to the <span class="ui">Cost</span> tab.</li>
<li>The top shows the estimated monthly cost, how it moved, and how it compares with servers of the same kind.</li>
<li><b>Cost breakdown</b> splits it into compute, memory and attached disks, with the quantity and rate of each.</li>
<li><b>Pricing model</b> compares what the server would cost on another model, such as preemptible.</li>
<li>If there are ways to save, the <span class="ui">Cost</span> tab shows how many. Click <span class="ui">Recommendations</span> at the top of the tab to see them, and <span class="ui">Cost</span> to come back.</li>
</ol>
<p>From the <span class="ui">CMDB Graph</span> tab, <span class="ui">View in Business Applications</span> opens the application the server belongs to.</p>
</div>
<figure class="mc-shot" markdown>
![The Cost tab of a server: the estimate, its parts and the pricing models.](assets/shots/drawer-cost.png){ width="560" loading="lazy" }
<figcaption>The Cost tab of a server: the estimate, its parts and the pricing models.</figcaption>
</figure>
</div>

## See how to save on a server or a volume

A server can have several recommendations at once: one for the server itself, such as a smaller size, and others for its disks, such as old backups. The inventory shows them together.

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Pick <b>Servers</b> or <b>Volumes</b>, in the table view. A green label under a name, such as <b>Save $122/mo · 3</b>, shows the estimated monthly saving and, when there is more than one recommendation, how many. In a narrow column the number may be hidden: point at the label to see it.</li>
<li>To see only those resources, open the <span class="ui">Savings</span> filter and choose <b>With recommendations</b>. The biggest saving comes first.</li>
<li>Click the label. The resource opens on its <span class="ui">Cost</span> tab, with <span class="ui">Recommendations</span> already selected.</li>
<li>On a server, <b>This server</b> lists its own recommendations and <b>Its disks</b> those of its attached disks. Click one for the reasons, the recommended action, and the resource's ID with <span class="ui">Copy</span> and <span class="ui">Console</span>. <b>Old full backups</b> also lists the backups.</li>
<li>Click <span class="ui">Dismiss</span> to hide one you do not plan to follow. It is there only if your role allows it.</li>
<li><span class="ui">Open in Cost recommendations</span> shows the same recommendations on the Cost › Recommendations page.</li>
</ol>
<p>The amounts are the same as on the Recommendations page. A disk's recommendation shows on the disk and on its server, but it is one saving, so do not add the two together.</p>
</div>
<figure class="mc-shot" markdown>
![The recommendations in a server's Cost tab: one for the server and two for its disks.](assets/shots/drawer-recommendations.png){ width="560" loading="lazy" }
<figcaption>The recommendations in a server's Cost tab, with its disks below.</figcaption>
</figure>
</div>

<figure class="mc-shot" markdown>
![The servers list filtered to those with recommendations, each with a green Save label.](assets/shots/inventory-savings.png){ width="980" loading="lazy" }
<figcaption>Servers with recommendations, biggest saving first.</figcaption>
</figure>

See [Cost recommendations](cost/recommendations.md).

!!! note "Logs"
    Logs have their own list: under **Observability**, pick **Logging**. Oracle Cloud logs with a recommendation get the same green label, and their recommendations are in the <span class="ui">Cost</span> tab too. That list has no <span class="ui">Savings</span> filter.

!!! note "Backups of deleted volumes"
    When a volume is gone but its backups remain, there is no row left to label. Those savings are listed only under Cost › Recommendations.

## See what a resource would cost on another provider

<ol class="steps">
<li>Open a resource that has a <span class="ui">Cost</span> tab and go to the <span class="ui">Comparison</span> tab.</li>
<li>It shows today's cost at list price and, for each other provider, the same-specs, cheaper-family and right-sized options with their price and difference. Pick a region in a provider's card to see the price there.</li>
</ol>

See [Cloud comparison](cost/comparison.md).

!!! note "Deleting from the inventory"
    Deleting a resource here only removes it from MultiCloud Console, never from your cloud. A resource you delete permanently is put on the discovery blocklist (Configurations › Blocked assets) so it is not found again.
