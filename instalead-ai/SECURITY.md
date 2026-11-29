# Security notes

- Never commit `.env.local`, API keys, Meta app secrets, access tokens, or session cookies.
- Keep secrets server-side; never prefix them with `NEXT_PUBLIC_`.
- Use OAuth, not collection of Instagram passwords.
- Use Supabase Row Level Security and verify the signed-in user server-side for every database operation.
- Add CSRF/state validation, token encryption at rest, rate limiting, audit logs, and account deletion before production.
- Do not scrape Instagram or automate actions outside Meta's granted permissions.
