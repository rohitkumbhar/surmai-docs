---
title: Backups and upgrades
description: Back up your Surmai server, update it and go back if you need to
---

# Backups and upgrades

Everything Surmai knows is in its data directory: `/pb_data` in the container, the `surmai_data` volume in the
[compose file](/documentation/installation). That includes the database, and every uploaded document and picture.

## Backing up

There are two ways, and they cover different things:

| | Database | Uploaded files | How often |
|---|---|---|---|
| PocketBase backups | Yes | Yes | On demand, or on a schedule you set |
| Litestream | Yes | **No** | Every change, within about a second |

The places for [things to do](/documentation/configuration/maps-and-explorer#where-the-places-are-kept) are in neither,
because Surmai can fetch them again.

### PocketBase backups

Open the [PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal) and go to **Settings →
Backups**. You can make a backup, download it and restore it there, set a schedule, and keep the backups in S3 storage.

Backups are kept in the data directory unless you choose S3. Copy them to another machine, or losing the disk loses both.

### Litestream

[Litestream](https://litestream.io/) is included in the image, and copies every change of the database to S3-compatible
storage. When Surmai starts without a database, it restores the latest copy.

> [!WARNING]
> Litestream copies the database only. Attachments, passport scans and cover images are not in it, so back up the rest
> of the data directory as well.

| Variable | What it is |
|---|---|
| `SURMAI_DB_BKP_ENABLED` | `true` turns it on |
| `SURMAI_DB_BKP_BUCKET_NAME` | Name of the bucket. Required. |
| `SURMAI_DB_BKP_BUCKET_PATH` | Path inside the bucket. Optional. |
| `SURMAI_DB_BKP_ENDPOINT_URL` | Address of the storage service. Required. |
| `SURMAI_DB_BKP_REGION` | Region of the bucket. Required. |
| `SURMAI_DB_BKP_ACCESS_KEY_ID` | Access key that may write to the bucket. Required. |
| `SURMAI_DB_BKP_ACCESS_KEY_SECRET` | The key's secret. Required. |

## Updating

1. Make a backup.
2. Read the [release notes](https://github.com/rohitkumbhar/surmai/releases) for anything you have to do.
3. Get the new image and start it:

   ```bash
   docker compose pull && docker compose up -d
   ```

Surmai updates its database as it starts. To go back to an older version afterwards, restore the backup from before the
update.

### Updating to 0.7

- **Reload Surmai once** on every device where it is open. From then on, open pages update themselves.
- **Email import needs the AI provider switched on.** If yours was off, the import pauses until you turn it on under
  [AI provider](/documentation/configuration/importing-booking-from-email). Unread emails wait, and are imported then.
- **Documents need a sign-in.** A script that downloads attachments by their address alone now needs a
  [file token](https://pocketbase.io/docs/files-handling/#protected-files).
- **Assistants that may make changes** can now also add activities and list entries. See
  [what an assistant can do](/documentation/mcp/connecting-an-assistant#what-an-assistant-can-do).

### Updating from 0.6.3 or earlier with Litestream {#upgrading-from-surmai-0-6-3-or-earlier}

Later versions include Litestream 0.5, which stores backups in a new format. You don't have to change any setting.

- It restores backups that the older version made.
- New backups go next to the old ones, which stay in a `generations` folder.
- If you go back to 0.6.3 or earlier, it can only restore backups from before the update.
- On ARM machines, such as a Raspberry Pi, Litestream did not work in 0.6.3 and earlier. It does now.
