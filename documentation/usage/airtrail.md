---
title: AirTrail
description: Fill in flights from your AirTrail log, and add the ones you took
---

# AirTrail

[AirTrail](https://github.com/johanohly/AirTrail) is a self-hosted log of the flights you have taken, with maps and
statistics. Surmai can fill in a flight from it, and add a flight to it once you have landed.

> [!NOTE]
> You only see this if your administrator has
> [turned it on](/documentation/configuration/third-party-integrations#airtrail), and while you are online.

**Nothing is synced automatically.** Surmai looks at your log while you fill in a flight, and adds one only when you
press the button.

## Connect your account

1. In AirTrail, open **Settings → Security** and create an API key with `flight.read.own`, `flight.create.own`,
   `reference_data.read` and `profile.read`.
2. In Surmai, open [your profile](/documentation/usage/user-profile) and choose **AirTrail**.
3. Paste the key and choose **Connect**. Surmai shows the name of the account.

**Disconnect** removes the key from Surmai. Flights you added stay in AirTrail.

## Fill in a flight

The form for a new flight has an **AirTrail** box with your flights on that day. Pick another day to see others.

<Shot name="airtrail-form" width="520px" alt="The form for a new flight. The AirTrail box has a flight from Seattle to Lisbon on the chosen day, which filled in the rest" />

Select a flight to fill in its number, airports, airline, times and your seat. Then save as usual.

## Add a flight you took

Once a flight has landed, **Add to AirTrail** appears on it. It adds the flight to your log, with the times it was booked
for and your seat.

<Shot name="airtrail-flight" alt="Two flights on a trip. One is marked In AirTrail, the other has a button to add it" />

A flight that is in your log says **In AirTrail**, with a link to it. **Unlink** makes Surmai forget the connection, for
example after you picked the wrong flight. The flight stays in AirTrail.

Later changes are not passed on, in either direction. If you delete a flight in AirTrail, unlink it in Surmai as well.

## Who sees what

You only see your own log, and nobody else on the trip sees your account or your flights in AirTrail. Everyone on the
trip can add a flight to their own log, also travelers who can't edit the trip.

Your key is in Surmai's database and its backups, **not encrypted**, so whoever runs the server could use it. Exported
trips, calendars, PDFs and [AI assistants](/documentation/mcp/) get nothing from AirTrail.

## If something does not work

| Message | What to do |
|---|---|
| **AirTrail does not accept the API key** | It was deleted or has expired. Make a new one and connect again. |
| **The API key may not do this** | Make a new key with all four permissions above. |
| **Surmai did not hear back from AirTrail** | Look in AirTrail first, as the flight may be there. If it isn't, try again. |
| **AirTrail does not know one of the airports** | Add the airport in AirTrail, or check it on the flight in Surmai. |
| **No flights of yours in AirTrail on this day** | Pick another day. Flights saved with only a month or a year don't show. |
