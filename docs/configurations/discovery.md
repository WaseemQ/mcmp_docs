---
title: "Discovery"
description: "Discovery reads your cloud accounts and updates the inventory, costs and change history. It runs on a schedule, and you can run it yourself."
---

<div class="mc-banner ch-configurations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cfg-discovery.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-radar:</span> Chapter 7 · Configurations</span>

# Discovery

<p class="mc-lead">Discovery reads your cloud accounts and updates the inventory, costs and change history. It runs on a schedule, and you can run it yourself.</p>
<span class="mc-path">Menu › Configurations › Discovery</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cfg-discovery.png" width="980" alt="The Discovery page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:9.54%" data-n="1" aria-label="1. Schedule"><span>1</span><span class="mc-tip"><b>Schedule</b>How many accounts are scanned automatically and when the last scan ran.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:12.72%" data-n="2" aria-label="2. Run it now"><span>2</span><span class="mc-tip"><b>Run it now</b>Scan one account now with its stored credential, step by step.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.78%;top:17.65%" data-n="3" aria-label="3. Steps"><span>3</span><span class="mc-tip"><b>Steps</b>Go back to any step you have already done.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.72%;top:39.52%" data-n="4" aria-label="4. Run log"><span>4</span><span class="mc-tip"><b>Run log</b>Every run, manual and scheduled. Expand one to see what it found and changed, or run it again.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.78%;top:44.45%" data-n="5" aria-label="5. Find a run"><span>5</span><span class="mc-tip"><b>Find a run</b>Search by account, run, region or error, and filter by account, provider, status or trigger.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:82.79%;top:40.61%" data-n="6" aria-label="6. Export"><span>6</span><span class="mc-tip"><b>Export</b>Download the runs shown as CSV.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:88.17%;top:6.58%" data-n="7" aria-label="7. Refresh"><span>7</span><span class="mc-tip"><b>Refresh</b>Reload accounts, credentials and runs.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Schedule.</b> How many accounts are scanned automatically and when the last scan ran.</li>
<li data-n="2"><b>Run it now.</b> Scan one account now with its stored credential, step by step.</li>
<li data-n="3"><b>Steps.</b> Go back to any step you have already done.</li>
<li data-n="4"><b>Run log.</b> Every run, manual and scheduled. Expand one to see what it found and changed, or run it again.</li>
<li data-n="5"><b>Find a run.</b> Search by account, run, region or error, and filter by account, provider, status or trigger.</li>
<li data-n="6"><b>Export.</b> Download the runs shown as CSV.</li>
<li data-n="7"><b>Refresh.</b> Reload accounts, credentials and runs.</li>
</ol>


## Watch it

<div class="mc-walk" data-interval="4200">
<div class="mc-walk-head"><span class="mc-walk-badge">▶ Watch</span><b>Run discovery in four steps</b><button type="button" class="mc-walk-play" aria-label="Pause">Pause</button></div>
<div class="mc-walk-stage" style="aspect-ratio:1180/800">
<img class="no-zoom mc-walk-frame is-on" src="../../assets/shots/w-discovery-1.png" width="1180" height="800" alt="Step 1" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-discovery-2.png" width="1180" height="800" alt="Step 2" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-discovery-3.png" width="1180" height="800" alt="Step 3" loading="lazy">
<img class="no-zoom mc-walk-frame" src="../../assets/shots/w-discovery-4.png" width="1180" height="800" alt="Step 4" loading="lazy">
</div>
<ol class="mc-walk-steps">
<li class="is-on"><button type="button" data-i="0"><span class="mc-walk-n">1</span><span class="mc-walk-t">Open <b>Configurations › Discovery</b>. A manual run takes three steps.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="1"><span class="mc-walk-n">2</span><span class="mc-walk-t"><b>Source</b>: pick an active credential. Its cloud account fills in.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="2"><span class="mc-walk-n">3</span><span class="mc-walk-t"><b>Scope</b>: keep the account's regions, and pick the families of resources to scan.</span><span class="mc-walk-fill"></span></button></li>
<li><button type="button" data-i="3"><span class="mc-walk-n">4</span><span class="mc-walk-t"><b>Review and run</b>: check what will be scanned, then click <b>Run discovery</b>.</span><span class="mc-walk-fill"></span></button></li>
</ol>
</div>


## Run discovery now

<ol class="steps">
<li>Open <b>Configurations › Discovery</b> and click <span class="ui">Run discovery manually</span>.</li>
<li><b>1 Source</b>: pick the credential and the cloud account. Only active credentials are listed.</li>
<li><b>2 Scope</b>: pick the regions and the families of resources to scan.</li>
<li><b>3 Review and run</b>: check what will be scanned, then run it. Progress shows below, and the run appears in the run log.</li>
</ol>


<figure class="mc-shot" markdown>
![Run discovery manually: three steps.](../assets/shots/discovery-wizard.png){ width="1122" loading="lazy" }
<figcaption>Run discovery manually: three steps.</figcaption>
</figure>

## Read what a run found

<ol class="steps">
<li>In the run log, filter by account, provider, status or trigger (scheduled or manual).</li>
<li>Click a run to expand it.</li>
<li><b>Request</b> shows what was asked for. <b>Outcome</b> shows how many resources were found and how many changed. <b>After the scan</b> shows the follow-up work, such as the CMDB graph and cost.</li>
<li>Click <span class="ui">Re-run with this scope</span> to run the same scan again.</li>
</ol>


<figure class="mc-shot" markdown>
![An expanded run: what was asked, what was found and how long each part took.](../assets/shots/discovery-run.png){ width="1106" loading="lazy" }
<figcaption>An expanded run: what was asked, what was found and how long each part took.</figcaption>
</figure>

## Share the run history

<ol class="steps">
<li>Set the filters you want.</li>
<li>Click <span class="ui">Export runs</span> to download them as a CSV file.</li>
</ol>

!!! tip "The first run"
    The first run of a new account can take several minutes. Later runs are faster.
