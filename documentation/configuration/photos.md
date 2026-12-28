---
title: Photos from Immich
description: Let people show albums from your Immich server on their trips, and what that means for security
---

# Photos from Immich

People can show an album from [Immich](https://immich.app) on a trip, by pasting its shared link. How that looks is in
[Trip photos](/documentation/usage/trip-photos). It is **off** by default.

You choose the Immich servers. Surmai refuses links to any other, and never calls them.

## Turn it on

You need Immich **3.2 or newer**.

1. Open **Site Settings → Photos** and choose **Only these servers**.
2. Enter the **Address in the links:** what people see when they share an album, such as `https://photos.example.com`.
3. If Surmai has to use another address to reach Immich, enter it under **Address for Surmai**.
4. Choose **Check the connection**. It shows the version of Immich.
5. Save. People see the change the next time they open Surmai.

<Shot name="settings-photos" alt="The Photos settings, with one Immich server and a successful connection check" />

You can list up to 5 servers. You don't need an API key or any change in Immich.

### Which address Surmai uses

**Address in the links** has to match the links exactly, including `http` or `https` and the port. If people open Immich
at two addresses, add both as servers. Links that start with the **Address for Surmai** work too.

**Address for Surmai** is for when that address does not work from the Surmai server:

| Your setup | Address for Surmai |
|---|---|
| Surmai can open the address in the links | Leave it empty |
| Both run in Docker on one machine | `http://immich-server:2283`, with both in the same Docker network |
| Immich runs on another machine at home | Its address there, such as `http://192.168.1.20:2283` |

It is the start of the address only, with nothing after it. `localhost` means the Surmai container itself, not your
machine.

## What it means for security

> [!IMPORTANT]
> **Surmai becomes a way in to the albums people add.** If Immich is only reachable at home but Surmai is on the internet,
> people on a trip can see its photos from anywhere, through Surmai. They can't reach the rest of Immich.

**Who can see an album.** Everyone who can open the trip, including travelers with an account and people who are invited
later. Whoever adds an album is told this first. Surmai has no way to show it to only some of them.

**What a link opens.** One album, and nothing else in Immich. Surmai only reads from it, even when the link allows
uploads.

**Where the links are.** In Surmai's database, **not encrypted**. Whoever can read the database or a
[backup](/documentation/backups-and-upgrades) of it, such as you or someone with access to your backup storage, can open
the albums. Surmai does not show a link to anyone again, not even to the person who added it. It is not in exported trips,
calendars, printed itineraries, or what [AI assistants](/documentation/mcp/) can read.

**Where the photos are.** Only in Immich. Surmai passes each picture on when someone looks at it and keeps no copy. The
person's browser may keep it for up to an hour. Surmai leaves out file names, places, people and camera details, but
passes the picture itself on as Immich made it.

**The connection to Immich.** Surmai sends the link with every request. Use `https`, unless the address is on your own
network.

**When people leave.** Removing a collaborator from a trip, or deleting an account, also removes the albums that person
added. Their links still work in Immich until they are deleted there.

### If a backup or the database gets out

Delete the shared links in Immich that were used for trips. That closes the albums at once, whoever has a copy of the
links. People can then make new ones and add them again.

## Turn it off

Choose **Off** to hide photos everywhere, or remove one server from the list. Its albums stop showing. The links are
kept, so the albums come back when you allow the server again.

## If something does not work

| | What to check |
|---|---|
| **No Immich server answers at this address** | The address, from inside the Surmai container. A login page in front of Immich, such as Authelia or Cloudflare Access, also gets in the way: use an address that goes around it. |
| **Surmai needs 3.2 or newer** | Update Immich. |
| **Albums on this server cannot be used here,** for a server you listed | The address in the link and the one in the settings differ, for example in the port. |
| Photos stopped showing on one trip | The link expired, was deleted or got a password. The trip says which. |

The server's log has the reason whenever an album can't be opened. It never has the link in it.
