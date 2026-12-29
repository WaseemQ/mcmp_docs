---
title: "Cost recommendations"
description: "Ways to save: idle or oversized servers, unattached volumes, old backups, logs kept too long and more, with the estimated saving for each."
---

<div class="mc-banner ch-cost" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cost-recommendations.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-piggy-bank-outline:</span> Chapter 5 · Cost</span>

# Cost recommendations

<p class="mc-lead">Ways to save: idle or oversized servers, unattached volumes, old backups, logs kept too long and more, with the estimated saving for each.</p>
<span class="mc-path">Menu › Cost › Recommendations</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cost-recommendations.png" width="980" alt="The Cost recommendations page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:14.45%" data-n="1" aria-label="1. Recommendations and History"><span>1</span><span class="mc-tip"><b>Recommendations and History</b>Switch between what you could save and what you have saved.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:18.38%" data-n="2" aria-label="2. Business application"><span>2</span><span class="mc-tip"><b>Business application</b>Show the savings of one business application, or of resources in none.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:24.23%" data-n="3" aria-label="3. Savings"><span>3</span><span class="mc-tip"><b>Savings</b>How many opportunities were found and what they could save each month and year.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:66.50%;top:34.30%" data-n="4" aria-label="4. Hidden by your rules"><span>4</span><span class="mc-tip"><b>Hidden by your rules</b>Recommendations your recommendation rules leave out, with what they would save under the default rules. Review the rules opens Cost › Settings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:22.50%;top:35.68%" data-n="5" aria-label="5. Dismissed"><span>5</span><span class="mc-tip"><b>Dismissed</b>How many recommendations people have dismissed. View lists them. The line shows only when there are some.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:37.14%" data-n="6" aria-label="6. By application"><span>6</span><span class="mc-tip"><b>By application</b>Savings per business application. Click one to filter the page to it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:52.24%" data-n="7" aria-label="7. Categories"><span>7</span><span class="mc-tip"><b>Categories</b>Open a category to list its resources, then a resource for why it was flagged and what to do.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:10.61%" data-n="8" aria-label="8. Export"><span>8</span><span class="mc-tip"><b>Export</b>Download the recommendations shown as PDF or Excel.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Recommendations and History.</b> Switch between what you could save and what you have saved.</li>
<li data-n="2"><b>Business application.</b> Show the savings of one business application, or of resources in none.</li>
<li data-n="3"><b>Savings.</b> How many opportunities were found and what they could save each month and year.</li>
<li data-n="4"><b>Hidden by your rules.</b> Recommendations your recommendation rules leave out, with what they would save under the default rules. Review the rules opens Cost › Settings.</li>
<li data-n="5"><b>Dismissed.</b> How many recommendations people have dismissed. View lists them. The line shows only when there are some.</li>
<li data-n="6"><b>By application.</b> Savings per business application. Click one to filter the page to it.</li>
<li data-n="7"><b>Categories.</b> Open a category to list its resources, then a resource for why it was flagged and what to do.</li>
<li data-n="8"><b>Export.</b> Download the recommendations shown as PDF or Excel.</li>
</ol>


## Find this month's biggest savings and share them

<ol class="steps">
<li>Open <b>Cost › Recommendations</b>.</li>
<li>Optional: pick a business application to see only its savings.</li>
<li>Open a category to list its resources, then a resource for why it was flagged and what to do.</li>
<li>Click <span class="ui">Export</span> and choose PDF or Excel.</li>
</ol>

## Find the resource in the cloud console

An opened recommendation shows the ID the cloud provider uses for the resource: the OCID on Oracle Cloud, the resource name on Google Cloud.

<ol class="steps">
<li>Open a category, then a resource.</li>
<li>Click <span class="ui">Copy</span> to copy the ID, or <span class="ui">Console</span> to open the resource in the provider's console. You need to be signed in there with access to that account.</li>
</ol>

Logs have an OCID to copy but no <span class="ui">Console</span> link. Log Analytics has no ID of its own.

Two categories also list the backups they are about, newest first. Each backup has its date, size, monthly cost and OCID, with its own copy button and <span class="ui">Console</span> link.

| Category | Backups listed |
| --- | --- |
| **Backups of deleted volumes** | Every backup of the volume. The ones to keep as a final copy are marked **Keep**. The volume itself is gone, so it has an OCID but no link. |
| **Old full backups** | The full backups older than the age limit in your recommendation rules. |

