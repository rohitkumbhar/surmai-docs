---
title: Datasets
description: Load the places, airports and airlines that Surmai searches
---

# Datasets

Surmai comes with three lists. A new server starts without them, so that it starts quickly.

<Shot name="settings-datasets" alt="The Datasets page, with 197,378 places, 5,586 airports and 1,970 airlines loaded" />

| Dataset | What it is used for | Source |
|---|---|---|
| **World Places** | Destinations, their time zones and their position on a map | [countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database) and [OpenStreetMap](https://www.openstreetmap.org/copyright) |
| **World Airports** | Airports in flight forms, their time zones, and the distance flown | [OurAirports](https://ourairports.com/data/) |
| **World Airlines** | Airlines in flight forms | [OpenTravelData](https://github.com/opentraveldata/opentraveldata) |

Open **Site Settings → Datasets** and select the button next to each one. The places can take a few minutes.

Load all three, ideally before the first trip. Without them there is nothing to search, and Surmai knows the time zone
of fewer bookings.

## New versions

A list you have loaded stays up to date by itself. When a new version of Surmai brings a newer one, the first start after
the update loads it in the background, and saving can be slow until that is done. If it fails, administrators get a
notification, and Surmai tries again when it restarts.

Your trips don't change. A booking keeps the place, airport and airline it was saved with.

**Reload** loads a list again. You only need it when something went wrong.
