# Security, privacy and operations

This is a planning checklist, not a compliance certification or legal advice.

- **Access:** authenticate users and devices separately; enforce least-privilege roles and tenant scoping in every API, query and stream subscription. Record sensitive administrative actions.
- **Location privacy:** define lawful basis/consent where applicable, permitted collection times, user notices, access, retention, deletion and export before collecting real GPS data. Avoid logging precise coordinates unnecessarily.
- **Transport and secrets:** require TLS; validate input, use secure session cookies, CSRF protection where applicable, rate limits and secret management. Never commit credentials or expose server secrets to the browser.
- **Payments:** use an approved provider and hosted/tokenized components; do not process/store raw card details. Verify webhook signatures, use idempotency keys and reconcile payment status independently of browser redirects. Assess PCI and local obligations with qualified parties.
- **Operations:** define data classification, monitoring, alert ownership, backups, restore tests, incident response, dependency updates and recovery objectives before launch. Ensure logs omit credentials and minimize personal data.
- **Abuse and failure:** test unauthorized cross-tenant access, forged GPS sources, replayed webhooks, lost connectivity, stale locations and alert floods. Keep an audit trail for sensitive events, without exposing private information unnecessarily.
