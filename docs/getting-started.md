---
title: Getting started
description: Sign in, find your way around the screen, understand organizations and roles, and get value in your first 15 minutes.
---

# Getting started

Sign in, find your way around the screen, understand organizations and roles, and get value in your first 15 minutes.

## Sign in

<div class="mc-two" markdown>
<div markdown>
<ol class="steps">
<li>Open the address your administrator gave you.</li>
<li>Enter your <b>work email</b> and <b>password</b>, then click <span class="ui">Sign in</span>.</li>
<li>Forgot your password? Click <span class="ui">Forgot?</span> above the password field to get a reset email.</li>
<li>No account yet? Click <span class="ui">Create an account</span> and use your work email. An administrator then adds you to your organization.</li>
</ol>

!!! note "Data residency"
    Your data is stored in the Kingdom of Saudi Arabia.
</div>
<figure markdown>
![The sign-in page](assets/shots/02-sign-in.png){ .shot }
<figcaption>The sign-in page.</figcaption>
</figure>
</div>

## Find your way around

Every page shares the same frame: the menu on the left, a header across the top, and the page itself in the middle.

<figure markdown>
![The console screen with numbered callouts](assets/shots/app-screen.png){ .shot }
<figcaption>The Overview page, with the parts every page shares.</figcaption>
</figure>

<ol class="legend">
<li><b>Organization.</b> Everything you see belongs to the organization shown here. Click to switch, or to create a new one. The button beside it collapses the menu to icons.</li>
<li><b>Menu.</b> The areas of the console. Click an area to open its pages underneath it.</li>
<li><b>Search.</b> Search resources, accounts and tags.</li>
<li><b>The page.</b> Its name and where it sits in the menu, shown above the title.</li>
<li><b>Theme.</b> Switch between light and dark.</li>
<li><b>Notifications.</b> Messages from the console.</li>
<li><b>Guided tour (?).</b> Shows a tour of the page you are on.</li>
<li><b>AI assistant.</b> Ask questions about your clouds in plain language.</li>
<li><b>You.</b> The account you are signed in with, and <b>Sign out</b>.</li>
</ol>

## Organizations

<div class="mc-two" markdown>
<div markdown>
An **organization** holds your cloud accounts, the resources discovered in them, and the people who can see them. Organizations are kept completely separate: people in one never see another's data.

You can belong to more than one organization. Switch between them at any time:

<ol class="steps">
<li>Click the organization name at the top of the menu.</li>
<li>Pick another organization from the list. Every page changes to that organization at once.</li>
<li>To start a new one, click <span class="ui">Create new organization</span>.</li>
</ol>
</div>
<figure markdown>
![Organization switcher](assets/shots/04-org-switcher.png){ .shot }
<figcaption>Switching organization.</figcaption>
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
| **Viewer** | See the organization's resources, costs and changes. |

!!! tip "Tip"
    If a button is greyed out or a setting cannot be saved, your role may not allow it. Ask an administrator of your organization.

## Your first 15 minutes

A new organization is empty until it is connected to a cloud. Work through this list once.

<ul class="check">
<li><b>Pick or create your organization</b><br><small>Use the organization switcher (see <a href="#organizations">Organizations</a>).</small></li>
<li><b>Connect a cloud account</b><br><small>Configurations › Cloud Accounts › <span class="ui">Add cloud account</span>, then follow the wizard for your provider.</small></li>
<li><b>Run discovery</b><br><small>Discovery reads the account and fills the inventory, costs and change history. The first run can take several minutes.</small></li>
<li><b>Explore the Overview</b><br><small>Key figures, the riskiest recent changes and servers running out of room.</small></li>
<li><b>Invite your team</b><br><small>Configurations › Users, and give each person the role they need.</small></li>
<li><b>Get a daily email of risky changes</b><br><small>Settings › Notifications › <span class="ui">New email notification</span>, with Minimum risk set to High.</small></li>
</ul>

## Guided tours

<div class="mc-two" markdown>
<div markdown>
Each page has a short tour that highlights its main parts one at a time. It opens by itself the first time you visit the page. The tour of the **Overview** page starts with the whole console, so it is the best place to begin.

<ol class="steps">
<li>Click <span class="ui">Next</span> and <span class="ui">Back</span> to move through the steps.</li>
<li>Click <span class="ui">Skip tour</span>, the <b>×</b>, or press <b>Esc</b> to close it.</li>
<li>To see it again later, click the <b>(?)</b> button at the top right of any page.</li>
</ol>
</div>
<figure markdown>
![A guided tour step](assets/shots/05-guided-tour.png){ .shot }
<figcaption>A guided tour step highlighting the organization switcher.</figcaption>
</figure>
</div>

## Ask the AI assistant

<div class="mc-two" markdown>
<div markdown>
The round button at the bottom right of every page opens the AI assistant. Ask about your resources, costs and changes in plain language, in English or Arabic, and get an answer from your organization's own data.

Try:

- *How many servers do we have by cloud provider?*
- *What were the critical changes in the last 7 days?*
- *Which servers will run out of memory soon?*

!!! note "Note"
    The assistant only reads. It never changes anything in your cloud accounts.
</div>
<figure markdown>
![The AI assistant answering a question](assets/shots/ai-assistant.png){ .shot }
<figcaption>The AI assistant answering a question.</figcaption>
</figure>
</div>
