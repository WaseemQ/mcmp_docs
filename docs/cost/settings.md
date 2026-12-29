---
title: "Cost settings"
description: "Tune when a cost change counts as an anomaly, and when a resource is raised as a saving recommendation."
---

<div class="mc-banner ch-cost" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-cost-settings.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-tune:</span> Chapter 5 · Cost</span>

# Cost settings

<p class="mc-lead">Tune when a cost change counts as an anomaly, and when a resource is raised as a saving recommendation. Administrators can change these settings; everyone else can read them.</p>
<span class="mc-path">Menu › Cost › Settings</span>
</div>

## The page at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-cost-settings.png" width="980" alt="The Cost settings page, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:20.07%;top:10.09%" data-n="1" aria-label="1. Anomaly thresholds"><span>1</span><span class="mc-tip"><b>Anomaly thresholds</b>How big a change, in percent and dollars, and over how many days, before it shows as an anomaly.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.07%;top:33.41%" data-n="2" aria-label="2. Disaster-recovery resources"><span>2</span><span class="mc-tip"><b>Disaster-recovery resources</b>Choose whether disaster-recovery resources, which sit idle on purpose, are included in recommendations and savings.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.07%;top:42.50%" data-n="3" aria-label="3. Cloud comparison"><span>3</span><span class="mc-tip"><b>Cloud comparison</b>How small a price difference on Cost › Comparison reads as about the same.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.07%;top:50.05%" data-n="4" aria-label="4. Save settings"><span>4</span><span class="mc-tip"><b>Save settings</b>Save the three cards above. Anomalies and savings refresh straight away.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:32.99%;top:50.05%" data-n="5" aria-label="5. Reset to defaults"><span>5</span><span class="mc-tip"><b>Reset to defaults</b>Put the defaults back in the three cards above. Nothing changes until you save.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:20.07%;top:52.76%" data-n="6" aria-label="6. Recommendation rules"><span>6</span><span class="mc-tip"><b>Recommendation rules</b>When a resource is raised as a saving: limits for idle and oversized servers, how long a server is stopped or a volume unattached, backup age, how long logs are kept, the smallest saving worth showing, and which kinds of recommendation you want.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:21.85%;top:62.14%" data-n="7" aria-label="7. Applies to"><span>7</span><span class="mc-tip"><b>Applies to</b>The whole organization, or one environment. The number in brackets is how many values that scope changes.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:23.30%;top:69.74%" data-n="8" aria-label="8. A value"><span>8</span><span class="mc-tip"><b>A value</b>Each value says what it overrides, or what it inherits and from where. Leave it empty to inherit.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:21.51%;top:95.69%" data-n="9" aria-label="9. Reset to inherited"><span>9</span><span class="mc-tip"><b>Reset to inherited</b>Clear every value of the scope shown, so it inherits again. Nothing changes until you save the rules.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:40.99%;top:95.69%" data-n="10" aria-label="10. Undo last save"><span>10</span><span class="mc-tip"><b>Undo last save</b>Take back the last save of the scope shown, one save at a time, newest first.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:69.67%;top:95.69%" data-n="11" aria-label="11. Save rules"><span>11</span><span class="mc-tip"><b>Save rules</b>Save the rules of the scope shown. Recommendations are worked out again straight away.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Anomaly thresholds.</b> How big a change, in percent and dollars, and over how many days, before it shows as an anomaly.</li>
<li data-n="2"><b>Disaster-recovery resources.</b> Choose whether disaster-recovery resources, which sit idle on purpose, are included in recommendations and savings.</li>
<li data-n="3"><b>Cloud comparison.</b> How small a price difference on Cost › Comparison reads as about the same.</li>
<li data-n="4"><b>Save settings.</b> Save the three cards above. Anomalies and savings refresh straight away.</li>
<li data-n="5"><b>Reset to defaults.</b> Put the defaults back in the three cards above. Nothing changes until you save.</li>
<li data-n="6"><b>Recommendation rules.</b> When a resource is raised as a saving: limits for idle and oversized servers, how long a server is stopped or a volume unattached, backup age, how long logs are kept, the smallest saving worth showing, and which kinds of recommendation you want.</li>
<li data-n="7"><b>Applies to.</b> The whole organization, or one environment. The number in brackets is how many values that scope changes.</li>
<li data-n="8"><b>A value.</b> Each value says what it overrides, or what it inherits and from where. Leave it empty to inherit.</li>
<li data-n="9"><b>Reset to inherited.</b> Clear every value of the scope shown, so it inherits again. Nothing changes until you save the rules.</li>
<li data-n="10"><b>Undo last save.</b> Take back the last save of the scope shown, one save at a time, newest first.</li>
<li data-n="11"><b>Save rules.</b> Save the rules of the scope shown. Recommendations are worked out again straight away.</li>
</ol>


