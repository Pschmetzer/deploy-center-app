// The shut-off script generator (English and German page). Runs in the browser; nothing is sent anywhere.
// It writes two bash scripts for the host you pick: one that stops builds on push, one that undoes it.
// No key is typed in: the scripts read it from an environment variable. Every typed value is checked
// against a short list of allowed characters before it goes into a script, so it cannot add a command.
// tests/site/shutdown-script.mjs runs what it writes, against a stand-in for curl.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var test = typeof module !== 'undefined' && !!module.exports;
  if (!test && !$('host')) return;
  var de = !test && (document.documentElement.lang || 'en').slice(0, 2) === 'de';
  var T = de ? {
    bad: 'enthält Zeichen, die hier nicht erlaubt sind', need: 'fehlt', copied: 'Kopiert', failed: 'Kopieren fehlgeschlagen',
    ready: 'Skripte für diesen Host sind bereit.', fix: 'Bitte prüfen: ', fill: 'Fülle die Felder aus, dann erscheinen die Skripte.', linked: 'Link kopiert'
  } : {
    bad: 'has characters that are not allowed here', need: 'is missing', copied: 'Copied', failed: 'Copy failed',
    ready: 'The scripts for this host are ready.', fix: 'Please check: ', fill: 'Fill in the fields to get the scripts.', linked: 'Link copied'
  };

  var NAME = /^[A-Za-z0-9._-]{1,100}$/;
  var ID = /^[A-Za-z0-9_-]{1,64}$/;
  var BRANCH = /^[A-Za-z0-9._\/-]{1,100}$/;
  var URLRE = /^https:\/\/[A-Za-z0-9.-]{1,100}(:[0-9]{1,5})?$/;

  function L(en, d) { return de ? d : en; }
  var head = function (what) {
    return '#!/usr/bin/env bash\n# ' + what + '\n# Nothing here deploys or deletes anything; it changes one switch.\nset -euo pipefail\n';
  };

  // The key reaches curl on its standard input (-K -), never as an argument: those are visible to every process list.
  function auth(token) { return 'api() { curl -sS -f -K - "$@" <<<"header = \\"Authorization: Bearer $' + token + '\\""; }\n'; }

  // The off scripts note the old value once (also "off"); an undo script without that note changes nothing.
  var KEEP_NOW = '[ -f "$BACKUP" ] || echo "$now" > "$BACKUP"\n';
  var NEED_BACKUP = '[ -f "$BACKUP" ] || { echo "$BACKUP is missing: nothing changed. Run the off script first, in this folder, or set it in the host\'s settings." >&2; exit 1; }\n';

  var HOSTS = {
    vercel: {
      label: 'Vercel',
      fields: [
        { id: 'name', label: L('Project name', 'Projektname'), re: NAME, req: true, ph: 'my-shop' },
        { id: 'team', label: L('Team ID (optional, team_…)', 'Team-ID (optional, team_…)'), re: ID, req: false, ph: 'team_abc123' }
      ],
      off: function (v) {
        return head('Vercel: stop deploying on push by disconnecting the Git repo of ' + v.name) + vercelCommon(v) +
          '# The repo is read from Vercel and kept in a file, so the undo script connects exactly that one again.\n' +
          'info="$(api "https://api.vercel.com/v9/projects/$NAME$QS")"\n' +
          'if [ "$(echo "$info" | jq \'.link == null\')" = true ]; then echo "$NAME is not connected to a Git repo: nothing changed."; exit 0; fi\n' +
          'link="$(echo "$info" | jq -c \'.link | select(.type == "github" and .org and .repo) | {type, repo: "\\(.org)/\\(.repo)"}\')"\n' +
          '[ -n "$link" ] || { echo "$NAME is not connected to a GitHub repo this script can connect again: nothing changed. Use Settings > Git in Vercel." >&2; exit 1; }\n' +
          'echo "$link" > "$BACKUP"\n' +
          'api -X DELETE "https://api.vercel.com/v9/projects/$NAME/link$QS"\necho\necho "$NAME no longer deploys on push. The repo is noted in $BACKUP. Deploy by hand with: vercel deploy --prod"\n';
      },
      undo: function (v) {
        return head('Vercel: connect the Git repo of ' + v.name + ' again, so every push deploys') + vercelCommon(v) +
          '[ -f "$BACKUP" ] || { echo "$BACKUP is missing: run the off script first, in this folder (or connect the repo under Settings > Git in Vercel)." >&2; exit 1; }\n' +
          'api -X POST "https://api.vercel.com/v9/projects/$NAME/link$QS" \\\n  -H "Content-Type: application/json" \\\n  -d @"$BACKUP"\necho\necho "$NAME deploys on push again."\nrm "$BACKUP"\n';
      }
    },
    render: {
      label: 'Render',
      fields: [{ id: 'name', label: L('Service name', 'Service-Name'), re: NAME, req: true, ph: 'api' }],
      off: function (v) { return render(v, 'off', 'turn auto-deploy off'); },
      undo: function (v) { return render(v, 'undo', 'put auto-deploy back to what it was'); }
    },
    netlify: {
      label: 'Netlify',
      fields: [{ id: 'name', label: L('Project ID (Project configuration → General)', 'Projekt-ID (Project configuration → General)'), re: ID, req: true, ph: '1a2b3c4d-…' }],
      off: function (v) { return netlify(v, true, 'stop builds on push'); },
      undo: function (v) { return netlify(v, false, 'put builds on push back to what they were'); }
    },
    cloudflare: {
      label: 'Cloudflare Pages',
      fields: [{ id: 'name', label: L('Project name', 'Projektname'), re: NAME, req: true, ph: 'my-site' }],
      off: function (v) {
        return head('Cloudflare Pages: stop builds on push for ' + v.name + ' (production and previews)') + cfCommon(v) +
          '# Keep what the settings were, so the undo script puts back exactly that. A file that is already there\n' +
          '# is the first, true state: it is never overwritten (a second run would only see "off").\n' +
          'BACKUP="cloudflare-$CLOUDFLARE_ACCOUNT_ID-$NAME.before.json"\n' +
          'info="$(api "$API")"\n' +
          'if [ "$(echo "$info" | jq \'.result.source == null\')" = true ]; then echo "$NAME is not connected to a Git repo (a direct upload project): nothing changed."; exit 0; fi\n' +
          'if [ -f "$BACKUP" ]; then echo "Keeping the saved state in $BACKUP (an earlier run of this script wrote it)"\n' +
          'else echo "$info" | jq -c \'.result.source.config | {production_deployments_enabled, preview_deployment_setting}\' > "$BACKUP.tmp"; mv "$BACKUP.tmp" "$BACKUP"; fi\n' +
          'body="$(echo "$info" | jq -c \'{source:{type:.result.source.type, config:(.result.source.config + {production_deployments_enabled:false, preview_deployment_setting:"none"})}}\')"\n' +
          'api -X PATCH "$API" -H "Content-Type: application/json" -d "$body" >/dev/null\n' +
          'echo "$NAME no longer builds on push. The old settings are in $BACKUP"\n';
      },
      undo: function (v) {
        return head('Cloudflare Pages: build ' + v.name + ' on push again') + cfCommon(v) +
          '# The settings the off script kept.\n' +
          'BACKUP="cloudflare-$CLOUDFLARE_ACCOUNT_ID-$NAME.before.json"\n' + NEED_BACKUP +
          'before="$(cat "$BACKUP")"\n' +
          'info="$(api "$API")"\n' +
          'body="$(echo "$info" | jq -c --argjson b "$before" \'{source:{type:.result.source.type, config:(.result.source.config + $b)}}\')"\n' +
          'api -X PATCH "$API" -H "Content-Type: application/json" -d "$body" >/dev/null\n' +
          'rm "$BACKUP"\n' +
          'echo "$NAME builds on push again."\n';
      }
    },
    amplify: {
      label: 'AWS Amplify',
      fields: [
        { id: 'name', label: L('App ID', 'App-ID'), re: ID, req: true, ph: 'd1a2b3c4d5e6f7' },
        { id: 'branch', label: L('Branch', 'Branch'), re: BRANCH, req: true, ph: 'main', def: 'main' }
      ],
      off: function (v) {
        return head('AWS Amplify: stop auto-build for branch ' + v.branch + ' of app ' + v.name) +
          amplifyCommon(v) +
          'now="$(aws amplify get-branch --app-id "$APP_ID" --branch-name "$BRANCH" --query branch.enableAutoBuild --output json)"\n' +
          KEEP_NOW +
          'aws amplify update-branch --app-id "$APP_ID" --branch-name "$BRANCH" --no-enable-auto-build\n' +
          'echo "$BRANCH no longer builds on push. Build by hand with: aws amplify start-job --app-id $APP_ID --branch-name $BRANCH --job-type RELEASE"\n';
      },
      undo: function (v) {
        return head('AWS Amplify: put auto-build of branch ' + v.branch + ' of app ' + v.name + ' back to what it was') +
          amplifyCommon(v) + NEED_BACKUP +
          'if [ "$(cat "$BACKUP")" = true ]; then FLAG=--enable-auto-build; else FLAG=--no-enable-auto-build; fi\n' +
          'aws amplify update-branch --app-id "$APP_ID" --branch-name "$BRANCH" "$FLAG"\n' +
          'echo "Done: auto-build of $BRANCH is as before ($(cat "$BACKUP"))."\n' +
          'rm "$BACKUP"\n';
      }
    },
    digitalocean: {
      label: 'DigitalOcean App Platform',
      fields: [{ id: 'name', label: L('App ID (a UUID)', 'App-ID (eine UUID)'), re: ID, req: true, ph: '00000000-0000-0000-0000-000000000000' }],
      off: function (v) {
        return head('DigitalOcean App Platform: set deploy_on_push to false everywhere in app ' + v.name) +
          ': "${DIGITALOCEAN_TOKEN:?set DIGITALOCEAN_TOKEN to an API token}"\n' +
          "APP_ID='" + v.name + "'\nAPI=\"https://api.digitalocean.com/v2/apps/$APP_ID\"\n" + auth('DIGITALOCEAN_TOKEN') +
          '# Only the push flags are changed. The spec as it was is kept once (an existing file is the first, true state\n' +
          '# and is never overwritten), written to a temporary file first so a failed request cannot empty it.\n' +
          'BACKUP="app-$APP_ID.spec.before.json"\n' +
          'api "$API" | jq \'.app.spec\' > "$BACKUP.new"\n' +
          'if [ -f "$BACKUP" ]; then rm "$BACKUP.new"; echo "Keeping the saved spec in $BACKUP (an earlier run wrote it)"; else mv "$BACKUP.new" "$BACKUP"; fi\n' +
          'api "$API" | jq \'{spec: (.app.spec | walk(if type == "object" and ((.deploy_on_push | type) == "boolean") then .deploy_on_push = false\n' +
          '   elif type == "object" and ((.deploy_on_push | type) == "object") then .deploy_on_push.enabled = false else . end))}\' > "app-$APP_ID.spec.off.json"\n' +
          'api -X PUT "$API" -H "Content-Type: application/json" -d @"app-$APP_ID.spec.off.json" >/dev/null\n' +
          'rm "app-$APP_ID.spec.off.json"\n' +
          'echo "App $APP_ID no longer deploys on push. Saving the spec changes made a DigitalOcean deployment (current commit) start once; the old push flags are in $BACKUP"\n';
      },
      undo: function (v) {
        return head('DigitalOcean App Platform: put back the push flags of app ' + v.name + ' that the off script saved') +
          ': "${DIGITALOCEAN_TOKEN:?set DIGITALOCEAN_TOKEN to an API token}"\n' +
          "APP_ID='" + v.name + "'\nAPI=\"https://api.digitalocean.com/v2/apps/$APP_ID\"\n" + auth('DIGITALOCEAN_TOKEN') +
          'BACKUP="app-$APP_ID.spec.before.json"\n' +
          '[ -f "$BACKUP" ] || { echo "$BACKUP is missing: run the off script first, in this folder" >&2; exit 1; }\n' +
          '# Only the push flags come back, matched by component name; anything changed in the app since (environment, sizes,\n' +
          '# domains, components added or removed) stays as it is now.\n' +
          'api "$API" | jq --slurpfile b "$BACKUP" \'$b[0] as $b | {spec: (.app.spec | with_entries(\n' +
          '   if (.value | type) != "array" then . else .key as $k | .value |= map(if type != "object" or .name == null then . else .name as $n\n' +
          '   | ([$b[$k][]? | select(type == "object" and .name == $n)][0]) as $o\n' +
          '   | reduce (($o // {}) | paths | select(.[-1] == "deploy_on_push")) as $p (.;\n' +
          '       if getpath($p) == null then . elif ($o | getpath($p) | type) == "object" then setpath($p + ["enabled"]; $o | getpath($p + ["enabled"]))\n' +
          '       else setpath($p; $o | getpath($p)) end) end) end))}\' > "app-$APP_ID.spec.on.json"\n' +
          'api -X PUT "$API" -H "Content-Type: application/json" -d @"app-$APP_ID.spec.on.json" >/dev/null\n' +
          'rm "app-$APP_ID.spec.on.json" "$BACKUP"\n' +
          'echo "App $APP_ID deploys on push again as before (one deployment may start, as the spec changed)."\n';
      }
    },
    coolify: {
      label: 'Coolify',
      fields: [
        { id: 'url', label: L('Coolify address', 'Coolify-Adresse'), re: URLRE, req: true, ph: 'https://coolify.example.com' },
        { id: 'name', label: L('Application UUID', 'Application-UUID'), re: ID, req: true, ph: 'abc123def456' }
      ],
      off: function (v) { return coolify(v, true, 'turn Auto Deploy off'); },
      undo: function (v) { return coolify(v, false, 'put Auto Deploy back to what it was'); }
    }
  };

  function vercelCommon(v) {
    return ': "${VERCEL_TOKEN:?set VERCEL_TOKEN to a Vercel access token}"\n' +
      "NAME='" + v.name + "'\n" + (v.team ? "TEAM='" + v.team + "'\nQS=\"?teamId=$TEAM\"\n" : 'QS=""\n') +
      'BACKUP="vercel-' + (v.team ? v.team + '-' : '') + '$NAME.before.json"\n' + auth('VERCEL_TOKEN');
  }
  function render(v, mode, what) {
    var off = mode === 'off';
    return head('Render: ' + what + ' for the service named ' + v.name) +
      ': "${RENDER_API_KEY:?set RENDER_API_KEY to a Render API key}"\n' +
      "NAME='" + v.name + "'\n" + auth('RENDER_API_KEY') +
      'svc="$(api "https://api.render.com/v1/services?limit=100" \\\n  | jq -c --arg n "$NAME" \'[.[].service | select(.name == $n)][0] // empty\')"\n' +
      '[ -n "$svc" ] || { echo "No service named $NAME in the first 100 services" >&2; exit 1; }\n' +
      'ID="$(echo "$svc" | jq -r .id)"\n' +
      'BACKUP="render-$ID.before.txt"\n' +
      (off
        ? '# What the service did before (commit, checksPass or off), kept once: an existing file is the first, true state.\n' +
          'now="$(echo "$svc" | jq -r \'.autoDeployTrigger // (if .autoDeploy == "yes" then "commit" else "off" end)\')"\n' +
          KEEP_NOW + 'MODE=off\n'
        : '# The setting the off script kept.\n' + NEED_BACKUP + 'MODE="$(cat "$BACKUP")"\n') +
      'api -X PATCH "https://api.render.com/v1/services/$ID" -H "Content-Type: application/json" \\\n  -d "{\\"autoDeployTrigger\\":\\"$MODE\\"}" >/dev/null\n' +
      (off ? '' : 'rm "$BACKUP"\n') +
      'echo "Done: autoDeployTrigger of $NAME is $MODE."\n';
  }
  function netlify(v, off, what) {
    return head('Netlify: ' + what + ' for site ' + v.name) +
      ': "${NETLIFY_AUTH_TOKEN:?set NETLIFY_AUTH_TOKEN to a personal access token}"\n' +
      "SITE_ID='" + v.name + "'\nAPI=\"https://api.netlify.com/api/v1/sites/$SITE_ID\"\n" +
      'BACKUP="netlify-$SITE_ID.before.txt"\n' + auth('NETLIFY_AUTH_TOKEN') +
      (off
        ? 'now="$(api "$API" | jq \'.build_settings.stop_builds == true\')"\n' +
          KEEP_NOW + 'STOP=true\n'
        : NEED_BACKUP + 'STOP="$(cat "$BACKUP")"\n') +
      'api -X PATCH "$API" -H "Content-Type: application/json" \\\n  -d "{\\"build_settings\\":{\\"stop_builds\\":$STOP}}" >/dev/null\n' +
      (off ? '' : 'rm "$BACKUP"\n') +
      'echo "Done: stop_builds of $SITE_ID is $STOP."\n';
  }
  function cfCommon(v) {
    return ': "${CLOUDFLARE_API_TOKEN:?set CLOUDFLARE_API_TOKEN (permission: Cloudflare Pages, Edit)}"\n' +
      ': "${CLOUDFLARE_ACCOUNT_ID:?set CLOUDFLARE_ACCOUNT_ID}"\n' +
      "NAME='" + v.name + "'\nAPI=\"https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects/$NAME\"\n" + auth('CLOUDFLARE_API_TOKEN');
  }
  function coolify(v, off, what) {
    return head('Coolify: ' + what + ' for application ' + v.name) +
      ': "${COOLIFY_TOKEN:?set COOLIFY_TOKEN to an API token}"\n' +
      "COOLIFY_URL='" + v.url + "'\nAPP_UUID='" + v.name + "'\nAPI=\"$COOLIFY_URL/api/v1/applications/$APP_UUID\"\n" +
      'BACKUP="coolify-$APP_UUID.before.txt"\n' + auth('COOLIFY_TOKEN') +
      (off
        ? 'now="$(api "$API" | jq \'.settings.is_auto_deploy_enabled != false\')"\n' +
          KEEP_NOW + 'AUTO=false\n'
        : NEED_BACKUP + 'AUTO="$(cat "$BACKUP")"\n') +
      'api -X PATCH "$API" -H "Content-Type: application/json" \\\n  -d "{\\"is_auto_deploy_enabled\\": $AUTO}" >/dev/null\n' +
      (off ? '' : 'rm "$BACKUP"\n') +
      'echo "Done: is_auto_deploy_enabled of $APP_UUID is $AUTO."\n';
  }
  function amplifyCommon(v) {
    return "APP_ID='" + v.name + "'\nBRANCH='" + v.branch + "'\n" + 'BACKUP="amplify-$APP_ID-${BRANCH//\\//%}.before.txt"\n';
  }

  // A link carries the host and the fields after the "#": that part never reaches a server. A value is taken only
  // when it passes the same check as a typed one.
  function toLink(host, v) {
    var q = new URLSearchParams({ host: host });
    HOSTS[host].fields.forEach(function (f) { if (v[f.id] && f.re.test(v[f.id])) q.set(f.id, v[f.id]); });
    return '#' + q.toString();
  }
  // A pasted address often ends in "/": the script appends the path itself.
  function clean(id, val) { val = String(val || '').trim(); return id === 'url' ? val.replace(/\/+$/, '') : val; }
  function fromLink(hash) {
    var q = new URLSearchParams(String(hash || '').replace(/^#/, '')), host = q.get('host'), v = {};
    if (!Object.prototype.hasOwnProperty.call(HOSTS, host)) return null;
    HOSTS[host].fields.forEach(function (f) { var val = clean(f.id, q.get(f.id)); if (val && f.re.test(val)) v[f.id] = val; });
    return { host: host, values: v };
  }

  if (test) {
    Object.defineProperty(HOSTS, 'link', { value: { to: toLink, from: fromLink } }); // not a host: left out of Object.keys
    module.exports = HOSTS; return;
  }

  var sel = $('host'), box = $('fields'), msg = $('gen-msg');
  Object.keys(HOSTS).forEach(function (k) {
    var o = document.createElement('option'); o.value = k; o.textContent = HOSTS[k].label; sel.appendChild(o);
  });

  var touched = {}; // a missing field is only reported once it was typed in

  function values() {
    var v = {};
    HOSTS[sel.value].fields.forEach(function (f) { v[f.id] = clean(f.id, $('f-' + f.id).value); });
    return v;
  }
  function address() {
    try { history.replaceState(null, '', toLink(sel.value, values())); } catch (e) { /* no history API access */ }
  }

  function drawFields(given) {
    var h = HOSTS[sel.value];
    touched = {};
    box.textContent = '';
    h.fields.forEach(function (f) {
      var wrap = document.createElement('div'); wrap.className = 'field';
      var lab = document.createElement('label'); lab.htmlFor = 'f-' + f.id; lab.textContent = f.label;
      var inp = document.createElement('input'); inp.type = 'text'; inp.id = 'f-' + f.id; inp.className = 'gen-in';
      inp.autocomplete = 'off'; inp.spellcheck = false; inp.placeholder = f.ph || ''; if (f.def) inp.value = f.def;
      if (given && given[f.id]) inp.value = given[f.id];
      inp.addEventListener('input', function () { touched[f.id] = true; update(); address(); });
      var fh = document.createElement('div'); fh.className = 'fh'; fh.appendChild(lab);
      wrap.appendChild(fh); wrap.appendChild(inp); box.appendChild(wrap);
    });
    update();
  }

  function say(text) { if (msg.textContent !== text) msg.textContent = text; }

  function update() {
    var h = HOSTS[sel.value], v = values(), problems = [], waiting = false;
    h.fields.forEach(function (f) {
      var val = v[f.id], problem = '';
      if (!val) { if (f.req) { waiting = true; if (touched[f.id]) problem = f.label + ' ' + T.need; } }
      else if (!f.re.test(val)) problem = f.label + ' ' + T.bad;
      $('f-' + f.id).setAttribute('aria-invalid', String(!!problem));
      if (problem) problems.push(problem);
    });
    if (problems.length || waiting) {
      say(problems.length ? T.fix + problems.join('; ') : T.fill);
      $('off').textContent = ''; $('undo').textContent = '';
      $('out').hidden = true;
      return;
    }
    $('off').textContent = h.off(v);
    $('undo').textContent = h.undo(v);
    $('out').hidden = false;
    say(T.ready);
  }

  function copyBtn(btn, text, ok) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var done = function (t) { btn.textContent = t; msg.textContent = t; setTimeout(function () { btn.textContent = label; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text()).then(function () { done(ok); }, function () { done(T.failed); });
      else done(T.failed);
    });
  }
  function open_() {
    var link = fromLink(location.hash);
    if (link) sel.value = link.host;
    drawFields(link && link.values);
  }
  copyBtn($('copy-off'), function () { return $('off').textContent; }, T.copied);
  copyBtn($('copy-undo'), function () { return $('undo').textContent; }, T.copied);
  copyBtn($('copy-link'), function () { address(); return location.href; }, T.linked);
  sel.addEventListener('change', function () { drawFields(); address(); });
  window.addEventListener('hashchange', function () { if (fromLink(location.hash)) open_(); });
  open_();
})();
