---
title: Your own Gazetteer
description: What Gazetteer is, why it exists, and how to run one so nobody else sees where your trips go
---

# Your own Gazetteer

Gazetteer supplies the places in Surmai's [things to do](/documentation/usage/trip-map#find-things-to-do): museums, parks,
restaurants, hotels and stations. It makes them from [OpenStreetMap](https://www.openstreetmap.org/), the free map of the
world. A gazetteer is an index of places.

> [!TIP]
> **You may not need one.** There is a public Gazetteer of the whole world at
> [gazetteer.surmai.app](https://gazetteer.surmai.app), and Surmai suggests it when you
> [turn on the explorer](/documentation/configuration/maps-and-explorer#things-to-do).

## Why it exists

The places come from [OpenStreetMap](https://www.openstreetmap.org/about), a map of the whole world made by volunteers and
free for everyone. Surmai's first explorer asked for them through
[Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API), which can answer almost any question about that map. Without
these two, there would be no things to do in Surmai.

The public Overpass servers are shared by tens of thousands of people a day, many of whom improve the map with them. Overpass
[asks apps](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html#magnitudes) that would rely on them to run
[a server of their own](https://dev.overpass-api.de/overpass-doc/en/more_info/setup.html). That is a fair request, and
Gazetteer is how Surmai follows it.

It reads the map once a week, keeps what travelers look for, and writes one small file for each square of about 55 km. Your
Surmai fetches the few squares around your trips and searches them itself.

```
OpenStreetMap  ── weekly ──▶  Gazetteer  ── a few squares ──▶  Surmai
```

### What Surmai gains from it

- **The public servers stay free for others.** However much people explore, no search goes to Overpass.
- **It is quick.** Surmai searches its own copy, fast enough to suggest hotels while you type.
- **It keeps working.** The places are already on your server, also when Gazetteer or the internet connection is down.
- **It is more private.** What people look for stays on your server. Only the squares are fetched.
- **It is lighter to run.** The whole world takes about 220 GB of disk, and one country far less. An Overpass server for the
  whole world is recommended to have 500 GB to 1 TB, because it can do far more.

That last part is the trade-off. Overpass answers any question, with data that is minutes old. Gazetteer only knows the
kinds of places Surmai shows, and is up to a week behind. For planning a trip, that is enough.

## Why run your own

- **Privacy.** The public one sees which parts of the world your trips go to. With your own, that stays with you: Gazetteer only
  downloads the map of whole countries, or of the world.
- **Independence.** It keeps working whatever happens to the public one.

One Gazetteer can serve any number of Surmai servers. It needs no account and no database, and knows nothing about your
trips.

## What it takes

The software and the data are free. What it needs is disk space, and one large download at the start:

| Area | First download | Each week | Disk to allow |
|---|---|---|---|
| Iceland | 65 MB | 0.2 MB | 0.2 GB |
| France | 5.1 GB | 40 MB | 12 GB |
| Europe | 33 GB | Not measured | 80 GB |
| The whole world | 96 GB | 0.8 GB | 220 GB |

An update writes a second copy before it removes the first, so allow for both. Add up the numbers if you choose several
areas. For the whole world, use an SSD and expect it to need about 4.5 GB of memory while it updates.

## Run it

### 1. Choose your areas {#choose-your-areas}

Pick the countries you travel to, by their names at [Geofabrik](https://download.geofabrik.de/): the part of the address
after `download.geofabrik.de/`, without the ending. France is `europe/france`. Trips to anywhere else won't have things
to do. `planet` is the whole world.

### 2. Add it next to Surmai

Add the service and its volume to the [compose file](/documentation/installation) that has Surmai in it:

```yaml
volumes:
  surmai_data:
  gazetteer_data: # [!code ++]

services:
  surmai_server:
    # ... as before

  gazetteer: # [!code ++]
    container_name: gazetteer # [!code ++]
    image: ghcr.io/rohitkumbhar/surmai-gazetteer:latest # [!code ++]
    volumes: # [!code ++]
      - gazetteer_data:/data # [!code ++]
    ports: # [!code ++]
      - "9091:8080" # [!code ++]
    restart: always # [!code ++]
    environment: # [!code ++]
      GAZETTEER_AREAS: europe/france, europe/switzerland # [!code ++]
```

Then start it, and follow what it does:

```bash
docker compose up -d gazetteer
```

```bash
docker compose logs -f gazetteer
```

It is ready when the log says `published`. Iceland takes a minute or two. The whole world takes hours, most of it the
download.

`http://localhost:9091` then shows how recent the map is, and how many places it has. Surmai does not need that port, so
you can leave out `ports` if both run in one compose file.

### 3. Connect Surmai

1. Open **Site Settings → Maps & explorer** and turn on the explorer.
2. Choose **Gazetteer** and enter its address:

   | Where Gazetteer runs | Address |
   |---|---|
   | In the same compose file | `http://gazetteer:8080` |
   | On another machine | Its address there, such as `http://192.168.1.20:9091` |

3. Save, and wait for **Everything has arrived**.

To try it, open the map of a trip to one of your areas and select the destination.

> [!WARNING]
> Changing the address replaces the places Surmai has. If the new Gazetteer covers fewer countries, trips to the others
> lose their things to do. What people already added to a trip stays.

## Settings

| Variable | Default | What it is |
|---|---|---|
| `GAZETTEER_AREAS` | Required | `planet`, or areas from Geofabrik separated by commas |
| `GAZETTEER_SCHEDULE` | `weekly` | How often to update: `daily`, `weekly` or `monthly` |
| `GAZETTEER_EXTRA_TAGS` | None | More kinds of places to keep, as [OpenStreetMap tags](https://wiki.openstreetmap.org/wiki/Map_features), such as `craft=brewery`. For other programs that read its files; Surmai does not show them. |

Weekly is enough for most: museums and hotels don't change that fast, and every update writes the whole map file again.

To add a country, change `GAZETTEER_AREAS` and run `docker compose up -d gazetteer`. It makes new files right away, and
Surmai notices within a day, or at once when you choose **Refresh places**.

## Looking after it

- **Updating:** `docker compose pull gazetteer && docker compose up -d gazetteer`. Update Surmai too, in any order.
- **Backups:** there is nothing to back up. Everything in its volume can be made again, but deleting the volume means
  the large download again.
- **When it is down:** Surmai goes on with the places it has. Only new destinations have to wait.
- **On the internet:** it doesn't have to be. Only your Surmai server talks to it, and it has no sign-in.
- **One volume each:** never let two Gazetteers use the same volume.

## If something does not work

| | What to check |
|---|---|
| It keeps restarting | A setting is missing or not valid. The log says which. |
| The log says **the run failed** | The disk may be full, the download cut off, or the name of an area misspelled. It tries again after an hour, and the old files stay in use. |
| Surmai says the source does not answer | The first run may not be finished. Otherwise check the address from inside the Surmai container, where `localhost` means Surmai itself. |

How it works inside, the format of the files, and serving them through a CDN are in
[its readme](https://github.com/rohitkumbhar/surmai/blob/main/gazetteer/README.md).

## Thanks to

Gazetteer is a small layer on top of other people's work:

- **[OpenStreetMap](https://www.openstreetmap.org/)** and everyone who maps for it. The places are
  © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the
  [Open Database License](https://opendatacommons.org/licenses/odbl/).
- **[Overpass](https://dev.overpass-api.de/overpass-doc/en/)**, by Roland Olbricht and contributors. FOSSGIS runs its main
  public servers. Surmai can still use [an Overpass server](/documentation/configuration/maps-and-explorer#overpass).
- **[Osmium](https://osmcode.org/osmium-tool/)** and **[pyosmium](https://osmcode.org/pyosmium/)**, which read the map and
  keep it up to date.
- **[Geofabrik](https://download.geofabrik.de/)**, which offers the map in countries and regions, for free.

Is a museum missing, or are its opening hours wrong? You can
[correct the map](https://www.openstreetmap.org/fixthemap), and everyone who uses it benefits, Surmai included. You can also
[donate to OpenStreetMap](https://supporting.openstreetmap.org/).