To take the list to a ticket or a script, click <span class="ui">Copy OCIDs to delete</span>. It copies one OCID per line and leaves out the backups marked <b>Keep</b>. When none are marked, the button reads <span class="ui">Copy all OCIDs</span>.

<figure class="mc-shot" markdown>
![A recommendation for a deleted volume, with its OCID and its four backups; the newest is marked Keep.](../assets/shots/cost-rec-backups.png){ width="820" loading="lazy" }
<figcaption>The backups of a deleted volume. The newest one is kept as a final copy.</figcaption>
</figure>

!!! warning "Deleting a backup cannot be undone"
    Check with the owner first that the data does not have to be kept. The platform never deletes anything itself.

## Keep fewer days of logs online

Oracle Cloud charges for logs by how much they hold, so a log kept for months costs several times more than one kept for 30 days. Two categories cover logs. Both are for Oracle Cloud only.

| Category | What it means |
| --- | --- |
| **Logs kept too long** | A log in OCI Logging that keeps more days than your rules allow, 30 by default. Move the older logs to cheaper storage and keep fewer days online. |
| **Log Analytics to review** | OCI Log Analytics is sold in units of 300 GB. On a single unit, keeping less data does not lower the bill, so the question is whether it is still needed. The recommendation names the connectors that send logs to it. The platform cannot see who uses it, or other sources such as agents. |

To follow a **Logs kept too long** recommendation:

<ol class="steps">
<li>Open <b>Logs kept too long</b>, then a log. It shows how many days it keeps, how much it holds, what it costs and where it is already sent.</li>
<li>Check how long your audit and compliance rules say this log must be kept.</li>
<li>Follow the recommended action, which depends on where the log is already sent (see the table below). If no copy exists, copy the log to Object Storage in the Archive tier, or to your SIEM (security monitoring system). In Oracle Cloud, a Connector Hub connector can do this. A new connector may not copy the logs already stored, so check that the older days are there too.</li>
<li>Once the older logs are safe, lower the log's retention in OCI Logging to the suggested number of days.</li>
</ol>

<figure class="mc-shot" markdown>
![A recommendation to lower a log's retention from 90 to 30 days, with the reasons, where the log is already sent, the recommended action and the log's OCID.](../assets/shots/cost-rec-logs.png){ width="820" loading="lazy" }
<figcaption>A log that keeps 90 days and is already sent to a stream. The cost of the archive copy is already taken off the saving.</figcaption>
</figure>

The platform reads the Connector Hub connectors in Oracle Cloud to see where each log is already sent:

| The log is sent to | What to do | Cost of an archive copy |
| --- | --- | --- |
| **A stream**, often read by a SIEM | Confirm that your SIEM stores these logs, and for how long. The platform cannot see this. | Taken off the saving |
| **Object Storage** | Check that the older logs are there and are kept long enough. | Not taken off, unless the copies are deleted sooner than the log itself |
| **Log Analytics or another destination** | Make sure a copy goes to Object Storage or your SIEM. | Taken off the saving |
| **Nowhere, only in part, or not known** | Copy the log first. | Taken off the saving |

!!! warning "Copy first, then lower the retention"
    Logs older than the new retention are deleted and cannot be brought back. The platform never changes a log or its retention itself.

!!! note "Reading archived logs"
    Logs in the Archive tier must be restored before they can be read. If you search old logs often, standard Object Storage is easier to use but costs about ten times more than the Archive tier.

