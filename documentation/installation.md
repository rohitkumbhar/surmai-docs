---
title: Install Surmai
description: Run Surmai on your own server with Docker
next:
  text: 'Backups and upgrades'
  link: '/documentation/backups-and-upgrades'
---

# Install Surmai

Surmai runs as one Docker container. You need a machine with
[Docker](https://docs.docker.com/get-started/get-docker/) and Docker Compose.

> [!TIP]
> Don't want to run a server? [Surmai Go](/documentation/surmai-go) is the managed version.

## 1. Start the container

Save this as `docker-compose.yaml`, with your own email address and password:

```yaml
volumes:
  surmai_data:

services:
  surmai_server:
    container_name: surmai_server
    image: ghcr.io/rohitkumbhar/surmai:latest
    volumes:
      - surmai_data:/pb_data
    ports:
      - "9090:8080"
    restart: always
    environment:
      SURMAI_ADMIN_EMAIL: admin@example.com
      # At least 9 characters, with upper and lower case, numbers and symbols
      SURMAI_ADMIN_PASSWORD: ChangeMe123#@!
      PB_DATA_DIRECTORY: /pb_data
```

Then start it:

```bash
docker compose up -d
```

`latest` is the newest release. The `main` tag has changes that are not released yet, so use it only for testing.

| Variable | What it is |
|---|---|
| `SURMAI_ADMIN_EMAIL` | The administrator's email address. Required. |
| `SURMAI_ADMIN_PASSWORD` | The administrator's password. Required. |
| `PB_DATA_DIRECTORY` | Where Surmai keeps its data. It has to match the volume. Required. |

## 2. Sign in and load the datasets

1. Open `http://localhost:9090` and sign in with the email address and password from the file.
2. Open **Site Settings** (the gear in the sidebar) and choose **Datasets**.
3. Load the places, airports and airlines. Surmai uses them to search and to find time zones.

More about [datasets](/documentation/configuration/loading-datasets).

## 3. Decide who can sign in

Anyone who can reach your server can create an account until you change that. In **Site Settings → Sign-in & email**,
either turn **New User Signups** off and invite people yourself, or turn on **Require Verified Email**. See
[Sign-in and sign-ups](/documentation/configuration/site-configuration).

## 4. Put it behind HTTPS {#serving-surmai-over-https}

The container serves plain HTTP. Put it behind a reverse proxy that serves HTTPS, such as Caddy, Traefik or nginx,
before people rely on it. Browsers allow these only over HTTPS, or at `localhost`:

- opening Surmai without a connection, and saving documents for [offline use](/documentation/usage/offline-access)
- installing Surmai as an [app](/documentation/usage/mobile-apps)
- [notifications](/documentation/usage/notifications) on phones and computers

With Caddy, this is enough for a public domain name. Caddy gets the certificate itself:

```
surmai.example.com {
    reverse_proxy surmai_server:8080
}
```

If you use the [MCP server](/documentation/mcp/administration), the proxy has to pass on the `Authorization` header. Most
do by default.

## 5. Set up backups

Your trips are in one Docker volume. See [Backups and upgrades](/documentation/backups-and-upgrades).

## Other ways to run it

- **[RepoCloud](https://repocloud.io/details/Surmai/):** a one-click deploy
- **[Simafri](https://www.simafri.com/en/guides/self-host-surmai/):** a guide to running Surmai on a managed VPS
