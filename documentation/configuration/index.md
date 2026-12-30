---
title: Site settings
description: What every section of the site settings is for
prev:
  text: 'Backups and upgrades'
  link: '/documentation/backups-and-upgrades'
next:
  text: 'Sign-in and sign-ups'
  link: '/documentation/configuration/site-configuration'
---

# Site settings

Sign in as the administrator and select the gear in the sidebar. Only administrators see it.

| Section | What it is for |
|---|---|
| **People** | |
| Users | [Invite and remove people, reset a password](/documentation/configuration/managing-users) |
| Travelers | [Merge or delete traveler profiles](/documentation/configuration/managing-users#traveler-profiles) |
| Sign-in | [Who can create an account, and how people sign in](/documentation/configuration/site-configuration) |
| OIDC | [Sign in with Google, Apple, Microsoft or your own provider](/documentation/configuration/site-configuration#set-up-a-provider) |
| Announcements | [A message to everyone](/documentation/configuration/managing-users#announcements) |
| **Data & services** | |
| Datasets | [Places, airports and airlines](/documentation/configuration/loading-datasets) |
| Notifications | [Notifications on phones and computers](/documentation/configuration/notifications) |
| Mail server | [Invitations, verification links and password resets](/documentation/configuration/setting-up-email) |
| **Integrations** | |
| Flights | [Flight routes, status and alerts](/documentation/configuration/third-party-integrations#flights), and [AirTrail](/documentation/configuration/third-party-integrations#airtrail) |
| Maps & explorer | [Where map images come from, and things to do near a destination](/documentation/configuration/maps-and-explorer) |
| Photos | [Albums from your Immich server on trips](/documentation/configuration/photos) |
| **Assistant** | |
| AI provider | [The language model that reads booking emails](/documentation/configuration/importing-booking-from-email#_1-set-up-the-ai-provider) |
| Email import | [Bookings from a mailbox](/documentation/configuration/importing-booking-from-email) |
| MCP Server | [Let people connect an AI assistant](/documentation/mcp/administration) |

A few things can only be changed in the
[PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal).

## What leaves your server

Surmai has no tracking. These are the outside services it uses:

| Service | What it gets | When |
|---|---|---|
| [ExchangeRate-API](https://www.exchangerate-api.com) | Nothing about your trips | Once a day |
| Map images, from OpenStreetMap unless you change it | The area someone looks at, and their IP address | When someone opens a map |
| Gazetteer, `gazetteer.surmai.app` or [your own](/documentation/configuration/gazetteer) | Which parts of the world trips go to, in squares of about 55 km | Only if you turn it on |
| Flight provider | The flight number, and with FlightAware the date | Only if you turn it on |
| Your AirTrail server | The day someone looks for flights on, and the flights they add | Only if you turn it on, and someone connects their account |
| The Immich servers you list | The link of an album, and which of its photos someone looks at | Only if you turn it on, and someone adds an album |
| AI provider | The booking emails people send | Only if you turn it on |
| Push services of browser makers | An encrypted message and the time | Only if you turn it on |
| AI assistants (MCP) | The trips of the person who connects one | Only if you turn it on, and they connect one |
