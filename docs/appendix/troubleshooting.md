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
