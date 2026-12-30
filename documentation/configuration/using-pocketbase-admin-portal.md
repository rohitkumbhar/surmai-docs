---
title: PocketBase dashboard
description: Logs, backups and settings that are not in Surmai itself
---

# PocketBase dashboard

Surmai is built on [PocketBase](https://pocketbase.io/), which has a dashboard of its own. You rarely need it. It is for
[backups](/documentation/backups-and-upgrades), logs, and a few settings that Surmai does not show.

## Open it

Go to `https://surmai.example.com/_/`, with your own address, and sign in with `SURMAI_ADMIN_EMAIL` and
`SURMAI_ADMIN_PASSWORD` from your compose file.

If you see Surmai instead, the installed app got in the way. Use a private window.

> [!TIP]
> Nobody needs this page to use Surmai. You can block `/_/` in your reverse proxy and only open it from your own network.

## Logs

**Logs** shows what the server did, with errors. Search for the name of a job to see its runs:

| Job | What it does |
|---|---|
| `SyncCurrencyDataJob` | Gets the exchange rates |
| `ImportBookingsFromEmailJob` | Reads the mailbox |
| `FollowFlightsJob` | Follows flights for alerts |

## Backups

**Settings → Backups**. See [Backups and upgrades](/documentation/backups-and-upgrades#pocketbase-backups).

## More than one sign-in provider

Surmai's own page sets up one [OIDC provider](/documentation/configuration/site-configuration#set-up-a-provider). For more, open the `users` collection, then its options, and add them
under **OAuth2**.

## Changing data

> [!CAUTION]
> You can edit any record here, and nothing stops you from breaking a trip. Make a backup first, and leave the
> collections themselves alone: a later version of Surmai expects them the way it made them.
