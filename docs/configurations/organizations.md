---
title: "Organizations"
description: "Each organization has its own cloud accounts, resources, users and settings."
---

<div class="mc-banner ch-configurations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cfg-organizations.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-domain:</span> Chapter 7 · Configurations</span>

# Organizations

<p class="mc-lead">Each organization has its own cloud accounts, resources, users and settings.</p>
<span class="mc-path">Menu › Configurations › Organizations</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cfg-organizations.png" width="980" alt="The Organizations page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-l" style="left:81.97%;top:9.69%" data-n="1" aria-label="1. Add organization"><span>1</span><span class="mc-tip"><b>Add organization</b>Create another organization. You switch to it once it is made.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:14.67%" data-n="2" aria-label="2. Your organizations"><span>2</span><span class="mc-tip"><b>Your organizations</b>Click one to select it; the whole app switches to it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:29.59%;top:14.67%" data-n="3" aria-label="3. Details"><span>3</span><span class="mc-tip"><b>Details</b>Change the organization&#x27;s name and short name.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:84.26%;top:39.2%" data-n="4" aria-label="4. Save"><span>4</span><span class="mc-tip"><b>Save</b>Save the new name.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:29.59%;top:44.85%" data-n="5" aria-label="5. AI processing"><span>5</span><span class="mc-tip"><b>AI processing</b>Whether the automatic AI steps ran after discovery. The small button at the top right checks again.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:29.59%;top:81.78%" data-n="6" aria-label="6. Danger zone"><span>6</span><span class="mc-tip"><b>Danger zone</b>Delete the organization and everything in it. This cannot be undone.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Add organization.</b> Create another organization. You switch to it once it is made.</li>
<li data-n="2"><b>Your organizations.</b> Click one to select it; the whole app switches to it.</li>
<li data-n="3"><b>Details.</b> Change the organization&#x27;s name and short name.</li>
<li data-n="4"><b>Save.</b> Save the new name.</li>
<li data-n="5"><b>AI processing.</b> Whether the automatic AI steps ran after discovery. The small button at the top right checks again.</li>
<li data-n="6"><b>Danger zone.</b> Delete the organization and everything in it. This cannot be undone.</li>
</ol>


## Check that AI processing ran

After each discovery run, the platform scores the new changes, refreshes the AI assistant's search index, and works out capacity forecasts, server utilization and cost advice by itself. The **AI processing** card shows whether each of these steps is up to date for the selected organization. Everyone in the organization can see it.

- A green dot means the step is up to date.
- **Behind** or **Not run yet** usually catches up after the next discovery run, with nothing to do. If **Discovery** itself is behind, check the cloud account's credential and the discovery schedule.
- **Failed** shows the error under the step. If it is still there after the next discovery run, tell your platform administrator.
- A new organization reads **Waiting for the first discovery run.**

The small button at the top right of the card checks again. It only reads the status; it does not start anything.

## Create another organization

<ol class="steps">
<li>Click <span class="ui">Add organization</span>.</li>
<li>Enter its name and short name, and save. The console switches to it once it is made.</li>
</ol>

!!! warning "Deleting an organization"
    Deleting an organization removes everything in it and cannot be undone.
