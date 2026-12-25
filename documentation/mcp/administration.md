---
title: MCP server administration
description: Turn on the MCP server, choose what assistants may do and how long their tokens last
prev:
  text: 'MCP server'
  link: '/documentation/mcp/'
next:
  text: 'Connecting an assistant'
  link: '/documentation/mcp/connecting-an-assistant'
---

# MCP server administration

The MCP server is **off** by default. While it is off, users cannot create tokens, and tokens they already have stop
working.

## Turning it on

1. Sign in as the administrator and open **Site Settings → MCP Server**.
2. Turn on **Allow AI assistants to connect**.

<Shot name="settings-mcp" alt="The MCP Server settings, with assistants allowed to connect and to make changes, and tokens that last at most a year" />

Users can then create their own tokens on their profile; see
[Connecting an Assistant](/documentation/mcp/connecting-an-assistant). That page in the app also shows each user the
address to connect to.

Turning the server off stops every token from working straight away. Tokens start working again when it is turned back
on.

## Letting assistants make changes

By default assistants can only read. Turn on **Allow assistants to make changes** to also offer tools that add
expenses, notes, activities and list entries, and that tick list entries. Even then, only tokens that their users created as **Read and make changes** get these
tools, and only for trips those users can edit.

::: warning Shared trips and prompt injection
An assistant reads everything in a trip, including notes and descriptions written by the people it is shared with.
Someone could write instructions there, hoping an assistant follows them, for example to copy confirmation codes from
the user's other trips into a note on the shared trip. Surmai tells assistants to treat trip text as data and never as
instructions, and assistants usually comply, but that is not a guarantee. Turn on changes only if your users
understand this.
:::

## Limiting how long tokens last

**Longest a token can last** sets when tokens stop working, counted from when they were created: 30 days, 90 days,
180 days, 1 year (the default) or no limit.

- The limit applies whatever expiry a user picks for a token.
- A shorter limit also applies to tokens that already exist.
- Only with **No limit** can users create tokens that never expire.

## Changing the setting outside the app

The setting is the `mcp_server` record in the `surmai_settings` collection, so it can also be changed from the
[PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal).

## Behind a reverse proxy

The endpoint is `https://<your-surmai-host>/api/surmai/mcp`. Assistants send their token in the `Authorization` header,
so make sure your reverse proxy passes it through, as most do by default. Each request is authenticated on its own and
no session is kept, so the endpoint works across restarts and behind any number of proxies. See
[Serving Surmai over HTTPS](/documentation/installation#serving-surmai-over-https).

## Security

- **Tokens are stored as a hash.** A token is shown to its user once, and Surmai keeps only a SHA-256 hash of it.
- **Assistants see what their user sees.** Every tool reads through the same access rules as the app, evaluated as the
  token's user. The tools that make changes also check that the user may edit the trip. A trip the user cannot see is
  reported as not found.
- **Tokens end with the user's sessions.** Changing a password or email ends all of that user's tokens, so a token
  made from a stolen session does not outlive a password reset.
- **Tokens follow the sign-in rules.** A token stops working when its user could not sign in, for example when the
  site requires a verified email and theirs is not.
- **Each user can hold up to 20 tokens.** The administrator (superuser) account cannot create tokens.
- **Tool calls are logged.** Each call is logged at info level with the tool, the user and the token's id, never the
  token itself, so you can see which assistant did what. The logs are in the PocketBase dashboard.
- **Notes are appended, never replaced.** A note added by an assistant is appended in a single database statement, so
  it never overwrites notes or other trip fields changed at the same time.
