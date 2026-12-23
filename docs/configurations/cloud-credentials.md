---
title: "Cloud credentials"
description: "The credentials discovery uses to read a cloud account. Secret material is kept in a vault and is never shown."
---

<div class="mc-banner ch-configurations" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cfg-credentials.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-key-outline:</span> Chapter 7 · Configurations</span>

# Cloud credentials

<p class="mc-lead">The credentials discovery uses to read a cloud account. Secret material is kept in a vault and is never shown.</p>
<span class="mc-path">Menu › Configurations › Cloud Accounts › Credential</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cfg-credentials.png" width="980" alt="The Cloud credentials page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:3.74%;top:16.43%" data-n="1" aria-label="1. Credentials"><span>1</span><span class="mc-tip"><b>Credentials</b>Every credential of the organization, with its account and status. Search, and select one to see its details.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:83.39%;top:10.85%" data-n="2" aria-label="2. Add a credential"><span>2</span><span class="mc-tip"><b>Add a credential</b>Add another credential to this cloud account.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:29.59%;top:16.43%" data-n="3" aria-label="3. Details"><span>3</span><span class="mc-tip"><b>Details</b>Test the credential against the cloud, make it the account&#x27;s default, or rotate it when the key changes.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:29.59%;top:79.53%" data-n="4" aria-label="4. Revoke"><span>4</span><span class="mc-tip"><b>Revoke</b>Revoking stops discovery for the account until it has a valid credential again. The account and its assets stay.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Credentials.</b> Every credential of the organization, with its account and status. Search, and select one to see its details.</li>
<li data-n="2"><b>Add a credential.</b> Add another credential to this cloud account.</li>
<li data-n="3"><b>Details.</b> Test the credential against the cloud, make it the account&#x27;s default, or rotate it when the key changes.</li>
<li data-n="4"><b>Revoke.</b> Revoking stops discovery for the account until it has a valid credential again. The account and its assets stay.</li>
</ol>


## Rotate a credential when its key changes

<ol class="steps">
<li>Open the account under <b>Configurations › Cloud Accounts</b> and go to its credential.</li>
<li>Select the credential.</li>
<li>Test it against the cloud, or rotate it to enter the new key. You can also make it the account's default.</li>
</ol>

!!! warning "Revoking"
    Revoking stops discovery for the account until it has a valid credential again. The account and its assets stay.
