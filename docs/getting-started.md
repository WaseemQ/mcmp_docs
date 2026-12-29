---
title: Getting started
description: Sign in, find your way around the screen, understand organizations and roles, and get value in your first 15 minutes.
hide:
  - navigation
---

<div class="mc-banner ch-getting-started" markdown>
<div class="mc-art" aria-hidden="true"><img class="mc-banner-art no-zoom" src="../assets/shots/screen-zones.png" alt=""></div>

<span class="mc-eyebrow"><span class="mc-ico">:material-rocket-launch-outline:</span> Chapter 1</span>

# Getting started

<p class="mc-lead">Sign in, find your way around the screen, understand organizations and roles, and get value in your first 15 minutes.</p>
</div>

## Sign in

<div class="mc-split" markdown>
<div markdown>
<ol class="steps">
<li>Open the address your administrator gave you.</li>
<li>Enter your <b>work email</b> and <b>password</b>, then click <span class="ui">Sign in</span>.</li>
<li>Forgot your password? Click <span class="ui">Forgot?</span> above the password field to get a reset email.</li>
<li>No account yet? Click <span class="ui">Create an account</span> and use your work email. An administrator then adds you to your organization.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![The sign-in form](assets/shots/sign-in.png){ width="508" }
</figure>
</div>

### How long you stay signed in

You stay signed in while you work. You need your password again in two cases:

| When | What happens |
| --- | --- |
| **No activity for 2 hours** | You are signed out if you do not use the mouse, keyboard or touch screen in the console for 2 hours. Save your work before a long break: anything not saved is lost. |
| **12 hours after you signed in** | You are asked to sign in again, even if you are working. |

After you sign in again, you return to the same page and organization.

All tabs in the same browser share one sign-in. Using one tab keeps the others signed in, and signing out in one signs you out in all of them. Other browsers and devices are not affected.

!!! tip "On a shared computer"
    Sign out when you finish. Closing the tab does not sign you out.

## The screen

Every page has the same three parts: the menu on the left, the header across the top, and the page itself.

<figure class="mc-shot" markdown>
![The console screen in three parts](assets/shots/screen-zones.png){ width="980" }
</figure>

<ol class="legend legend-3">
<li><b>Menu.</b> The areas of the console. Click an area to open its pages underneath it.</li>
<li><b>Header.</b> Search, the theme, notifications and the guided tour.</li>
<li><b>Page.</b> Its name, and where it sits in the menu, above the title.</li>
</ol>

### The menu

<div class="mc-legend-side" markdown>
<figure class="mc-shot" markdown>
![The menu](assets/shots/menu.png){ width="262" }
</figure>
<ol class="legend">
<li><b>Organization.</b> Everything you see belongs to the organization shown here. Click to switch to another, or to create a new one.</li>
<li><b>Collapse.</b> Shrinks the menu to icons for more room. Click again to bring it back.</li>
<li><b>Areas.</b> Overview, Inventory, CMDB, Cost, Operations, Security, Configurations and Settings. The area you are in is highlighted, and its pages show underneath it.</li>
<li><b>You.</b> The account you are signed in with. The button beside it signs you out, in every tab of this browser.</li>
</ol>
</div>

### The header

<figure class="mc-shot" markdown>
![The header](assets/shots/header.png){ width="838" }
</figure>

<ol class="legend">
<li><b>Search.</b> Search resources, accounts and tags. Press <b>⌘K</b> or <b>Ctrl K</b> from anywhere.</li>
<li><b>Theme.</b> Switch between light and dark.</li>
<li><b>Notifications.</b> Messages from the console.</li>
<li><b>Guided tour (?).</b> Shows a tour of the page you are on.</li>
</ol>

The round button at the bottom right of every page opens the [AI assistant](ai-assistant.md).

## Organizations

<div class="mc-split" markdown>
<div markdown>
An **organization** holds your cloud accounts, the resources discovered in them, and the people who can see them. Organizations are kept completely separate: people in one never see another's data.

You can belong to more than one organization. To switch:

<ol class="steps">
<li>Click the organization name at the top of the menu.</li>
<li>Pick another organization from the list. Every page changes to it at once.</li>
<li>To start a new one, click <span class="ui">Create new organization</span>.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![The organization switcher](assets/shots/org-switcher.png){ width="262" }
</figure>
</div>

## Roles

What you can do in an organization depends on your role. An administrator sets it under **Configurations › Users**; a role can also come from a group you are in.

| Role | Can |
| --- | --- |
| **Owner** | Everything, including managing the organization itself and its other owners. |
| **Administrator** | Manage users, groups and cloud accounts, and change settings for CMDB, cost, operations and notifications. |
| **Operator** | Day-to-day work: run discovery, organise business applications and arrange the network topology. |
| **Auditor** | See everything, including every notification in the organization, without changing anything. |
| **Viewer** | See the organization's resources, costs and network map. |

!!! tip "A button is greyed out?"
    Your role may not allow that action. Ask an administrator of your organization. The full list is in [Roles and permissions](appendix/roles.md).

## Your first 15 minutes

A new organization is empty until it is connected to a cloud. Work through this list once.

<ul class="check">
<li><b>Pick or create your organization</b><br><small>Use the organization switcher at the top of the menu.</small></li>
<li><b>Connect a cloud account</b><br><small>Configurations › Cloud Accounts › <span class="ui">Add cloud account</span>, then follow the wizard. See <a href="../configurations/cloud-accounts/">Cloud accounts</a>.</small></li>
<li><b>Run discovery</b><br><small>Discovery reads the account and fills the inventory, costs and change history. The first run can take several minutes.</small></li>
<li><b>Explore the Overview</b><br><small>Five cloud pillars, key figures, the riskiest recent changes and servers running out of room.</small></li>
<li><b>See your SLA</b><br><small>Operations › SLA measures every environment once discovery has run, and adds APP checks for your public load balancers by itself. If your firewall only lets known addresses in, allow the platform's address. See <a href="../operations/sla/">SLA</a>.</small></li>
<li><b>Invite your team</b><br><small>Configurations › Users › <span class="ui">Invite users</span>, and put each person in the group they need.</small></li>
<li><b>Get a daily email of risky changes</b><br><small>Settings › Notifications › <span class="ui">New email notification</span>, with Minimum risk set to High.</small></li>
</ul>

## Guided tours

<div class="mc-split" markdown>
<div markdown>
Each page has a short tour that highlights its parts one at a time. It opens by itself the first time you visit the page. The tour of the **Overview** page starts with the whole console, so it is the best place to begin.

<ol class="steps">
<li>Click <span class="ui">Next</span> and <span class="ui">Back</span> to move through the steps.</li>
<li>Click <span class="ui">Skip tour</span>, the <b>×</b>, or press <b>Esc</b> to close it.</li>
<li>To see it again, click <b>(?)</b> at the top right of any page.</li>
</ol>
</div>
<figure class="mc-shot" markdown>
![A guided tour step](assets/shots/guided-tour.png){ width="591" }
</figure>
</div>
