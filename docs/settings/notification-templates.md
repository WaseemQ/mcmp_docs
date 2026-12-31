---
title: "Notification templates"
description: "Change what the compliance summary email looks like and says, with a live preview of your own data."
---

<div class="mc-banner ch-settings" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../../assets/shots/p-notification-template-builder.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-view-quilt-outline:</span> Chapter 8 · Settings</span>

# Notification templates

<p class="mc-lead">Change what the compliance summary email looks like and says, with a live preview of your own data.</p>
<span class="mc-path">Menu › Settings › Notifications › Templates</span>
</div>

A template decides which parts an email has, in what order, and what its texts say. Each organization has its own templates. Administrators make and change them; everyone else can see and preview them.

!!! note "Which emails have templates"
    Only the **compliance summary** for now. Change reports and alerts keep their fixed layout.

## The builder at a glance

<figure class="mc-shot mc-hot">
<div class="mc-hotwrap" style="max-width:980px"><img class="no-zoom" src="../../assets/shots/p-notification-template-builder.png" width="980" alt="The template builder, with numbered hotspots" loading="lazy">
<button type="button" class="mc-hotdot tip-r" style="left:6.44%;top:8.16%" data-n="1" aria-label="1. Name"><span>1</span><span class="mc-tip"><b>Name</b>The name people see in the notification form. The email itself does not show it.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.03%;top:13.47%" data-n="2" aria-label="2. Subject"><span>2</span><span class="mc-tip"><b>Subject</b>The subject line, with fields. The line under it shows how it will read.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:2.03%;top:23.47%" data-n="3" aria-label="3. Blocks"><span>3</span><span class="mc-tip"><b>Blocks</b>The parts of the email, in order. Choose one to move, duplicate or remove it. Add a block is further down.</span></button>
<button type="button" class="mc-hotdot tip-r" style="left:24.58%;top:23.47%" data-n="4" aria-label="4. The email"><span>4</span><span class="mc-tip"><b>The email</b>Drawn with your own data a moment after each change. Click a part of it to choose its block.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:73.39%;top:23.47%" data-n="5" aria-label="5. Settings"><span>5</span><span class="mc-tip"><b>Settings</b>What you can change in the chosen block.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:74.83%;top:48.62%" data-n="6" aria-label="6. Insert a field"><span>6</span><span class="mc-tip"><b>Insert a field</b>Puts a value such as the score into the text box you used last.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:65.39%;top:8.27%" data-n="7" aria-label="7. Desktop or phone"><span>7</span><span class="mc-tip"><b>Desktop or phone</b>How the email looks on a wide screen or on a phone.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:79.35%;top:8.37%" data-n="8" aria-label="8. Send test to me"><span>8</span><span class="mc-tip"><b>Send test to me</b>Emails the template as it is on the screen to you only, saved or not.</span></button>
<button type="button" class="mc-hotdot tip-l" style="left:91.69%;top:8.37%" data-n="9" aria-label="9. Save"><span>9</span><span class="mc-tip"><b>Save</b>The next email of every notification that uses the template has the change.</span></button>
</div>
<figcaption>Hover or tap a number to see what it does.</figcaption>
</figure>

<ol class="legend mc-hotlegend">
<li data-n="1"><b>Name.</b> The name people see in the notification form. The email itself does not show it.</li>
<li data-n="2"><b>Subject.</b> The subject line, with fields. The line under it shows how it will read.</li>
<li data-n="3"><b>Blocks.</b> The parts of the email, in order. Choose one to move, duplicate or remove it. Add a block is further down.</li>
<li data-n="4"><b>The email.</b> Drawn with your own data a moment after each change. Click a part of it to choose its block.</li>
<li data-n="5"><b>Settings.</b> What you can change in the chosen block.</li>
<li data-n="6"><b>Insert a field.</b> Puts a value such as the score into the text box you used last.</li>
<li data-n="7"><b>Desktop or phone.</b> How the email looks on a wide screen or on a phone.</li>
<li data-n="8"><b>Send test to me.</b> Emails the template as it is on the screen to you only, saved or not.</li>
<li data-n="9"><b>Save.</b> The next email of every notification that uses the template has the change.</li>
</ol>

