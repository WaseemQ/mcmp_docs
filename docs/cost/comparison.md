---
title: "Cloud comparison"
description: "What your resources would cost on another cloud provider, matched on similar specs, at list price on both sides: for one resource, a business application, a cloud account or the whole organization."
---

<div class="mc-banner ch-cost" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cost-comparison.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-swap-horizontal:</span> Chapter 5 · Cost</span>

# Cloud comparison

<p class="mc-lead">What your resources would cost on another cloud provider, matched on similar specs, at list price on both sides: for one resource, a business application, a cloud account or the whole organization.</p>
<span class="mc-path">Menu › Cost › Comparison</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cost-comparison.png" width="980" alt="The Cloud comparison page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:13.63%" data-n="1" aria-label="1. What to compare"><span>1</span><span class="mc-tip"><b>What to compare</b>The provider, the region, the scope, a kind of resource, and whether servers keep today's size or are right-sized.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:22.14%" data-n="2" aria-label="2. Verdict"><span>2</span><span class="mc-tip"><b>Verdict</b>Cheaper, more expensive or about the same on the other provider, with the figures behind it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:32.33%" data-n="3" aria-label="3. Totals"><span>3</span><span class="mc-tip"><b>Totals</b>Today, on the other provider, the difference and how much of the scope could be compared.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:42.90%" data-n="4" aria-label="4. By kind"><span>4</span><span class="mc-tip"><b>By kind</b>The difference per kind of resource. Click one to show only that kind.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:50.68%;top:42.90%" data-n="5" aria-label="5. By business application"><span>5</span><span class="mc-tip"><b>By business application</b>The difference per business application environment. Click one to compare it as a whole.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:60.14%" data-n="6" aria-label="6. Resources"><span>6</span><span class="mc-tip"><b>Resources</b>Every compared resource, biggest difference first, with the match and how sure it is. Click one for all its options.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:83.60%" data-n="7" aria-label="7. Not comparable"><span>7</span><span class="mc-tip"><b>Not comparable</b>Resources with no equivalent on the other provider yet, and why. They stay at today's price in the totals.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:72.52%;top:9.00%" data-n="8" aria-label="8. Export"><span>8</span><span class="mc-tip"><b>Export</b>Download the comparison shown as PDF or Excel.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>What to compare.</b> The provider, the region, the scope, a kind of resource, and whether servers keep today's size or are right-sized.</li>
<li data-n="2"><b>Verdict.</b> Cheaper, more expensive or about the same on the other provider, with the figures behind it.</li>
<li data-n="3"><b>Totals.</b> Today, on the other provider, the difference and how much of the scope could be compared.</li>
<li data-n="4"><b>By kind.</b> The difference per kind of resource. Click one to show only that kind.</li>
<li data-n="5"><b>By business application.</b> The difference per business application environment. Click one to compare it as a whole.</li>
<li data-n="6"><b>Resources.</b> Every compared resource, biggest difference first, with the match and how sure it is. Click one for all its options.</li>
<li data-n="7"><b>Not comparable.</b> Resources with no equivalent on the other provider yet, and why. They stay at today's price in the totals.</li>
<li data-n="8"><b>Export.</b> Download the comparison shown as PDF or Excel.</li>
</ol>

## How the comparison works

- **Other providers only.** You compare your resources with a provider they do not run on. If your organization has resources on two providers, each side is compared with the other, and resources already on the chosen provider are left out.
- **Similar specs.** Each resource is matched with the closest product on the other provider: the same vCPUs and memory for a server, the same performance tier for a disk, the same storage class for a bucket, and so on. When the other provider sizes differently, the match can be a little bigger, and a note says why.
- **List price on both sides.** Today's cost is also worked out at list price, so both sides are priced the same way. Your discounts, commitments and network traffic are not included.
- **Region.** By default, the closest region on the other provider: the same country, else the same continent. You can pick another region.
- **Always current.** Prices change, so the comparison is worked out again with every cost evaluation, from the latest price lists.
- **Confidence.** Each match says how sure it is: **High** for a close match in the same country, lower for a match further away or a right-sized server.

!!! info "Which providers"
    Oracle Cloud (OCI) and Google Cloud can be compared today. Other providers appear in the same lists once their price lists carry the instance sizes to match on.

## Find out what moving a business application would cost

<ol class="steps">
<li>Open <b>Cost › Comparison</b>.</li>
<li>Under <b>Scope</b>, pick the business application, with all its environments or one of them. Every resource of the application is included, as on its topology.</li>
<li>Read the verdict: one answer for the whole application, cheaper, more expensive or about the same.</li>
<li>Check <b>Not comparable</b> for resources with no equivalent. They are counted at today's price, so the total stays complete.</li>
<li>Click <span class="ui">Export</span> to share it as PDF or Excel.</li>
</ol>

!!! tip "About the same"
    Within 5% counts as about the same. An administrator can change that under Cost › Settings › Cloud comparison.

## Compare with right-sized servers

<ol class="steps">
<li>Under <b>Servers sized</b>, pick <span class="ui">Right-sized</span>.</li>
<li>Servers the recommendations found idle or oversized are compared at the size their measured use needs, instead of today's size. Other resources stay as they are.</li>
</ol>

## See the options for one resource

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open a resource from the list, or from Inventory, and go to the <span class="ui">Comparison</span> tab.</li>
<li><b>Today</b> shows its cost at list price and its specs. For an Oracle server, both OCPU and vCPU are shown (1 OCPU is 2 vCPU on Intel and AMD, 1 on Ampere).</li>
<li>Each provider card has up to three options: <b>Same specs</b>, a <b>Cheaper family</b> and, for servers with measurements, <b>Right-sized</b>. Each has its price, the difference, the matched specs and how sure it is.</li>
<li>Pick another region in the card to see the price there. "(auto)" marks the region chosen for you.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![The Comparison tab of a server: today and the options on Google Cloud.](../assets/shots/drawer-comparison.png){ width="560" loading="lazy" }
<figcaption>The Comparison tab of a server: today and the options on Google Cloud.</figcaption>
</figure>
</div>

!!! note "Not comparable"
    Some resources have no equivalent on the other provider, for example Oracle Autonomous Database on Google Cloud, servers with GPUs or paid marketplace images, or a product with no price in that region yet. The reason is shown on the resource and in the list.

## On the Overview

<div class="mc-split" markdown>
<div markdown>
<p>The <b>Cloud comparison</b> card on the Overview, beside the cost recommendations, gives the answer for the whole organization in one line:</p>
<ul>
<li>in <b>green</b> what you could save by moving to another provider,</li>
<li>in <b>red</b> how much more the other provider would cost, when your resources already cost less where they are.</li>
</ul>
<p>When more than one provider can be compared, the one that saves the most is shown first, and buttons beside the title switch between them. Click <span class="ui">See the comparison</span> for the full page.</p>
</div>
<figure class="mc-shot" markdown>
![The Cloud comparison card on the Overview.](../assets/shots/overview-comparison.png){ width="560" loading="lazy" }
<figcaption>The Cloud comparison card on the Overview.</figcaption>
</figure>
</div>
