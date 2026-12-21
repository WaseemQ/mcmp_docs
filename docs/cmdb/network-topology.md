---
title: "Network topology"
description: "Every network, subnet and gateway across your clouds, and how they connect: peering, VPN and private links."
---

<div class="mc-banner ch-cmdb" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cmdb-network.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-lan:</span> Chapter 4 · CMDB</span>

# Network topology

<p class="mc-lead">Every network, subnet and gateway across your clouds, and how they connect: peering, VPN and private links.</p>
<span class="mc-path">Menu › CMDB › Network Topology</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cmdb-network.png" width="980" alt="The Network topology page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:1.63%;top:11.56%" data-n="1" aria-label="1. Filters"><span>1</span><span class="mc-tip"><b>Filters</b>Show only some providers, accounts or regions.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:36.63%;top:11.89%" data-n="2" aria-label="2. Find"><span>2</span><span class="mc-tip"><b>Find</b>Type a network, subnet, server or IP address and press Enter to jump to it.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:63.88%;top:11.56%" data-n="3" aria-label="3. Layout"><span>3</span><span class="mc-tip"><b>Layout</b>Hub and spoke puts shared hub networks in the middle. By cloud and region groups networks by where they are.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:4.49%;top:11.56%" data-n="4" aria-label="4. Show and hide"><span>4</span><span class="mc-tip"><b>Show and hide</b>Turn connections, labels, internet paths and empty subnets on or off, or expand and collapse every network.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:1.43%;top:20.89%" data-n="5" aria-label="5. The map"><span>5</span><span class="mc-tip"><b>The map</b>Drag to move, scroll to zoom. Open a network or subnet to see what is inside; click a server to show its routes and which traffic is allowed in.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:1.43%;top:88.33%" data-n="6" aria-label="6. Zoom"><span>6</span><span class="mc-tip"><b>Zoom</b>Zoom in and out, or fit everything on screen.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:5.92%;top:87.44%" data-n="7" aria-label="7. Positions"><span>7</span><span class="mc-tip"><b>Positions</b>Drag gateways to tidy the map, then Save positions for everyone in your organization. Auto-tidy and Reset are here too.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:61.22%;top:20.89%" data-n="8" aria-label="8. Details"><span>8</span><span class="mc-tip"><b>Details</b>Totals for the map, or the details of what you selected.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Filters.</b> Show only some providers, accounts or regions.</li>
<li data-n="2"><b>Find.</b> Type a network, subnet, server or IP address and press Enter to jump to it.</li>
<li data-n="3"><b>Layout.</b> Hub and spoke puts shared hub networks in the middle. By cloud and region groups networks by where they are.</li>
<li data-n="4"><b>Show and hide.</b> Turn connections, labels, internet paths and empty subnets on or off, or expand and collapse every network.</li>
<li data-n="5"><b>The map.</b> Drag to move, scroll to zoom. Open a network or subnet to see what is inside; click a server to show its routes and which traffic is allowed in.</li>
<li data-n="6"><b>Zoom.</b> Zoom in and out, or fit everything on screen.</li>
<li data-n="7"><b>Positions.</b> Drag gateways to tidy the map, then Save positions for everyone in your organization. Auto-tidy and Reset are here too.</li>
<li data-n="8"><b>Details.</b> Totals for the map, or the details of what you selected.</li>
</ol>


## Trace how a server is reached

<ol class="steps">
<li>Open <b>CMDB › Network Topology</b>.</li>
<li>Type the server's name or IP address in the search box and press <b>Enter</b>. The map jumps to it.</li>
<li>Click the server to show its routes and which traffic is allowed in.</li>
</ol>

## Follow a server's routes and security rules

<ol class="steps">
<li>Find the server as above. A card opens beside it and its details show in the side panel.</li>
<li>Click <span class="ui">Show routes</span>. The paths out of its subnet are drawn on the map, coloured by type of connection.</li>
<li>Click <span class="ui">Show security</span> for the inbound and outbound rules that apply to it.</li>
<li><span class="ui">Open server details in Inventory</span> takes you to the server itself; <span class="ui">Full server topology</span> shows everything around it.</li>
</ol>


<figure class="mc-shot" markdown>
![A server's routes drawn on the map, with its details on the right.](../assets/shots/network-routes.png){ width="1376" loading="lazy" }
<figcaption>A server's routes drawn on the map, with its details on the right.</figcaption>
</figure>

## Choose what the map shows

<ol class="steps">
<li>Pick a layout. <b>Hub &amp; spoke</b> puts shared hub networks in the middle; <b>By cloud &amp; region</b> groups networks by where they are.</li>
<li>Narrow it with <span class="ui">Provider</span>, <span class="ui">Account</span> and <span class="ui">Region</span>.</li>
<li>Turn on or off <b>Connections</b>, <b>Labels</b>, <b>Internet paths</b> and <b>Empty subnets</b>.</li>
<li>Click the chevron on a network or subnet to open it, or use <span class="ui">Expand all</span> and <span class="ui">Collapse all</span>.</li>
</ol>

## Tidy the map for everyone

<ol class="steps">
<li>Drag gateways to where they read best.</li>
<li>Click <span class="ui">Save positions</span>. Everyone in your organization then sees the same layout.</li>
</ol>

!!! tip "Unknown peers"
    The far end of a VPN or peering link that discovery cannot identify shows as an unknown peer. Select it and give it a name, such as the office or partner it belongs to.