## Make your own template

The ready template is locked, so you start from a copy.

<ol class="steps">
<li>Open <b>Settings › Notifications</b> and choose the <span class="ui">Templates</span> tab.</li>
<li>Click <span class="ui">Copy</span> beside the ready template, or <span class="ui">New template</span>.</li>
<li>Give it a name and change the subject if you want.</li>
<li>Click a part of the email, or choose its block on the left, and change it on the right.</li>
<li>Click <span class="ui">Send test to me</span> and read the email in your own mailbox.</li>
<li>Click <span class="ui">Save</span>, then <a href="#use-a-template">choose where it is used</a>.</li>
</ol>

<span class="ui">Undo</span> goes back one change at a time. If you leave with changes that are not saved, the page asks first.

## Choose the blocks

| Block | What it shows |
| --- | --- |
| **Heading** | A title and a line under it. |
| **Text** | A paragraph of your own, with fields. |
| **Score** | The compliance score. You can also show the score of the period before. |
| **Numbers** | How many findings were fixed, started to fail, are waived and are failing now. Choose which. |
| **Groups and controls** | The score of each group, before and now. You can add the controls of each group, or show only what changed. |
| **Findings** | A list of findings: started to fail, fixed, or the most severe still open. You choose how many at most. |
| **Waivers** | New waivers, and those that end within the days you set. |
| **Button** | Opens a page of the platform: Compliance, its History tab, or Alerts. |
| **Line** | A line between two parts. |

Use a block more than once if you need it, for example one **Findings** block for what started to fail and another for what was fixed. A template has up to 30 blocks.

A block with nothing to show, such as **Waivers** when there are none, may be left out of the email. The list of blocks then says **Nothing to show at the moment**.

The bar at the top, the reason why a person gets the email and the unsubscribe link are always there.

## Put values in the text

A field is a value filled in when the email is sent. Click in a text box, then click the field under **Insert a field**. It is written between double braces:

> Our compliance score is `{{score}}` this `{{unit}}`.

becomes *Our compliance score is 85.7% this week.*

| Field | Value |
| --- | --- |
| `{{organization}}` | Your organization's name |
| `{{template}}` | The compliance template in use, such as Default or ECC |
| `{{period}}` | The dates the email covers |
| `{{unit}}` | *week* or *month* |
| `{{score}}` | The compliance score |
| `{{last_score}}` | The score of the period before |
| `{{change}}` | The points gained or lost; empty when there is nothing to compare |
| `{{fixed}}` | How many findings were fixed |
| `{{started_failing}}` | How many started to fail |
| `{{failing}}` | How many are failing now |

If a field is misspelled, the page says which one, and the template cannot be saved until it is corrected.

## Check it on a phone

<div class="mc-split" markdown>
<div markdown>

Many people read these emails on a phone. The **Phone** button above the email shows it at that width.

Email programs differ a little, so send yourself a test as well before you give the template to others.

</div>
<figure class="mc-shot" markdown>
![The email at the width of a phone, in the template builder.](../assets/shots/notification-template-phone.png){ width="480" loading="lazy" }
<figcaption>The same email at the width of a phone.</figcaption>
</figure>
</div>

## Use a template

<figure class="mc-shot" markdown>
![The Templates tab: the ready template, which is the default, and one the organization made.](../assets/shots/notification-templates.png){ width="980" loading="lazy" }
<figcaption>The Templates tab.</figcaption>
</figure>

There are two ways to use a template:

- **For every compliance summary**: click <span class="ui">Make default</span> beside it. Notifications that have no template of their own use the default.
- **For one notification**: edit the notification and choose it under **Email template**. That choice stays when the default changes.

Both apply from the next email. To go back, make the ready template the default again.

## Change or delete a template

- **Edit**: a saved change applies to the next email of every notification that uses the template. The page says how many before you save.
- **Two people at once**: if somebody else saved the template after you opened it, your save is refused and their version is kept. Copy the texts you want to keep, then open it again.
- **Delete**: a template that is the default, or used by a notification, cannot be deleted. Choose another one there first.