## Change when a cost move is an anomaly

<ol class="steps">
<li>Open <b>Cost › Settings</b>.</li>
<li>Set the percentage, the minimum amount in dollars and the number of days.</li>
<li>Click <span class="ui">Save</span>. Anomalies and savings refresh straight away.</li>
</ol>

!!! tip "Back to the defaults"
    <span class="ui">Reset</span> puts the defaults back in the form. Nothing changes until you save.

## Raise fewer or more recommendations

<ol class="steps">
<li>Open <b>Cost › Settings</b> and go to <b>Recommendation rules</b>.</li>
<li>Under <b>Applies to</b>, keep <b>Whole organization</b>, or pick one environment, such as Development.</li>
<li>Open a group and change the values you want. For example, raise <b>Minimum saving to show</b> to hide small savings, or switch off <b>Raise stopped server recommendations</b>.</li>
<li>Click <span class="ui">Save rules</span>. Recommendations are worked out again straight away, and Cost › Recommendations shows the new list.</li>
</ol>

The groups are General, Server measurements, Idle servers, Right-size servers, Stopped servers, Unattached volumes, Old full backups, Backups of deleted volumes, Log retention and Log Analytics. Each number shows its range and unit. Values that must fit together are checked before saving. For example, the idle CPU limit cannot be above the right-size CPU limit.

!!! info "Which value a resource uses"
    A resource uses its environment's value. If the environment has none, it uses the organization's value. If the organization has none, it uses the default. A resource's environment comes from the business application environment it is in. Outside an application, it comes from its compartment or project name, then its own name. Production comes first when a resource is in more than one environment.

## Choose how long logs should be kept

<ol class="steps">
<li>Under <b>Recommendation rules</b>, pick the scope and open <b>Log retention</b>.</li>
<li>Change the values you need:
<ul>
<li><b>Keep logs online for</b>: 30, 60, 90, 120 or 150 days. Logs kept longer are raised. The default is 30.</li>
<li><b>Count the cost of an archive copy</b>: takes the price of an Archive Storage copy off the saving. A log that Object Storage already keeps long enough does not count a second copy. Turn it off when your SIEM already keeps the logs.</li>
<li><b>Minimum saving per log</b>: logs that save less than this a month are not raised. The default is $5.</li>
</ul></li>
<li>Click <span class="ui">Save rules</span>.</li>
</ol>

If your policy asks for 90 days online in Production, for example, set 90 for that environment and keep 30 for the rest.

The <b>Log Analytics</b> group sets up to how many 300 GB units the platform asks whether it is still needed. The default is 1.

## Change what counts as about the same in a comparison

<ol class="steps">
<li>Open <b>Cost › Settings</b> and go to <b>Cloud comparison</b>.</li>
<li>Set <b>About the same within</b>, from 0 to 50%. The default is 5%.</li>
<li>Click <span class="ui">Save</span>. Cost › Comparison and the Overview card use it straight away: a difference within it reads "About the same".</li>
</ol>

## Take back a save

<ol class="steps">
<li>Pick the same scope under <b>Applies to</b>.</li>
<li>Click <span class="ui">Undo last save</span>. Hover over it first to see who saved, when, and which values changed.</li>
<li>Check each value now and after undo in the window that opens, then confirm. Recommendations are worked out again.</li>
</ol>

!!! tip "Undo or reset"
    <span class="ui">Undo last save</span> takes back only the last save, so an earlier good save stays. Click it again to go one more save back. <span class="ui">Reset to inherited</span> clears every value of the scope. Click <span class="ui">Save rules</span> afterwards to keep the reset.
