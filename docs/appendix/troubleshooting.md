---
title: Troubleshooting
description: Answers to the questions new users ask most.
---

<div class="mc-banner ch-appendix" markdown>
<span class="mc-eyebrow"><span class="mc-ico">:material-lifebuoy:</span> Appendix</span>

# Troubleshooting

<p class="mc-lead">Answers to the questions new users ask most.</p>
</div>

??? question "I connected an account but see no resources"
    Discovery has to run first. Open **Configurations › Discovery** and run it for the account; the first run can take several minutes. If it fails, open the account under **Configurations › Cloud Accounts** and check that its credential tests successfully and that regions are selected.

??? question "A cost shows as not estimable"
    Some costs depend on usage, such as network traffic or requests, which cannot be worked out from a resource's size and type. Those show as not estimable rather than as a guess.

??? question "A change has no risk level yet"
    Changes are scored when discovery finishes. Refresh the page after the run ends.

??? question "An email notification did not arrive"
    Open **Settings › Notifications**, open the notification's menu and check its delivery history. Check your spam folder, and that you have not unsubscribed from it. Send yourself a test from the same menu.

??? question "A button is greyed out"
    Your role may not allow that action. See [Roles](../getting-started.md#roles) and ask an administrator of your organization.

??? question "The numbers differ from my cloud bill"
    Costs are list-price estimates. Discounts, commitments, credits and usage-metered charges are not included.

??? question "An application's SLA reads Not measured"
    INFRA counts only resources whose provider publishes an availability signal, such as servers. If every resource of the application lacks one, for example only load balancers or managed PostgreSQL, INFRA reads Not measured. Add APP checks to measure the application itself.

??? question "An endpoint was not added as an APP check"
    Open **Operations › SLA › APP checks**, pick its scope and read **Candidates from the CMDB**. *Did not answer*: the platform could not reach it (often a firewall that only lets known addresses in; ask your platform contact for the address checks come from); it is tried again after 24 hours. *Over the limit*: raise **Most per scope** in **Operations › Settings › SLA**. *Dismissed*: someone deleted its check; click **Restore**. Only public addresses of load balancers and DNS names in the CMDB are found.

??? question "An APP check reads paused: source removed"
    The load balancer listener or DNS name it was made from is no longer in the CMDB. It resumes by itself if it comes back; delete it if it is gone for good.

??? question "A resource is in the wrong environment SLA"
    Put it in a business application environment, or name its compartment, project or resource group with the environment (for example *prod* or *dr*). See [Which environment a resource is in](../operations/sla.md#which-environment-a-resource-is-in).

??? question "A resource shows many no-data minutes on its SLA tab"
    The provider sent no reading for those minutes. They are left out by default, so they do not lower availability. You can count them as up or down in **Operations › Settings › SLA**.

??? question "An unlinked resource is not alerted yet"
    It is alerted after the days set in **Operations › Settings › Alerts** (7 by default), and only if it costs at least the minimum set there. The **Unlinked now** tab on the Alerts page lists it already.
