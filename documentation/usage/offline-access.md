---
title: Offline access
description: Read and change your trips without a connection, and sync the changes when you are back online
---

# Offline access

Surmai keeps a copy of your trips on each device you sign in on. When your server can't be reached, because you are on
a plane, abroad without data, or the server is down, you see that copy. You can keep working on it, and Surmai sends
your changes once the server is back.

<Shot name="offline" alt="A trip without a connection. The header says Offline, 1 change waiting" />

> [!TIP]
> Open Surmai once before you leave, while you are online, so that the latest version of your trips is saved.

## Which trips are saved

- **Current and upcoming trips** are saved automatically. Surmai saves them when you open the app and again whenever
  your server comes back after being unreachable.
- **Past trips** are not saved automatically. To keep one on the device, open the trip and choose **Save for
  offline** in its **⋯** menu. It then stays saved and is refreshed with the others.
- **Trips that are deleted, or no longer shared with you,** are removed from the device the next time trips are saved.

A trip with a saved copy shows **Available offline, saved** and how long ago it was saved. Its documents (PDFs, images
and the cover photo) are saved along with it.

::: warning Documents and opening Surmai offline need HTTPS
Browsers only let a site save files and start without a connection when it is opened over HTTPS (or at
`localhost`). If you open Surmai over plain HTTP, for example `http://surmai.home:9090`, the trip details are still
saved, but its documents are not, and Surmai can only show saved trips in a tab that is already open. The trip shows
**Documents, and opening Surmai offline, need HTTPS.** Ask your administrator to serve Surmai over HTTPS; see
[Installation](/documentation/installation#serving-surmai-over-https).
:::

## When you are offline

Surmai checks whether your server can be reached instead of relying on whether the device has a network, so a captive
portal, a VPN that is off or a server that is down all count as offline. While offline:

- The header shows **Offline**, and how many changes are waiting to be sent.
- Each trip says it is showing the copy saved at a given time.
- Anything that needs the server is turned off: creating a trip or editing its name and dates, sharing it, uploading
  documents, editing traveler profiles, looking up flight details, and the settings pages.
- [Trip photos](/documentation/usage/trip-photos) don't show, and neither do map images and
  [things to do](/documentation/usage/trip-map).
- Airport, airline and place search offers only the values already used in your saved trips.

If a page or trip is not saved on the device, Surmai says so instead of showing an empty page.

## Changing trips while offline

On trips you can edit, you can add, change and delete:

- transportation, lodging and activities
- expenses
- to-dos, things to pack and ideas
- trip notes
- your notes in the [trip journal](/documentation/usage/trip-journal), also on trips you can only view

Each change is kept on the device and marked **Not synced** until your server has it. If you change the same entry
several times, Surmai sends only the result.

### Expense totals while changes are waiting

Expense totals are worked out by your server, which converts each currency with its exchange rates. While expense
changes are waiting to be sent, the totals you see are the server's last totals and leave those changes out. Surmai
says how many expense changes are not included. The totals update once the changes are synced. Each changed or new
expense shows its own amount in the meantime.

[Settling up](/documentation/usage/expense-tracking#settle-up) works offline too, and payers you save there are sent later
like other changes.

## Syncing your changes

When your server can be reached again, Surmai sends the waiting changes, in the order you made them, and the header
shows **Syncing**. You don't need to do anything. Keep Surmai open until the changes are sent, because browsers don't
reliably sync in the background.

If your sign-in has expired while you were offline, the header shows **Sign in to send** your changes. Sign in again
and they are sent.

### When someone else changed the same thing

Surmai compares each field you changed with what the server has. If someone else changed **different** fields of the
same entry while you were offline, both sets of changes are kept. Nothing is overwritten without asking you.

A change cannot be sent as it is when:

- someone else changed the **same field**,
- someone else deleted an entry you changed, or changed an entry you deleted,
- your server refused the change, for example because a value is not valid, or
- you can no longer edit the trip, or it was deleted.

<Shot name="conflict" width="620px" alt="Changes to review: my version of an address next to theirs, with the buttons Keep mine and Keep theirs" />

The header then shows how many **conflicts** there are. Select it to open **Changes to review**, which shows your
version next to theirs for each one. For each change choose **Keep mine** or **Keep theirs**, or **Try again** or
**Discard my change** for a change the server refused.

Notes and some details are compared as a whole, so keeping one version replaces the other. Copy anything you want to
keep from the other version before you choose.

## Signing out

Signing out removes the saved trips from the device. If changes made on the device have not reached your server yet,
Surmai warns you first, because signing out deletes them. While offline you also cannot sign back in until the server
can be reached.

When someone else signs in on the same device, changes that you have not sent yet are kept on the device, and are sent
when you next sign in.

## Good to know

- **Per device**: each device keeps its own copy. Changes made on one device reach the others through your server.
- **Storage**: Surmai asks the browser to keep its saved data. Make sure the device has room for trips with many
  documents.
- **iPhone and iPad**: Safari can clear the data of a site you have not used for a while. Installing Surmai on the
  home screen avoids this; see [Phones and tablets](/documentation/usage/mobile-apps).
