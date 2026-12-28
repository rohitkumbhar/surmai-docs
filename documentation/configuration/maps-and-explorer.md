---
title: Maps and explorer
description: Choose where map images come from, turn on things to do near a destination, and know what each service sees
---

# Maps and explorer

Both are under **Site Settings → Maps & explorer**.

## Map images {#map-images}

The [trip map](/documentation/usage/trip-map) and the [Travel Board](/documentation/usage/travel-board) load their images
from a tile server, which is OpenStreetMap unless you change it. Whoever runs that server can see roughly where your users
are looking, and their IP address.

To use another one, enter:

- **Tile URL template,** such as `https://tile.openstreetmap.org/{z}/{x}/{y}.png`
- **Attribution,** the credit that the provider asks you to show

Until you save this once, Surmai reminds you that you have not chosen. Choose **Use OpenStreetMap** and save to keep it.

## Things to do {#things-to-do}

The destination explorer shows sights, parks, restaurants and hotels on the trip map, and
[finds hotels and addresses by name](/documentation/usage/trip-map#look-up-a-hotel-or-an-address-by-name). It is **off** by
default.

1. Turn on **Enable the destination explorer**.
2. Choose **Gazetteer** and keep the address `https://gazetteer.surmai.app`, or enter that of
   [your own](/documentation/configuration/gazetteer).
3. Save. **Places on this server** shows when everything has arrived, usually within a few minutes.

People see it the next time they open Surmai.

<Shot name="settings-explorer" alt="The Maps and explorer settings, with Gazetteer chosen and 44,000 places on this server" />

| Setting | What it does |
|---|---|
| **Where the places come from** | Gazetteer, or an [Overpass](#overpass) server |
| **Around a destination** | How far to fetch places ahead of time: 10, 25 or 50 km. People can look further, and then wait a moment. |
| **What people can look for** | Hide a kind of place from everyone |
| **Refresh places** | Fetch everything again now. The old places stay in use meanwhile. |

### Which Gazetteer to use

[Gazetteer](/documentation/configuration/gazetteer) turns OpenStreetMap into small files of places that Surmai can fetch.

| | The public one | Your own |
|---|---|---|
| Setting it up | Nothing to do | One more container |
| Areas | The whole world | The ones you choose |
| Sees where your trips go | Yes, Surmai's author runs it | Only you |

**What the public one sees.** The address of your server, and which parts of the world your trips go to or people
explore, in squares of about 55 km. It is not told who travels, when, or what anyone searches for. Browsers never contact it.

### Where the places are kept

Surmai fetches the places around the destinations of current and upcoming trips, and searches its own copy. So exploring
is quick, and goes on working while Gazetteer is down.

- They are in `explorer.db` in the data directory. 50 km around Paris takes about 10 MB.
- They are **not in [backups](/documentation/backups-and-upgrades)**. After a restore, Surmai fetches them again.
- Surmai asks for new places once a day, and only fetches what changed.
- Places that no trip needs are deleted after 30 days. What people added to a trip stays.

### Overpass {#overpass}

Surmai can also get places from an [Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API) server, and servers that
already did keep doing so. This is meant for an Overpass server of your own. The public ones are shared by many people, and
Overpass [asks apps](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html#magnitudes) not to rely on them. Places
can take hours to arrive from there. If you don't run one, use Gazetteer: here is
[why](/documentation/configuration/gazetteer#why-it-exists).

## If something does not work

| | What to check |
|---|---|
| **The source does not answer** | The address, from inside the Surmai container. Surmai keeps trying, and people keep the places they have. |
| **No places for this area** on the map | Your own Gazetteer does not have that area. [Add it](/documentation/configuration/gazetteer#choose-your-areas). |
| A trip has no things to do | The destination has no position. Load the [datasets](/documentation/configuration/loading-datasets), then pick it again. |
| Hotels are missing | Your own Gazetteer is an older version. Update it, then choose **Refresh places**. |
