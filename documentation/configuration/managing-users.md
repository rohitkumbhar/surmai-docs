---
title: Users, travelers and announcements
description: Invite and remove people, merge duplicate traveler profiles, and tell everyone something
---

# Users, travelers and announcements

## Users

<Shot name="settings-users" alt="The list of users, with buttons to change a password and to delete an account" />

- **Invite User** sends someone an email with a link to create an account. Without a
  [mail server](/documentation/configuration/setting-up-email), Surmai shows the link and you send it yourself.
- **The key** sets a new password for someone who lost theirs.
- **The bin** deletes an account.

> [!CAUTION]
> Deleting an account also deletes every trip that person created, for everyone those trips are shared with. This can't
> be undone. Have them [export](/documentation/usage/import-export-trip) the trips others still need.

## Traveler profiles

**Travelers** lists every [traveler profile](/documentation/usage/traveller-profiles) on the server.

<Shot name="settings-travelers" alt="The list of traveler profiles, with two selected that are marked as possible duplicates" />

### Merge duplicate travelers

The same person can end up with two profiles, for example when two people add them with different addresses. Surmai marks
profiles that share a name or passport number as a **Possible duplicate**.

1. Select the profiles and choose **Merge…**
2. Choose which one to keep. Its name and email address stay, and what it is missing comes from the others.
3. Check **What changes**. It names everyone who will gain or lose sight of a profile or a trip.
4. Merge them. Trips, bookings, and what they paid or owe in expenses move to the profile you keep. This can't be undone.

### Delete a traveler

This is refused while the traveler has a share in an expense. Change those expenses first.

## Announcements

An announcement goes to everyone, for example before you take the server down. It needs a subject, and can have an expiry
date after which it disappears. People see it under the bell, and on their devices if they turned on
[notifications](/documentation/usage/notifications).
