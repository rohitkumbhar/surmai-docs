---
title: Installing Surmai
description: Learn how to install and deploy Surmai as a Docker container
next:
  text: 'Configuration'
  link: '/documentation/configuration'
---

# Installing Surmai

Surmai is available as a self hosted application. It can be deployed as a Docker container on your
server and accessed via a browser.

> [!TIP]
> If you would rather use a managed service, check out [Surmai Go](/documentation/surmai-go).


## Using a docker compose file

```yaml
volumes:
  surmai_data:

services:
  surmai_server:
    container_name: surmai_server
    # latest images point to released versions
    # For the yet unreleased updates, use the main tag i.e.
    # image: ghcr.io/rohitkumbhar/surmai:main
    image: ghcr.io/rohitkumbhar/surmai:latest
    volumes:
      - surmai_data:/pb_data
    ports:
      - "9090:8080"
    restart: always
    environment:
      SURMAI_ADMIN_EMAIL: admin@surmai.app # Add your default administrator email
      SURMAI_ADMIN_PASSWORD: ChangeMe123#@! # Admin password. Minimum 9 characters with mixed case, numbers, and special characters
      PB_DATA_DIRECTORY: /pb_data # Must match volume directory above
```

## Environment Variables

| Key                     | Description                                              | Default Value |
|-------------------------|----------------------------------------------------------|---------------|
| `SURMAI_ADMIN_EMAIL`    | **REQUIRED**: E-Mail address for the administrative user |               |
| `SURMAI_ADMIN_PASSWORD` | **REQUIRED**: Password for the administrative user       |               |
| `PB_DATA_DIRECTORY`     | **REQUIRED**: Data directory set in the volume mapping   |               |

## Serving Surmai over HTTPS

The container serves plain HTTP. Put it behind a reverse proxy that serves HTTPS, such as Caddy, Traefik or nginx,
before your users rely on it. Besides keeping sign-ins and trip data private on the network, browsers only allow these
features for a site opened over HTTPS (or at `localhost`):

- saving trip documents on the device for [offline access](/documentation/usage/offline-access),
- opening Surmai without a connection, and
- installing Surmai as an [app](/documentation/usage/mobile-apps).

Opened over plain HTTP, Surmai still saves trip details for offline use, but not their documents, and says so on each
trip.

With Caddy, for example, this is enough for a public domain name, and Caddy gets the certificate itself:

```
surmai.example.com {
    reverse_proxy surmai_server:8080
}
```

If you turn on the [MCP server](/documentation/mcp/administration), make sure the proxy passes the `Authorization`
header through, as most do by default.

## Deploying with backup using Litestream Replication

> [!TIP]
> This is completely optional. Pocketbase offers
> a [built-in backup solution](https://pocketbase.io/docs/going-to-production/#backup-and-restore) that snapshots your
> database on a given schedule.

Surmai uses SQLite as its database which can be replicated using [Litestream](https://litestream.io/) to an S3
compatible storage. With backup enabled:

- When Surmai starts and its data directory has no database, it restores the latest backup from the bucket. On the
  very first start the bucket is empty and Surmai starts with a new database.
- While Surmai runs, every change is copied to the bucket within about a second.

To recover a server, start Surmai with the same settings and an empty data directory.

The following environment variables are required for enabling continuous replication via `litestream replicate`.

| Key                               | Description                                              | Default Value |
|-----------------------------------|----------------------------------------------------------|---------------|
| `SURMAI_DB_BKP_ENABLED`           | Set to `true` to enable backup                           | unset         |
| `SURMAI_DB_BKP_BUCKET_NAME`       | **REQUIRED**: Name of the bucket                         |               |
| `SURMAI_DB_BKP_BUCKET_PATH`       | **OPTIONAL**: Path inside the bucket                     |               |
| `SURMAI_DB_BKP_ENDPOINT_URL`      | **REQUIRED**: Bucket endpoint URL                        |               |
| `SURMAI_DB_BKP_REGION`            | **REQUIRED**: Region for the endpoint                    |               |
| `SURMAI_DB_BKP_ACCESS_KEY_ID`     | **REQUIRED**: Access key with write access to the bucket |               |
| `SURMAI_DB_BKP_ACCESS_KEY_SECRET` | **REQUIRED**: Secret associated with the access key      |               |

### Upgrading from Surmai 0.6.3 or earlier

Surmai 0.6.3 and earlier include Litestream 0.3. Later releases include Litestream 0.5, which stores backups in a new
format. The environment variables stay the same, so nothing needs to change in your configuration.

- **Existing backups keep working.** Litestream 0.5 restores backups made by 0.3.
- **New backups are written next to the old ones,** in the same bucket path. The old backups are in a `generations`
  folder, which Litestream leaves in place.
- **Moving back to Surmai 0.6.3 or earlier** after upgrading is possible, but its Litestream cannot read the new
  backups. If it ever has to restore, it can only use the backups taken before the upgrade.

> [!NOTE]
> On ARM servers, such as a Raspberry Pi, backups did not work in Surmai 0.6.3 and earlier, because the image
> contained Litestream built for x86 machines. Later releases include the right build for each architecture.
