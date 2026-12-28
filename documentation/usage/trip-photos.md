---
title: Trip photos
description: Show the photos of a trip on the days they were taken, from an album in Immich
---

# Trip photos

If you keep your photos in [Immich](https://immich.app), Surmai can show them on the days of the trip. The photos stay in
Immich. You give Surmai the shared link of an album, not your Immich account.

<Shot name="itinerary-photos" alt="The itinerary of a trip, with a row of photos at the end of each day" />

> [!NOTE]
> You only see this if your administrator has [turned it on](/documentation/configuration/photos).
> [Surmai Go](/documentation/surmai-go) does not have it.

## 1. Make a link in Immich

1. Put the photos of the trip in **an album of their own**. Everyone on the trip sees all of it, and also what you add
   later.
2. Open the album, choose **Share**, and create a link.
3. Set it up like this:

| Option in Immich | For Surmai |
|---|---|
| Password | Leave it empty. Surmai can't open a link that has one. |
| Expiration | None, or the day you want the photos to leave the trip |
| Upload | Off. Surmai never uploads anything. |
| Download, metadata | On or off, Surmai works with both |

It has to be a link for the album. One for single photos does not work.

## 2. Add it to the trip

1. Open the trip and choose **⋯ → Photo album**.
2. Paste the link and choose **Look up album**.
3. Check that it is the right album, and read who will see it. Nothing is shared until you choose **Add to trip**.

<Shot name="photo-album" width="620px" alt="The Photo album window, with the name of the album, the number of photos, their dates, and who will see them" />

Anyone who can edit the trip can add albums, up to 10 for a trip. When a trip has just ended, the home page offers to
add its photos.

## See them

- The **Itinerary** has a row of photos at the end of each day. Select one to see it large, and use the arrow keys or
  swipe for the next. **+22** opens the ones that don't fit in the row.
- **Other photos,** at the end, has the ones from days that the itinerary does not show.
- Videos show as a picture. To play one, open it in Immich.

Photos you add to the album show up in Surmai within about 5 minutes. You need a connection to see photos: they are not
part of [offline access](/documentation/usage/offline-access). Of a very long album, the first 5,000 are shown.

## Who sees the photos

**Everyone who can open the trip:** you, your collaborators, and
[travelers who have an account](/documentation/usage/collaborating-on-a-trip#who-can-do-what). That includes people who
join later. They don't need an account in Immich, and Surmai never shows them the link.

To stop sharing, do one of these:

- **Remove the album** under **⋯ → Photo album**. Your photos stay in Immich.
- **Delete the link** in Immich, or let it expire. This works even when you can no longer open the trip.

When a collaborator is removed from a trip, the albums they added go with them.

> [!WARNING]
> You can't take back what someone has already seen or saved. A browser may also keep pictures for up to an hour.

## When photos don't show

| Surmai says | What to do |
|---|---|
| Immich does not know this link, or it no longer works | It expired or was deleted. Make a new one and add it to the trip; it replaces the old one. |
| The link asks for a password | Take the password off in Immich, or make a link without one. |
| This link is for single photos | Share the album instead. |
| Albums on this server cannot be used here | Only your administrator can allow another Immich server. |
| Immich does not answer | Try again later. If it stays that way, tell your administrator. |

If photos are on the **wrong day**, their time is wrong in Immich, for example because the camera was still set to the
time at home. Correct it there.
