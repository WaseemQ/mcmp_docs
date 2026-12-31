---
title: "Roles and permissions"
description: "What each role can see and do in an organization."
---

<div class="mc-banner ch-appendix" markdown>
<span class="mc-eyebrow"><span class="mc-ico">:material-account-key-outline:</span> Appendix</span>

# Roles and permissions

<p class="mc-lead">Your role decides what you can see and change in an organization. It comes from the groups you are in, and it can differ from one organization to the next.</p>
<span class="mc-path">Menu › Configurations › Groups</span>
</div>

## The five roles

Roles are ranked, and each role can do what the roles below it can. One exception: auditors see every notification in the organization, which operators do not.

<div class="mc-cards" markdown>
<div class="mc-card"><span class="mc-num">5</span><b>Owner</b><p>Everything, including the organization itself.</p></div>
<div class="mc-card"><span class="mc-num">4</span><b>Administrator</b><p>People, groups and the settings of every module.</p></div>
<div class="mc-card"><span class="mc-num">3</span><b>Operator</b><p>Day-to-day work on resources, applications and the network map.</p></div>
<div class="mc-card"><span class="mc-num">2</span><b>Auditor</b><p>Reads everything, including the change history, and changes nothing.</p></div>
<div class="mc-card"><span class="mc-num">1</span><b>Viewer</b><p>Reads resources, costs and the network map.</p></div>
</div>

## Who can do what

| | Viewer | Auditor | Operator | Admin | Owner |
| --- | :-: | :-: | :-: | :-: | :-: |
| See resources, costs, metrics and the network map | ✓ | ✓ | ✓ | ✓ | ✓ |
| See the SLA of environments and business applications | ✓ | ✓ | ✓ | ✓ | ✓ |
| See the change history | | ✓ | ✓ | ✓ | ✓ |
| See every notification in the organization | | ✓ | | ✓ | ✓ |
| See alerts | | ✓ | ✓ | ✓ | ✓ |
| See compliance findings, history, templates, rules and coverage, and export the reports | ✓ | ✓ | ✓ | ✓ | ✓ |
| Edit resources, delete them from the inventory | | | ✓ | ✓ | ✓ |
| Define business applications and their resources | | | ✓ | ✓ | ✓ |
| Save network map positions, name external peers and network ranges | | | ✓ | ✓ | ✓ |
| Acknowledge alerts | | | ✓ | ✓ | ✓ |
| Dismiss cost recommendations until the next daily full discovery, and undo it | | | ✓ | ✓ | ✓ |
| Add and edit SLA maintenance windows | | | ✓ | ✓ | ✓ |
| Recheck and waive compliance findings | | | ✓ | ✓ | ✓ |
| Create email notifications for people in the organization | | | ✓ | ✓ | ✓ |
| Send notifications to outside email addresses | | | | ✓ | ✓ |
| Edit or delete someone else's notification | | | | ✓ | ✓ |
| See and preview notification templates | ✓ | ✓ | ✓ | ✓ | ✓ |
| Make, change and delete notification templates, choose the default | | | | ✓ | ✓ |
| Change CMDB settings: threshold, spot instances, risk scoring | | | | ✓ | ✓ |
| Change operations settings: capacity, alerts and SLA | | | | ✓ | ✓ |
| Change cost recommendation rules, undo or reset them | | | | ✓ | ✓ |
| Dismiss cost recommendations permanently, and undo it | | | | ✓ | ✓ |
| Add, edit and pause SLA APP checks, restore dismissed endpoints | | | | ✓ | ✓ |
| Choose the compliance template; change templates, rules, settings and the check schedule | | | | ✓ | ✓ |
| Invite people, change their groups, disable or remove them | | | | ✓ | ✓ |
| Create and edit groups | | | | ✓ | ✓ |
| Delete the whole change history | | | | ✓ | ✓ |

!!! note "Your own notifications"
    Anyone can edit, pause or delete a notification they created, and unsubscribe from one they receive.

## How a role is given

<ol class="steps">
<li>An administrator creates a group under <b>Configurations › Groups</b> and picks the role its members get.</li>
<li>They add people to the group, or tick the group in <span class="ui">Edit groups</span> on a person's row under <b>Configurations › Users</b>.</li>
<li>The change applies straight away. The person may need to reload the page to see new buttons.</li>
</ol>

!!! tip "A button is greyed out?"
    Your role does not allow that action. Ask an administrator of your organization.