The number of days, the archive copy and the smallest saving per log can be changed under [Cost › Settings](settings.md#choose-how-long-logs-should-be-kept).

## Dismiss a recommendation

Dismiss a recommendation you do not plan to follow. It leaves the list and the savings totals for everyone in the organization.

<ol class="steps">
<li>Open its category and find the resource.</li>
<li>Click <span class="ui">Dismiss</span> and choose for how long.
<ul>
<li><b>Dismiss for now</b> hides it until the next daily full discovery of its cloud account. If it still applies then, it comes back.</li>
<li><b>Dismiss permanently</b> hides it until an administrator undoes it. You can add a reason.</li>
</ul></li>
</ol>

<figure class="mc-shot" markdown>
![The Dismiss menu of a recommendation, with Dismiss for now and Dismiss permanently.](../assets/shots/cost-dismiss-menu.png){ width="640" loading="lazy" }
<figcaption>The Dismiss menu of an oversized server.</figcaption>
</figure>

!!! note "Who can dismiss"
    Operators can dismiss for now. Administrators and owners can also dismiss permanently. Viewers and auditors see the dismissed list, but cannot change it.

## See what was dismissed, and undo it

<ol class="steps">
<li>Under the totals, click <span class="ui">View</span> next to the number of dismissed recommendations.</li>
<li>Each one is marked <b>For now</b> or <b>Permanent</b>, with what it would save, who dismissed it, when, and the reason if one was given.</li>
<li>Click <span class="ui">Undo</span> to bring one back. It returns to the list if it still applies.</li>
</ol>

<figure class="mc-shot" markdown>
![The dismissed recommendations panel with one For now and one Permanent entry, each with an Undo button.](../assets/shots/cost-dismissed.png){ width="480" loading="lazy" }
<figcaption>Undo is shown only for the ones you are allowed to bring back.</figcaption>
</figure>

## See what you really saved

The <b>History</b> tab lists the recommendations that were applied. After each discovery, the platform compares every recommended resource with how it was when it was recommended, so there is nothing to mark as done.

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/cost-history.png" width="980" alt="The History tab of Cost recommendations, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:21.94%" data-n="1" aria-label="1. History"><span>1</span><span class="mc-tip"><b>History</b>The recommendations that were applied, and what they saved.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:27.90%" data-n="2" aria-label="2. Totals"><span>2</span><span class="mc-tip"><b>Totals</b>Saved since 1 January, what is being saved each month now, and how many recommendations were applied. The part on disaster-recovery resources is shown under the amounts.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:39.89%" data-n="3" aria-label="3. Applied recommendations"><span>3</span><span class="mc-tip"><b>Applied recommendations</b>What was expected, what is saved now and what was saved this year. Click a resource for what changed, when, and its cost before and after.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:9.18%;top:16.10%" data-n="4" aria-label="4. Export"><span>4</span><span class="mc-tip"><b>Export</b>Download the actual savings report as PDF or Excel. Shown once something has been applied.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>History.</b> The recommendations that were applied, and what they saved.</li>
<li data-n="2"><b>Totals.</b> Saved since 1 January, what is being saved each month now, and how many recommendations were applied. The part on disaster-recovery resources is shown under the amounts.</li>
<li data-n="3"><b>Applied recommendations.</b> What was expected, what is saved now and what was saved this year. Click a resource for what changed, when, and its cost before and after.</li>
<li data-n="4"><b>Export.</b> Download the actual savings report as PDF or Excel. Shown once something has been applied.</li>
</ol>

| Tag | What it means |
| --- | --- |
| **Applied as recommended** | The change that was recommended was made: for example the server was resized to the suggested size, the volume was deleted, or the log's retention was lowered to the suggested days. |
| **Partially applied** | Only part of it was done: for example the server was made smaller, but not as small as suggested, some of the old backups were deleted, or a log's retention was lowered but not to the suggested days. |
| **Reverted** | The resource went back to how it was. It stopped saving; what it saved until then still counts. |
| **Ended** | Nothing more to save, for example because the deleted backups would have expired by now. |
| **DR** | A disaster-recovery resource. |
| **Rules changed since** | The recommendation rules changed between the recommendation and the change to the resource. |

!!! note "What counts as a saving"
    Only a change to the resource itself counts. A recommendation that disappears because you changed the rules, dismissed it, or prices moved is not a saving. The cost before and after is worked out at the same estimated prices. Kubernetes nodes are not included, and neither are changes made before the platform started recording; the date is under the list.

## Report the savings

<ol class="steps">
<li>Open the <b>History</b> tab.</li>
<li>Click <span class="ui">Export</span> and choose PDF or Excel.</li>
</ol>

The report covers the whole organization: the savings of the current year and per month, by category and by business application, and every applied recommendation with its cost before and after. The export on the <b>Recommendations</b> tab lists what you could still save, and also shows this year's actual savings when no business application is picked.

## Good to know

!!! note "Disaster-recovery resources"
    Standby resources for disaster recovery sit idle on purpose, so they are left out by default. Include them under Cost › Settings.

!!! note "Hidden by your recommendation rules"
    Administrators can change when a resource is raised, for the whole organization or one environment, under Cost › Settings › Recommendation rules. When the rules leave recommendations out, a line under the totals says how many, and what they would save each month with the default rules. It counts the whole organization, whatever business application is picked. Click <span class="ui">Review the rules</span> to open the settings.

!!! note "One resource at a time"
    When you come from a server, volume or log in the [Inventory](../inventory.md), the page lists only its recommendations and, for a server, those of its disks. The totals and the export follow. Click <span class="ui">Show all</span> to go back to the whole organization.
