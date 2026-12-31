---
title: "A day as an Ops engineer"
description: "You keep the platform running. You need to know what changed overnight, what is about to run out of room, and how traffic reaches a server."
---

<div class="mc-banner ch-journeys" markdown>
<span class="mc-eyebrow"><span class="mc-ico">:material-wrench-outline:</span> Journey</span>

# A day as an Ops engineer

<p class="mc-lead">You keep the platform running. You need to know what changed overnight, what is about to run out of room, and how traffic reaches a server.</p>
<div class="mc-cares"><span>What changed, and how risky it was</span><span>Servers that will saturate soon</span><span>Applications that miss their SLA</span><span>How a server is reached and what may reach it</span></div>
</div>

## Your day

<ol class="mc-timeline">
<li class="ch-settings"><span class="mc-tl-time">08:30</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/notification-history.png" alt="" loading="lazy"><div><b>Read the morning email</b><p>Your daily change email arrives. Critical and high-risk changes open it under <b>Needs attention</b>, each with what it affects and a suggested action.</p><a class="mc-tl-go" href="../../settings/notifications/">Open the chapter →</a></div></div></li>
<li class="ch-overview"><span class="mc-tl-time">09:00</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/p-overview.png" alt="" loading="lazy"><div><b>Scan the Overview</b><p><b>Change risk</b> and <b>Capacity risk</b> show where to look first. Click a level or a server to go straight to it.</p><a class="mc-tl-go" href="../../overview/">Open the chapter →</a></div></div></li>
<li class="ch-cmdb"><span class="mc-tl-time">09:15</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/change-detail.png" alt="" loading="lazy"><div><b>Investigate a risky change</b><p>Filter <b>CMDB › Changes</b> to Critical and High, expand a change and read <b>Why this score</b>, the fields before and after, and who made it.</p><a class="mc-tl-go" href="../../cmdb/changes/">Open the chapter →</a></div></div></li>
<li class="ch-operations"><span class="mc-tl-time">10:30</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/drawer-capacity.png" alt="" loading="lazy"><div><b>Get ahead of capacity</b><p>Open <b>Will saturate</b> in Capacity planning, sort by days to limit, and read each server's forecast and recommended action.</p><a class="mc-tl-go" href="../../operations/capacity-planning/">Open the chapter →</a></div></div></li>
<li class="ch-operations"><span class="mc-tl-time">11:30</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/p-ops-sla.png" alt="" loading="lazy"><div><b>Check the month's SLA</b><p>Open <b>Operations › SLA</b>, start with breached and at-risk environments and applications, and open one to see which tier or check was down and when. Plan the next change in a maintenance window.</p><a class="mc-tl-go" href="../../operations/sla/">Open the chapter →</a></div></div></li>
<li class="ch-operations"><span class="mc-tl-time">12:00</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/p-ops-alerts.png" alt="" loading="lazy"><div><b>Clear the alerts</b><p>Work through <b>Operations › Alerts</b>: check risky changes with their owner, fix controls that started to fail, link unlinked resources to their application, and acknowledge each with a note.</p><a class="mc-tl-go" href="../../operations/alerts/">Open the chapter →</a></div></div></li>
<li class="ch-cmdb"><span class="mc-tl-time">14:00</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/network-routes.png" alt="" loading="lazy"><div><b>Answer “can this server reach that one?”</b><p>Search the server in <b>Network topology</b>, then <span class="ui">Show routes</span> and <span class="ui">Show security</span> for its paths and rules.</p><a class="mc-tl-go" href="../../cmdb/network-topology/">Open the chapter →</a></div></div></li>
<li class="ch-configurations"><span class="mc-tl-time">16:30</span><div class="mc-tl-card"><img class="no-zoom" src="../../assets/shots/w-discovery-3.png" alt="" loading="lazy"><div><b>Re-scan after a change window</b><p>Run discovery manually on one account, narrowed to the families of resources you touched, so the inventory and history catch up now.</p><a class="mc-tl-go" href="../../configurations/discovery/">Open the chapter →</a></div></div></li>
</ol>

## Other journeys

<div class="mc-cards">
<a class="mc-card" href="../finops-analyst/"><span class="mc-num">→</span><b>A day as a FinOps analyst</b><span>You own the cloud bill. You need to see where the money goes, catch sharp moves early and turn findings into savings people act on.</span></a>
<a class="mc-card" href="../auditor/"><span class="mc-num">→</span><b>A day as an Auditor</b><span>You check that changes are known, explained and made by the right people. You read everything and change nothing.</span></a>
</div>
