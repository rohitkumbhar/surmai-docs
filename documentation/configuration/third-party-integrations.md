---
title: Flights
description: Look up flight routes, status and gates, tell people about changes, and connect AirTrail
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

## AirTrail

People can fill in flights from their own [AirTrail](https://github.com/johanohly/AirTrail) log, and add the ones they
took. It is off by default, and works without a flight provider. What people see is in
[AirTrail](/documentation/usage/airtrail).

You need AirTrail **3.13 or newer**. From **3.16**, links open the flight itself instead of the map.

1. In the same section, enter the **Address of AirTrail**: where people open it, such as `https://flights.example.com`.
2. If Surmai has to use another address to reach it, enter that under **Address for Surmai**, such as
   `http://airtrail:3000` when both are in the same Docker network.
3. Choose **Check the connection**. It shows the version of AirTrail.
4. Save. People see the change the next time they open Surmai.

<Shot name="settings-airtrail" alt="The AirTrail settings, with an address for people, one for Surmai, and a successful connection check" />

Each person then connects their own account. Their API keys are in Surmai's database and its backups, **not encrypted**.
If those get out, the keys have to be deleted in AirTrail.

Clear the address to turn it off. The keys stay in the database, so ask people to **Disconnect** first if you don't plan
to turn it on again.

## Maps

Map images and things to do have [a page of their own](/documentation/configuration/maps-and-explorer).
