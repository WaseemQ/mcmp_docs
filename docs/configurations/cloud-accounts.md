---
title: "Cloud accounts"
description: "The cloud accounts MultiCloud Console reads. Each one needs a read-only credential and the regions to scan."
---

<div class="mc-banner ch-configurations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cfg-cloud-accounts.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-cloud-outline:</span> Chapter 7 · Configurations</span>

# Cloud accounts

<p class="mc-lead">The cloud accounts MultiCloud Console reads. Each one needs a read-only credential and the regions to scan.</p>
<span class="mc-path">Menu › Configurations › Cloud Accounts</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cfg-cloud-accounts.png" width="980" alt="The Cloud accounts page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-l" style="left:78.37%;top:6.18%" data-n="1" aria-label="1. Add cloud account"><span>1</span><span class="mc-tip"><b>Add cloud account</b>Connect an AWS, Azure, Google Cloud or Oracle account. A guided setup asks for the account, a read-only credential and the regions.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:5.00%;top:15.68%" data-n="2" aria-label="2. Status"><span>2</span><span class="mc-tip"><b>Status</b>How many accounts you have, how many are active and how many need attention.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:5.00%;top:13.50%" data-n="3" aria-label="3. Search"><span>3</span><span class="mc-tip"><b>Search</b>Find an account by name, id or provider.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:3.27%;top:9.35%" data-n="4" aria-label="4. Accounts"><span>4</span><span class="mc-tip"><b>Accounts</b>Pick an account to see and change its settings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:34.29%;top:9.35%" data-n="5" aria-label="5. Account details"><span>5</span><span class="mc-tip"><b>Account details</b>Rename the account and see its provider, id, status and when it was last checked.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:34.29%;top:74.04%" data-n="6" aria-label="6. Credential"><span>6</span><span class="mc-tip"><b>Credential</b>Add, test, rotate or revoke the read-only credential. Without one, discovery cannot scan the account.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:34.29%;top:41.05%" data-n="7" aria-label="7. Regions"><span>7</span><span class="mc-tip"><b>Regions</b>Choose which regions each scan covers, then save.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Add cloud account.</b> Connect an AWS, Azure, Google Cloud or Oracle account. A guided setup asks for the account, a read-only credential and the regions.</li>
<li data-n="2"><b>Status.</b> How many accounts you have, how many are active and how many need attention.</li>
<li data-n="3"><b>Search.</b> Find an account by name, id or provider.</li>
<li data-n="4"><b>Accounts.</b> Pick an account to see and change its settings.</li>
<li data-n="5"><b>Account details.</b> Rename the account and see its provider, id, status and when it was last checked.</li>
<li data-n="6"><b>Credential.</b> Add, test, rotate or revoke the read-only credential. Without one, discovery cannot scan the account.</li>
<li data-n="7"><b>Regions.</b> Choose which regions each scan covers, then save.</li>
</ol>


## Connect a cloud account

<ol class="steps">
<li>Click <span class="ui">Add cloud account</span>.</li>
<li>Pick the provider: AWS, Azure, Google Cloud or Oracle Cloud.</li>
<li>Enter the account details and a read-only credential, then choose the regions to scan.</li>
<li>Finish the wizard, then run discovery (see <a href="../discovery/">Discovery</a>) to fill the inventory.</li>
</ol>

<figure class="mc-shot" markdown>
![The first step of the Add cloud account wizard.](../assets/shots/add-account.png){ width="980" loading="lazy" }
<figcaption>The first step of the Add cloud account wizard.</figcaption>
</figure>

!!! note "Read-only access"
    MultiCloud Console only reads your cloud. The credential it asks for needs read permissions only.
