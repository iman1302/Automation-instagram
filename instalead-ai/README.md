# InstaLead AI — starter website

A responsive Next.js starter for an AI-assisted lead discovery and Instagram engagement workspace. It includes a dark dashboard, niche manager, lead discovery placeholder, AI comment draft endpoint, settings screen, Supabase SQL schema, and deployment notes.

## What works now

- Responsive dashboard for mobile and laptop.
- Search niche UI with add/remove interactions (currently browser-session state; connect Supabase persistence next).
- AI comment draft endpoint using a server-side OpenAI API key.
- Leads, activity, and integration setup screens.
- Supabase schema with per-user Row Level Security policies.
- Health endpoint at `/api/health`.

## Important Instagram / Meta limitation

This starter deliberately does **not** scrape Instagram, monitor arbitrary personal accounts, or auto-comment on third-party posts. Meta's official Instagram APIs are permission- and product-scoped; they do not offer unrestricted keyword search across Instagram or permission to comment on every other account's posts. Use only API capabilities granted to your Meta app and accounts. The current Instagram connection button is intentionally disabled until a specific approved Meta OAuth flow is configured. The safe initial workflow is: collect leads from permitted sources, generate comment drafts, and have a person review and publish them. Do not use browser automation, password sharing, session-cookie extraction, or unofficial scraping to bypass platform limits.

## Requirements

- Node.js 20 LTS recommended
- A Supabase project
- An OpenAI API key (optional; only needed for live comment drafting)
- A Meta developer app only if you have an approved Meta use case

## Run locally

```bash
cp .env.example .env.local
# Fill in Supabase and OpenAI values as needed
npm install
npm run dev
```

Open http://localhost:3000.

The dashboard UI can be previewed without credentials. The AI comment endpoint returns a configuration message until `OPENAI_API_KEY` is set.

## Supabase setup

1. Create a Supabase project.
2. In Project Settings → API, copy the project URL and anon/public key into `.env.local`.
3. In Authentication → Providers, enable Email. Configure your site URL and allowed redirect URLs.
4. Run `supabase/schema.sql` in the Supabase SQL Editor.
5. Keep the Supabase service-role key off the browser. This starter does not need it for the client UI.

**Authentication:** Email sign-up/sign-in and route protection are scaffolded using Supabase Auth. Configure Supabase first. Before production, test email confirmation, password reset, logout, account deletion, and verify all data operations enforce the authenticated user. The current niche UI is still local component state; persistence wiring remains a next implementation step.

## OpenAI setup

Set `OPENAI_API_KEY` as a server-only environment variable in `.env.local` and in your hosting provider. Never use a `NEXT_PUBLIC_` prefix for this key. The API route uses `gpt-4o-mini` to create one short comment draft from a post description.

## GitHub + Vercel deployment

1. Create a new **private** GitHub repository named `instalead-ai` (you can make the website public later; keep secrets private).
2. Upload the contents of this folder to the repository root, or use Git:

   ```bash
   git init
   git add .
   git commit -m "Initial InstaLead AI website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/instalead-ai.git
   git push -u origin main
   ```

3. Sign in to Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
4. In Vercel → Project → Settings → Environment Variables, add the variables from `.env.example` that you have configured. Do not upload `.env.local` to GitHub.
5. Redeploy after adding or changing environment variables.
6. Add your production domain to Supabase Auth's Site URL and Redirect URLs when auth routes are implemented.

GitHub stores source code; Vercel runs the Next.js website and API routes. GitHub Pages alone cannot run the server-side AI endpoint or 24/7 workers.

## Meta connection — before enabling

1. Create a Meta developer app and select the Instagram product/API that matches your supported use case.
2. Configure OAuth redirect URLs exactly as deployed. Use HTTPS.
3. Request only the permissions required by the supported API workflow. Some permissions require app review and business verification.
4. Implement and test OAuth state validation, short-lived/long-lived token exchange as applicable, encrypted token storage, refresh/expiry handling, disconnect/revoke handling, and user consent.
5. Review current Meta documentation and app review requirements before setting `META_OAUTH_ENABLED=true`.

Do not place `META_APP_SECRET` or access tokens in client-side code. The `META_GRAPH_API_VERSION` value must be set to a currently supported version after checking Meta's current docs; this scaffold intentionally uses a placeholder.

## Production checklist

- [ ] Add Supabase sign-up, login, logout, password reset, and protected route middleware.
- [ ] Persist niches and leads through authenticated Supabase queries.
- [ ] Add rate limiting and abuse protection to `/api/comments/draft`.
- [ ] Add billing/usage limits if opening to public users.
- [ ] Implement approved Meta OAuth flow and encrypted token storage only for permitted use cases.
- [ ] Add privacy policy, terms, data deletion and support contact.
- [ ] Add background jobs only for permitted APIs/data sources, with backoff and rate limits.
- [ ] Add monitoring, error reporting, backups and security review.
