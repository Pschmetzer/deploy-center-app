<!-- https://deploycenter.app/guides/change-environment-variables-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to change environment variables in production from the terminal

A wrong variable breaks the next build, and the dashboard is a different one for every host. `deploys env` changes variables from the terminal, asks first, never shows a value and starts no deploy.

A change counts from the **next** deploy. What is live keeps the old value until you deploy.

## 1. Look before you change

```
deploys env example-web list                    # names and where they apply, never a value
deploys env example-web diff                    # names in production but not in preview
deploys env example-web diff .env.production    # names your file has and the host lacks
```

`list` and `diff` with a file work with Vercel, Render, Netlify, Coolify and DigitalOcean. `diff` without a file, production against preview, works with Vercel only.

## 2. Set or remove one variable

```
deploys env example-web set API_URL             # asks for the value, not shown
printf %s "$VALUE" | deploys env example-web set API_URL --target preview --yes
deploys env example-web rm OLD_FLAG
```

The value comes from stdin or a hidden prompt, never from the command line, so it does not land in your shell history. `set` without `--target` means production. A removed value cannot be read back: copy it somewhere safe first if you may need it.

Vercel, Render, Netlify and Coolify can be changed this way. DigitalOcean starts a deployment when a variable is changed through its API, so `deploys env` refuses and you change it in the dashboard.

## 3. A whole .env file (pull: Vercel and Render, push: Vercel)

```
deploys env pull example-web --target preview   # Vercel: writes .env.example-web.preview
deploys env push example-web .env.example-web.preview --target preview          # shows the plan, changes nothing
deploys env push example-web .env.example-web.preview --target preview --yes
```

Render has one environment per service, so pull with `--target production`: `deploys env pull my-service --target production`. Pushing a file works with Vercel only.

Push sends only the values that differ and reads them back afterwards. An empty value in the file does not clear one the host has unless you add `--allow-empty`. For a way back, add `--backup old.env`: the values about to be replaced are written to that file first (readable by you only), and pushing it restores them. Sensitive variables cannot be read back, so they have no backup.

`deploys env example-web diff .env.example --target preview` names what that environment lacks.

The pulled file holds secrets. Do not commit it; the command warns when git would.

## Questions

### Does changing a variable deploy anything?

No. It counts from the next deploy, which you start yourself.

### Where is the change recorded?

The names of the variables go into the deploy journal, never the values.

### How do I undo it?

Set the old value again. Deploy Center keeps no copy of values, so keep your own if it cannot be created anew.
