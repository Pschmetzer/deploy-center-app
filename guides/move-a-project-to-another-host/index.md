<!-- https://deploycenter.app/guides/move-a-project-to-another-host/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to move a project from one host to another

Set up the project on the new host next to the old one, copy the environment variables, deploy and check it on the new host's own address, and only then change DNS. The old project stays as it is until you are sure, so the way back is changing DNS again. The example moves shop from Vercel to Netlify.

Deploy Center does not create projects, connect repositories or edit DNS: you do those in the dashboards. It helps with the rest. When both hosts have a project called `shop`, write `vercel:shop` and `netlify:shop`.

## 1. Compare the price first

```
deploys move-cost --minutes 300 --gb 40 --current-min 0.01 --current-gb 0.15 --target-min 0.007 --target-gb 0.2
```

It only calculates. Put in your own minutes, traffic and prices; the numbers above are made up. It exits with 1 when the new host costs more.

## 2. Set up the new host

Create the project at the new host and connect the repository there. Then:

```
deploys providers enable netlify
pbpaste | deploys netlify set-key
deploys netlify list
deploys netlify autodeploy-off shop
```

The last line stops pushes from building once you have added the `ignore` line it prints to `netlify.toml` and run it again. See [Netlify](https://deploycenter.app/docs/netlify/).

## 3. Copy the environment variables

```
deploys env pull vercel:shop --target production
deploys env netlify:shop diff .env.shop.production
deploys env netlify:shop set DATABASE_URL
deploys env netlify:shop list
```

`pull` writes a file only you can read and works for Vercel and Render. `diff` names what the new host lacks. `set` asks for the value without showing it. Values a host keeps secret cannot be read back: take them from where you made them. Delete the file afterwards with `rm .env.shop.production`.

## 4. Deploy and check, before the domain moves

```
deploys deploy netlify:shop --dry-run
deploys deploy netlify:shop
deploys watch netlify:shop
deploys verify netlify:shop --url https://shop-example.netlify.app --no-rollback
```

The second line starts a real build and asks first. `verify` asks the address you give it.

## 5. Switch the domain

```
deploys dns-watch shop.example.com --save
deploys domains netlify:shop
deploys dns-check netlify:shop
deploys dns-watch shop.example.com
```

Save the records first. Add the domain to the new project, then set the records `domains` shows at your DNS provider. `dns-check` says `elsewhere` while a name still points at another host. A low TTL a day ahead makes both directions quicker.

**Trade-offs.** For some minutes visitors can reach either host, so both must work with the same database. A schema change between the two deploys breaks that.

## 6. Retire the old project

```
deploys vercel autodeploy-off shop
deploys retire shop
```

The first stops pushes from building on the old host. The second is a checklist (domain, database, crons, keys, hosting, repository); it changes nothing.

## The way back

Set the DNS records back to what `dns-watch` saved. The old project and its last deploy are still there. Keep it until a few normal days have passed.

## Questions

### Does Deploy Center move the project by itself?

No. Creating the project, connecting the repository and changing DNS stay with you. Nothing is built or changed without your command.

### Which hosts can I copy variables from?

`env pull` reads Vercel and Render. `env set` and `env diff` also work with Netlify and Coolify.
