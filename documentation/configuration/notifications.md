---
title: Notifications on devices
description: Let people get notifications while Surmai is closed
---

# Notifications on devices

Everyone has [notifications](/documentation/usage/notifications) under the bell. You can also let people get them on
their phones and computers while Surmai is closed. This is **off** by default.

1. Open **Site Settings → Notifications** and turn on **Notifications on phones and computers**.
2. Tell people. Each of them turns it on for their own devices, under **User Profile → Notifications**.

## What it needs

- **[HTTPS](/documentation/installation#serving-surmai-over-https).** Browsers don't allow notifications without it.
- **An Application URL.** Set it in the [mail server](/documentation/configuration/setting-up-email) settings to your
  https address. Push services get it as the contact for your server.
- **A connection to the internet,** from your server outwards. Your server does not have to be reachable from there.

To follow flights as well, see [Flights](/documentation/configuration/third-party-integrations#flight-alerts).

## Privacy

Messages go through the push service of each browser's maker: Google, Apple, Mozilla or Microsoft. They are encrypted
for the one device they are for. The service can't read them, but sees that something was sent, and when. Confirmation
codes and email subjects are never sent.

## If you run your own push service

The server only sends to the services above, because the address comes from the browser. To allow another one, such as a
UnifiedPush server, open the `push_notifications` record of the `surmai_settings` collection in the
[PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal) and add its address:

```json
{ "enabled": true, "extraServices": ["https://push.example.com"] }
```

## Moving to a new server

The keys that sign the messages are in the database, so a [backup](/documentation/backups-and-upgrades) has them. If
they are lost, Surmai makes new ones, and each person gets notifications again the next time they open the app.
