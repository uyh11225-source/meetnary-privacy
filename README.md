# Meetnary legal pages (static)

Publish the contents of this folder to a **separate** GitHub Pages site (suggested repository name: `meetnary-privacy`).

## Suggested public URLs (after you create the repo and enable Pages)

- `https://<github-username>.github.io/meetnary-privacy/`
- `https://<github-username>.github.io/meetnary-privacy/privacy-policy.html`
- `https://<github-username>.github.io/meetnary-privacy/terms.html`

Do **not** point the mobile app to these URLs until Pages is live.

## App configuration (when deployed)

Set environment variable for builds:

`EXPO_PUBLIC_PRIVACY_POLICY_URL=https://<github-username>.github.io/meetnary-privacy/privacy-policy.html`

Optional terms URL (not wired in app UI yet):

`EXPO_PUBLIC_TERMS_URL=.../terms.html`