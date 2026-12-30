---
title: Planning a trip
description: Create a trip, and add transportation, lodging, activities and documents
---

# Planning a trip

## Create a trip

Select **New Trip** on the home page, or press `N`. A trip needs a name, at least one destination, and its dates. You
can add who is going and a budget now or later.

## Add your bookings

The **Organization** tab has everything that is booked or planned.

<Shot name="trip" alt="The Organization tab of a trip, with a row for each booking and a button for each kind to add" />

| Section | What you can add |
|---|---|
| **Transportation** | Flight, train, bus, car, boat, cruise, bike, car rental, parking |
| **Lodging** | Hotel, rental, home, camp site |
| **Activities** | Anything you do there, from a museum to a dinner |

Select a button, such as **Flight**, and fill in the form:

<Shot name="add-flight" width="520px" alt="The form for a new flight, with its number, confirmation code, airports, times, airline, seats, cost, travelers and attachments" />

- **Flight Number** can fill in the airports and the airline, if your server
  [looks up flights](/documentation/configuration/third-party-integrations). You can also fill in a flight from
  [your AirTrail log](/documentation/usage/airtrail).
- **Name** and **Address** of a lodging can [find a hotel by its name](/documentation/usage/trip-map#look-up-a-hotel-or-an-address-by-name),
  if your server has the explorer turned on.
- **Booked by** says whose name the booking is in, so you know who to ask at the check-in desk.
- **Cost** is also added to the trip's [expenses](/documentation/usage/expense-tracking). **Paid by** appears below it once
  there is an amount, and is used to [settle up](/documentation/usage/expense-tracking#settle-up).
- **Travelers** says who a booking is for. Leave it empty when it is for everyone.
- **Attachments** keeps the ticket or confirmation with the booking.

Each row has buttons to edit and delete it. **⋯** has the rest, such as duplicating it.

> [!TIP]
> Your server may be able to read booking emails. Forward a confirmation to the address your administrator gives you, and
> Surmai adds it to the trip with those dates. On [Surmai Go](/documentation/surmai-go) that is `assistant@surmai.app`,
> from the email address of your account. Check what it added: it can get things wrong.

## Cruises

A cruise is one booking, with its ship, cabin and every port it calls at.

<Shot name="cruise-form" width="520px" alt="The form for a cruise, with the cruise line, ship, ports of embarkation and disembarkation, and the first port of call" />

1. Choose **Cruise** and enter the cruise line, the ship, and where and when it starts and ends.
2. Choose **Add port** for each stop, with its arrival and when everyone has to be back on board. An all-aboard time on a
   later day makes it an overnight stay. Mark a **Tender port** if small boats take you to the shore.
3. Leave **Add the ports to the trip's destinations** ticked to plan things to do in them. If you remove a port later,
   remove its destination under **Edit Trip** too.

**Enter ship time**, as it is in the daily program. The clocks on board can differ from those in the port.

The [itinerary](/documentation/usage/calendar-integration) then shows each day in port or at sea, the
[map](/documentation/usage/trip-map) shows the route, and the nights on board count as covered.

<Shot name="cruise-map" alt="A cruise from Miami on the map, with its route through Nassau, George Town and Cozumel and the times in each port" />

Pick each port from the list. Private islands of cruise lines are often not in it. You can still use the name you typed,
but the port is then not on the map.

## Times are local

Enter every time as it is on the ticket, in the local time of the place. Surmai shows it the same way wherever you are,
so a flight that lands at 18:48 always says 18:48.

Surmai finds the time zone of a booking from its airport, address or destination, and uses it for countdowns and for your
[calendar](/documentation/usage/calendar-integration).

## Documents

The **Attachments** tab collects the documents of every booking and expense, and you can upload more there. Select one to
read it, with zoom for PDFs. The pencil renames it.

<Shot name="attachments" alt="A PDF attachment opened in Surmai, with buttons to download it and to zoom" />

Only people who can see the trip can open its documents.

## Edit, picture and delete

**Edit Trip** changes the name, dates, destinations, travelers and budget. **⋯** next to it has:

- **Cover Image:** the picture shown with the trip
- **Photo album:** shows the [photos of the trip](/documentation/usage/trip-photos), if your server has that turned on
- **Save for offline:** keeps a past trip on this device; see [Offline access](/documentation/usage/offline-access)
- **Delete:** removes the trip with everything in it, for everyone it is shared with
