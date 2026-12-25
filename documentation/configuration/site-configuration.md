---
title: Sign-in and sign-ups
description: Decide who can create an account and how people sign in
---

# Sign-in and sign-ups

These settings are under **Site Settings → Sign-in & email**.

<Shot name="settings-sign-in" alt="The Sign-in and email settings, with sign-ups on and a warning because email addresses are not verified" />

## Who can create an account

- **New User Signups** lets anyone who can open your site create an account. Turn it off for a family server, and
  [invite people](/documentation/configuration/managing-users) instead.
- **Require Verified Email** lets people in only after they have opened a link sent to their address. It needs a
  [mail server](/documentation/configuration/setting-up-email).

> [!WARNING]
> With sign-ups on and verification off, someone can sign up with another person's email address. If that address
> belongs to a [traveler profile](/documentation/usage/traveller-profiles), they get that person's trips, passports and
> files. Turn on **Require Verified Email**, or turn sign-ups off.

Turning **Require Verified Email** on or off signs everyone out. People who already have an account verify their address
the next time they sign in, so send a test email first.

## Password or single sign-on

- **Enable Password Login** lets people sign in with an email address and a password.
- **Enable OAuth2 Login** lets them sign in through Google, Apple, Microsoft, or any OpenID Connect provider, such as
  Authentik or Keycloak.

### Set up a provider

1. Turn on **Enable OAuth2 Login**. The page shows your **Callback URL**, which looks like
   `https://surmai.example.com/api/oauth2-redirect`.
2. Register Surmai with your provider, using that callback URL. You get a client id and a client secret.
3. Enter both in Surmai. For an OpenID Connect provider, also enter its **Auth URL**, **Token URL** and **User Info
   URL**.
4. Save, then try it in a private window before you turn password login off.

If you rely on the provider alone, it has to verify email addresses, for the same reason as above.

The page sets up one provider. You can add more in the
[PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal).
