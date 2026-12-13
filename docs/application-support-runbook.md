# Application Support Runbook

Portfolio training document for the Application Support Ticketing System. Customer names and incidents are fictional.

## 1. Incident intake
Capture the customer, contact details, concise issue title, description, affected application/module, business impact, time first observed, reproducibility, priority, severity, owner, and troubleshooting already attempted.

Never request or store passwords, authentication tokens, payment-card details or unnecessary personal data.

## 2. Initial triage
1. Confirm the customer, affected users and scope.
2. Establish whether the issue is isolated or affects multiple users.
3. Identify the affected workflow (login, permissions, invoice export, integration, etc.).
4. Check for recent changes, known incidents or dependency failures.
5. Record evidence and steps to reproduce.
6. Set priority using business impact and urgency.

## 3. Priority guide
| Priority | Example | Handling |
|---|---|---|
| Critical | Business-critical service unavailable to many users | Immediate investigation and prompt escalation |
| High | Important workflow blocked with limited workaround | Prioritise and keep customer updated |
| Medium | Partial impact or workaround available | Investigate in normal queue |
| Low | Minor issue or information request | Schedule according to workload |

These are demonstration guidelines, not contractual SLAs. Response targets must be agreed with the service owner.

## 4. Investigation note template
- **Observed:** What the customer reports.
- **Expected:** What should happen.
- **Scope/impact:** Users, teams, module and business process.
- **Checks performed:** Exact steps and results.
- **Evidence:** Sanitised error text, timestamps and reference IDs.
- **Finding:** Confirmed cause, suspected cause or unknown.
- **Next action:** Owner and next update time.

Separate confirmed facts from hypotheses. Do not claim a root cause until evidence supports it.

## 5. Escalation
Escalate when impact is critical, several customers are affected, a security concern is suspected, required permissions exceed the support role, or investigation is blocked by a product defect or specialist dependency.

Include ticket number, impact, scope, timeline, reproduction steps, evidence, checks completed, workaround (if any), and the specific help required. Retain ownership of customer communication.

## 6. Customer updates
Every update should state:
1. What is known.
2. What is being investigated.
3. Whether a workaround exists.
4. Who owns the next action.
5. When the customer will hear from support again.

Do not promise a fix time unless confirmed.

## 7. Resolution and closure
Confirm the fix or workaround with the customer where possible. Record the resolution and remaining limitations, add a final history entry, link related incidents or known defects, and close according to the support team's process.

## 8. Example: invoice export error
**Report:** A customer cannot export monthly invoices to PDF.

**Triage:** Confirm whether all invoices or one invoice is affected, whether other users can export, and whether the issue began after a change.

**Checks:** Reproduce with a non-sensitive test record; capture time and sanitised error; check application status and permissions; compare with a known-good export.

**Escalation package:** Ticket number, customer impact, reproduction steps, timestamp, error text, affected module and checks completed.

**Resolution:** Document the verified cause and fix only after confirmation. If unresolved, retain an owner and next customer update.

## 9. Security and data handling
Use fictional data in this portfolio. Apply least privilege, redact secrets from screenshots/logs and follow retention and security policies. The demo schema alone does not provide authentication, authorisation, immutable audit logs, backups or regulatory compliance.
