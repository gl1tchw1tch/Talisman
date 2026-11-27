# Living Crossroads Grimoire

This standalone app has a React frontend and an Express server. The intent analyzer uses the Grimoire's fixed natal profile. The deployment configuration is for one operator.

## Validate locally

Use Node 22.12+ or 24 and run these commands from `living-crossroads/`.

```sh
npm ci
npm run lint
npm run build
npm test
```

The production smoke test uses a local mock provider and makes no Gemini calls.

## Run

Copy `.env.example` to `.env`. Set `GRIMOIRE_USERNAME` and a generated `GRIMOIRE_PASSWORD` at least 24 characters long. Use `npm run dev` for local development. To run the production build, run `npm run build` followed by `NODE_ENV=production npm start`. The production site prompts for the operator credentials and uses the same credentials for its API calls.

Set `GEMINI_API_KEY` on the server and choose account-supported IDs for `GEMINI_INTENT_MODEL` and `GEMINI_TTS_MODEL`. Each AI endpoint is disabled until its key and model are configured. Enabled requests send the submitted text and feature-specific context to Gemini. Provision the key and operator credentials through runtime secrets.

## Routing and release checks

- Use a dedicated HTTPS hostname and a separate service with `living-crossroads/` as its working directory. The server binds to loopback by default. Set `HOST=0.0.0.0` inside a container only if the proxy reaches it over a private network. Keep the app port off the public network and leave the existing v8 routes pointing to v8.
- Keep one server process. Both AI routes share a rolling limit of ten accepted requests per minute and two concurrent provider calls. Configure provider-side quotas before enabling Gemini. Review shared rate limiting before adding replicas.
- Verify both hostnames in staging, including the authentication challenge, static assets, AI responses with the selected models and unchanged v8 routing. Exercise a representative election and PDF/SVG export. Record the deployment revision and proxy route so the new hostname can be withdrawn independently if needed.
