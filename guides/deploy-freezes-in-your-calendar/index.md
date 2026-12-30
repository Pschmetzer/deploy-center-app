<!-- https://deploycenter.app/guides/deploy-freezes-in-your-calendar/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy freezes and planned deploys in your team calendar

`deploys calendar` writes the closed times of your deploy window and the planned runs (the daily deploy, prepare, deploy-at, the nightly check) as an .ics calendar for the next 30 days. Import it into Google Calendar, Apple Calendar or Outlook, and a freeze sits next to the release meeting instead of in a file nobody opens. `deploys freeze import` goes the other way: holidays from a calendar become freeze days. Exporting deploys nothing and changes nothing.

## 1. Export the calendar

```
deploys calendar                        # the next 30 days, to the terminal
deploys calendar --days 90 --out deploys.ics
deploys calendar --freezes-only         # only the closed times
```

One event "Deploys closed" per closed period of the window, with its reason as the text; one event of 15 minutes per planned run, "Deploy Center: daily" and so on. A day skipped with `schedule skip-next` is left out. A part of it (made-up dates):

```
BEGIN:VEVENT
SUMMARY:Deploys closed
DTSTART;TZID=Europe/Berlin:20270108T150000
DTEND;TZID=Europe/Berlin:20270109T000000
DESCRIPTION:release freeze
END:VEVENT
BEGIN:VEVENT
SUMMARY:Deploy Center: daily
DTSTART:20270111T080000Z
DTEND:20270111T081500Z
END:VEVENT
```

## 2. Times and zones

Closed times are in the window's own local time: with a `tz` in the window they carry that zone, without one they are floating times that every calendar shows as written. Planned runs are in UTC, as the scheduler runs them. `--days` goes up to 366; planned runs reach 31 days ahead at most.

## 3. Holidays into the window

```
deploys freeze import holidays.ics --dry-run   # show the rules first
deploys freeze import holidays.ics
```

All-day events close their days; a timed event of one day closes those hours; a longer one, or one in UTC, closes whole days. Past events and repeating ones are left out (with a count); add those with `deploys freeze add`.

## 4. Share it

Write the file to a folder your calendar subscribes to, or regenerate it from a scheduled job with `--out`, which replaces the file in one step. Set up the window itself first: [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/).

## Questions

### Does deploys calendar change the window?

No. It reads `window.json` and the schedule and writes a file only with `--out`. Nothing starts a build, a deploy or a rollback; `freeze import` is the one that changes the window, and `--dry-run` shows the rules first.

### Does a calendar event close deploys?

Only after `deploys freeze import`. The exported file is a picture of the window, not its source.

### Which calendars read the file?

Any that imports iCalendar (.ics): Google Calendar, Apple Calendar, Outlook, Thunderbird.
