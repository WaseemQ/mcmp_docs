---
title: "Business applications"
description: "Group your resources into the applications they serve, per environment, and see each one's cost, changes and how its parts connect."
---

<div class="mc-banner ch-cmdb" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cmdb-apps.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-apps:</span> Chapter 4 · CMDB</span>

# Business applications

<p class="mc-lead">Group your resources into the applications they serve, per environment, and see each one's cost, changes and how its parts connect.</p>
<span class="mc-path">Menu › CMDB › Business Applications</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cmdb-apps.png" width="980" alt="The Business applications page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:1.50%;top:7.90%" data-n="1" aria-label="1. Applications"><span>1</span><span class="mc-tip"><b>Applications</b>Your defined applications, with their environments, cost and alerts. Below them, load balancers that no application has claimed yet: click one to define an application on it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:16.17%;top:6.67%" data-n="2" aria-label="2. New application"><span>2</span><span class="mc-tip"><b>New application</b>Define an application that sits behind no load balancer, such as a back-end or management system.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:10.00%;top:11.40%" data-n="3" aria-label="3. Search"><span>3</span><span class="mc-tip"><b>Search</b>Find an application or a load balancer by name.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:23.64%;top:12.27%" data-n="4" aria-label="4. Environments"><span>4</span><span class="mc-tip"><b>Environments</b>Switch between the application&#x27;s environments, such as Production and DR. Each environment&#x27;s menu adds entry points, app servers, a data tier, messaging or a tag rule.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:27.00%;top:17.80%" data-n="5" aria-label="5. Key figures"><span>5</span><span class="mc-tip"><b>Key figures</b>Monthly cost (click for the breakdown by component), SLA this month (INFRA and APP against the target; click it for the SLA page) and recent changes for the selected environment.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:37.00%;top:50.00%" data-n="6" aria-label="6. The map"><span>6</span><span class="mc-tip"><b>The map</b>How the application fits together: from its load balancers to the servers, databases and networks behind them. Click any resource for its details.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:72.00%;top:9.80%" data-n="7" aria-label="7. Details"><span>7</span><span class="mc-tip"><b>Details</b>The application&#x27;s definition and resources, or the details of the resource you clicked.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:95.75%;top:6.67%" data-n="8" aria-label="8. Application actions"><span>8</span><span class="mc-tip"><b>Application actions</b>Edit the application, add an environment, or delete the definition. Deleting keeps the resources.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Applications.</b> Your defined applications, with their environments, cost and alerts. Below them, load balancers that no application has claimed yet: click one to define an application on it.</li>
<li data-n="2"><b>New application.</b> Define an application that sits behind no load balancer, such as a back-end or management system.</li>
<li data-n="3"><b>Search.</b> Find an application or a load balancer by name.</li>
<li data-n="4"><b>Environments.</b> Switch between the application&#x27;s environments, such as Production and DR. Each environment&#x27;s menu adds entry points, app servers, a data tier, messaging or a tag rule.</li>
<li data-n="5"><b>Key figures.</b> Monthly cost (click for the breakdown by component), SLA this month (INFRA and APP against the target; click it for the SLA page) and recent changes for the selected environment.</li>
<li data-n="6"><b>The map.</b> How the application fits together: from its load balancers to the servers, databases and networks behind them. Click any resource for its details.</li>
<li data-n="7"><b>Details.</b> The application&#x27;s definition and resources, or the details of the resource you clicked.</li>
<li data-n="8"><b>Application actions.</b> Edit the application, add an environment, or delete the definition. Deleting keeps the resources.</li>
</ol>


## Watch it

<div class="mc-walk" data-interval="4200">
<div class="mc-walk-head"><span class="mc-walk-badge">▶ Watch</span><b>Define an application in four steps</b><button type="button" class="mc-walk-play" aria-label="Pause">Pause</button></div>
<div class="mc-walk-stage" style="aspect-ratio:1572/800">
<img class="no-zoom mc-walk-frame is-on" src="../../assets/shots/w-app-1.png" width="1572" height="800" alt="Step 1" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-app-2.png" width="1572" height="800" alt="Step 2" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-app-3.png" width="1572" height="800" alt="Step 3" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-app-4.png" width="1572" height="800" alt="Step 4" loading="lazy">
</div>
<ol class="mc-walk-steps">
<li class="is-on"><button type="button" data-i="0"><span class="mc-walk-n">1</span><span class="mc-walk-t">Click an <b>undefined application</b>: a load balancer that no application has claimed yet.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="1"><span class="mc-walk-n">2</span><span class="mc-walk-t">Choose <b>New application</b>, then give it a name, a description and an owner.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="2"><span class="mc-walk-n">3</span><span class="mc-walk-t">Pick the <b>environment</b>, with its criticality and classification.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="3"><span class="mc-walk-n">4</span><span class="mc-walk-t">Click <b>Save application</b>. Its name replaces <i>Undefined application</i> on the map.</span><span class="mc-walk-fill"></span></button></li>
</ol>
</div>


## Map an application behind a load balancer

<ol class="steps">
<li>Open <b>CMDB › Business Applications</b>.</li>
<li>Under <b>Undefined applications</b>, click the load balancer of your application. The <b>Define business application</b> form opens.</li>
<li>Choose <span class="ui">New application</span> (or <span class="ui">Associate with existing</span> to add it to one you have), then enter its name, description and owner.</li>
<li>Pick the environment, such as Production, with its criticality and classification, and click <span class="ui">Save application</span>.</li>
<li>Use the environment's menu to add entry points, app servers, a data tier, messaging or a tag rule.</li>
</ol>

## Define an application with no load balancer

<ol class="steps">
<li>Click <span class="ui">New</span> at the top of the list.</li>
<li>Name it, pick its environment, then add its servers and databases from the environment's menu.</li>
</ol>

## Add servers, a database or a tag rule to an environment

<ol class="steps">
<li>Open the application. Each environment has a pill at the top, with the number of resources in it.</li>
<li>Click the <b>⋮</b> on the environment's pill.</li>
<li>Choose <span class="ui">Add entry point</span>, <span class="ui">Add app servers</span>, <span class="ui">Add data tier</span> or <span class="ui">Add messaging</span>, and pick the resources.</li>
<li>Or choose <span class="ui">Tag rule</span>: every resource with that tag joins the environment, including ones discovered later.</li>
</ol>
<p>Click <b>All</b> to see every environment of the application together.</p>

<figure class="mc-shot" markdown>
![The menu of an environment.](../assets/shots/app-env-menu.png){ width="766" loading="lazy" }
<figcaption>The menu of an environment.</figcaption>
</figure>

## See what an application costs

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the application and pick an environment.</li>
<li>Click the <b>Cost / month</b> tile (it says <i>click to break down</i>).</li>
<li>The panel lists the cost by kind of resource, such as servers, containers and volumes, and each resource in it.</li>
</ol>
<p>The figure is a list-price estimate, compared with the last 30 days.</p>
</div>
<figure class="mc-shot" markdown>
![The cost of one environment, by kind of resource.](../assets/shots/app-cost-breakdown.png){ width="420" loading="lazy" }
<figcaption>The cost of one environment, by kind of resource.</figcaption>
</figure>
</div>

## Take a resource out of an application

<ol class="steps">
<li>Select the resource on the graph. Its details open in the side panel.</li>
<li>Remove it from the application there, or <span class="ui">Un-claim</span> an entry point.</li>
<li>To drop a whole environment, use <span class="ui">Remove environment</span> in its menu. The resources stay in the inventory.</li>
</ol>

!!! note "Deleting an application"
    Deleting an application removes the definition only. The resources stay in your cloud and in the inventory.
