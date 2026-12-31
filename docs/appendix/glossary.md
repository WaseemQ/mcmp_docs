---
title: Glossary
description: The terms used in MultiCloud Console and this guide.
---

<div class="mc-banner ch-appendix" markdown>
<span class="mc-eyebrow"><span class="mc-ico">:material-book-alphabet:</span> Appendix</span>

# Glossary

<p class="mc-lead">The terms used in MultiCloud Console and in this guide.</p>
</div>

| Term | Meaning |
| --- | --- |
| **Asset** | Any resource discovery found in a cloud account: a server, volume, database, network, load balancer and so on. |
| **Discovery run** | One scan of a cloud account. It updates the inventory, the estimated costs and the change history. |
| **Change** | Something discovery saw created, updated or deleted between two runs. |
| **Risk level** | How risky a change is: Low, Medium, High or Critical, from a score out of 100. |
| **Effect tag** | What a change affects: security, availability, performance, capacity or cost. |
| **Business application** | A group of resources that together serve one application, defined per environment. |
| **Environment** | A stage of an application, such as Production, Development or DR. |
| **Anomaly** | A resource or total whose estimated cost moved sharply. |
| **Recommendation** | A way to save: an idle or oversized server, an unattached volume, an old backup, a log kept too long and so on. |
| **Recommendation rules** | The limits that decide when a resource is raised as a recommendation, set under Cost › Settings for the whole organization or one environment. |
| **Log retention** | How many days a log keeps its data online before the provider deletes it. |
| **SIEM** | A security monitoring system that collects logs from many sources and keeps them for investigation. |
| **Dismissed recommendation** | A recommendation someone chose to hide, until the next daily full discovery or permanently. |
| **Actual savings** | What applied recommendations have saved since 1 January, worked out by comparing each resource before and after the change. |
| **Price list** | The provider's public prices that estimates are worked out from. |
| **Hub and spoke** | A network layout where shared hub networks connect to many spoke networks. |
| **DR** | Disaster recovery: standby resources kept ready to take over. |
| **Forecast** | A server's expected CPU and memory in the coming days, worked out from its history. |
| **SLA** | The availability an application must reach in a month, such as 99.9%. |
| **INFRA** | Availability of the cloud resources under an application, as their providers report it. |
| **APP** | Availability of an application as the platform's HTTP(S) and TCP checks see it. |
| **Error budget** | The minutes an application may be down in a month and still meet its target. |
| **Environment SLA** | The SLA of every resource of the organization in one environment, such as All Production resources. |
| **Automatic check** | An APP check the platform added from a load balancer listener or DNS name in the CMDB, after it answered a test. Marked Auto. |
| **Candidate** | A public endpoint the platform found for a scope but did not add: it did not answer, is over the limit, was dismissed or is not tested yet. |
| **Tier** | A layer of an application for the SLA: entry, application, data or messaging. |
| **Maintenance window** | A planned period whose down minutes do not count against the SLA. |
| **Not measured** | A resource or application with no availability signal from its provider, or no APP checks. It is left out, not guessed. |
| **Alert** | A risky change, a compliance control with new failures, or a resource left out of every business application, listed under Operations › Alerts. |
| **Unlinked resource** | A resource in no business application. |
| **Compliance rule** | What a kind of resource must meet, such as "disks have a backup policy", checked against every resource it applies to. |
| **Finding** | A resource that fails a compliance rule. It stays open until a check sees it pass or someone waives it. |
| **Waiver** | An accepted finding, with a reason and an optional end date. Waived findings are left out of the compliance score. |
| **Not checked** | A compliance result that could not be read: the check is not defined for that provider yet, or the value was not read on the last scan. It is never counted as a pass. |
| **Recheck** | Check rules again: for the whole organization against the latest inventory, or for one finding after a new scan of its cloud account. |
| **Compliance template** | A set of controls and rules, with how strict they are and how the score counts: Default, ECC, NCA cloud controls, ISO 27001 or your own. The organization uses one at a time. |
| **Template version** | The edition of a standard that a template follows, such as ECC-2:2024. The version before the current one stays available and is marked Superseded. |
| **Notification template** | The parts and texts of an email the platform sends. Not the same as a compliance template, which decides the rules and the score. |
| **Control** | One requirement of a compliance template, met or not by one or more rules. |
| **Compliance score** | How well resources meet the template: passing resources ÷ (passing + failing), or the average of its controls. Not checked and waived ones are left out. |
| **Compliance points** | What a fix added to the compliance score when it was found, in percentage points. Waivers have their own points, counted apart from fixes. |
| **Improved finding** | A finding that still fails its rule, but less than before, such as one of two open ports closed. It adds no points. |
| **Readiness** | The score of a template for a standard such as ECC, NCA or ISO 27001. It shows likely readiness for the controls the platform can measure; it is not a certification. |
| **Cloud pillar** | One of five areas a cloud is judged on: Operational Excellence, Security and Compliance, Reliability, Performance and Cost Optimization. The Overview shows how far each is met. |
| **Check schedule** | How often compliance rules are checked: automatically every 1 hour to 1 week, or only by hand. |
