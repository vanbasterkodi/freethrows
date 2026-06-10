# Free Throw Dashboard — shared board on Netlify

A shared free-throw tracker. Anyone with the link can view and edit; updates
appear for everyone within a few seconds. Data lives in **Netlify Blobs**
(Netlify's built-in storage) — no database to set up, no third-party account,
and no secret keys in the page.

## What's in here

```
index.html                     the dashboard
netlify/functions/data.mjs     the shared read/write API (/api/data)
package.json                   declares the Netlify Blobs dependency
netlify.toml                   tells Netlify where things live
```

## Deploy (easiest — no terminal needed)

A shared backend needs a build step, so the drag-and-drop method won't install
the function's dependency. Use a Git connection instead:

1. Put this folder in a GitHub repo (github.com → New repository → upload the files).
2. Go to app.netlify.com → **Add new site → Import an existing project**.
3. Pick your repo. Leave the build command empty; set **Publish directory** to `.`
   (Netlify also reads this from `netlify.toml`).
4. Click **Deploy**. Netlify installs `@netlify/blobs`, publishes the page, and
   wires up the function automatically.
5. Open the site URL and share it with your team.

## Deploy with the Netlify CLI (alternative)

```bash
npm install
npm install -g netlify-cli
netlify deploy --prod
```

## Notes

- **Shared, open editing.** Anyone with the link can edit, by design. There's no
  login. If you want to limit edits, the simplest add-on is a shared passphrase
  checked inside `data.mjs` before a save is accepted — ask and it can be added.
- **Conflicts.** Saves are last-write-wins. The page refreshes from the server
  every few seconds and won't overwrite a field while you're typing, so normal
  team use is fine; simultaneous edits to the same number can still clobber.
- **Run it locally first (optional):** `netlify dev` serves the page and function
  together at http://localhost:8888.
```
