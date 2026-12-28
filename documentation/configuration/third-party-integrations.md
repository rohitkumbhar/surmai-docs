---
title: Flights
description: Look up flight routes, status and gates, and tell people about changes
---

# Flights

## Choose a provider

With a flight provider, people can type a flight number and have the airports and airline filled in. It is off by
default. Open **Site Settings → Flights** and choose one:

| | adsbdb.com | FlightAware |
|---|---|---|
| Airports and airline from a flight number | Yes | Yes |
| Gate, terminal and delay on the day of the flight | No | Yes |
| Flight alerts | No | Yes |
| Cost | Free, no key | [Paid](https://www.flightaware.com/commercial/aeroapi/), with an API key |

adsbdb.com needs the longer form of a flight number: `DAL3557`, not `DL3557`.

<Shot name="settings-flights" alt="The Flights settings, with FlightAware chosen, flight alerts on and a limit of 900 lookups a month" />

### Status on the day

With FlightAware, a flight shows its status, gate and terminal on the day it leaves. Surmai asks for it while someone
has the trip open, at most once every 10 minutes for each flight.

<Shot name="flight-day-trip" alt="A flight on a trip page, delayed by 35 minutes and leaving from gate N12" />

### Flight alerts

Surmai can also follow flights by itself and [tell people](/documentation/usage/notifications#flight-changes) about a
gate, a delay or a cancellation.

1. Turn on **Tell people when their flight changes** and save.
2. Turn on [notifications on devices](/documentation/configuration/notifications). A flight is only followed when
   someone on it gets flight notifications on a device.

**Every lookup can cost money.** Following one flight that is on time takes about 40, and more when it is late. **Lookups
a month** is the limit, and starts at 900, which is about 20 flights. When it is reached, alerts stop until the next
month. Surmai only counts its own lookups, so set a budget at FlightAware as well.

FlightAware gets the flight number and the date, not who is on the flight.

## Maps

Map images and things to do have [a page of their own](/documentation/configuration/maps-and-explorer).
