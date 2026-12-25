---
title: Notifications
description: Hear about invitations, imported bookings and flight changes, also when Surmai is closed
---

# Notifications

The bell at the top of the page has everything Surmai wants to tell you:

- invitations to a trip, and the answers to yours
- bookings imported from an email, and emails that could not be read
- changes to your flights
- announcements from the people who run your server

<Shot name="notifications" alt="Notifications about a changed gate, an accepted invitation and two imported bookings" />

## On your phone or computer

You can also get them while Surmai is closed. Your administrator has to
[allow this](/documentation/configuration/notifications) first.

1. On each device you want them on, open **User Profile → Notifications**.
2. Turn on **Notifications on this device**, and allow them when the browser asks.
3. Choose what to hear about, then select **Send a test**.

> [!TIP]
> On an iPhone or iPad, [add Surmai to the Home Screen](/documentation/usage/mobile-apps) first and open it from there.
> It needs iOS 16.4 or later.

If the switch can't be turned on, the page says why:

| It says | What to do |
|---|---|
| Notifications are blocked | Allow them for this site in the settings of your browser or device |
| The address has no HTTPS | Ask your administrator to [set it up](/documentation/installation#serving-surmai-over-https) |
| Add Surmai to your Home Screen | Do that first, on an iPhone or iPad |

Signing out, or changing your password or email address, turns them off on that device.

## Flight changes

If your server follows flights, you hear about:

- the gate, in the last four hours before departure, and any change of gate or terminal
- a delay of 15 minutes or more, and when the flight is back on time
- a cancellation or a diversion
- the baggage claim, after landing

Each notification replaces the one before it for that flight. They go to the travelers chosen for the flight who have an
account, or to everyone on the trip when nobody was chosen.

> [!IMPORTANT]
> Airlines and airports have the last word. Always check the departures board.

## What others can read

Notifications show on a locked screen, so they can have names of people and trips in them. Confirmation codes and email
subjects are only shown inside Surmai.

They travel through the service of your browser's maker, such as Google, Apple or Mozilla. It can't read them, but does
see that something was sent, and when.
