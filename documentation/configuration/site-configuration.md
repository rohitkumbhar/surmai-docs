---
title: Sign-in and sign-ups
description: Decide who can create an account and how people sign in
---

# Sign-in and sign-ups

One setting decides how people sign up and sign in. It is under **Site Settings → Sign-in**.

<Shot name="settings-sign-in" alt="The Sign-in settings, with four ways to sign up and sign in. Invitation only is chosen" />

## Who can create an account

| Choice | New accounts | Sign in with a password |
|---|---|---|
| **Invitation only** | People you [invite](/documentation/configuration/managing-users) | Yes |
| **OIDC only** | Anyone your provider lets in, at their first sign-in | Administrators only |
| **Sign-up form only** | Anyone who can open your site | Yes |
| **Sign-up form or OIDC** | Both of these | Yes |

For a family server, **Invitation only** is the safe choice. Invitations work with the others too.

OIDC means signing in through Google, Apple, Microsoft or a provider of your own. The two choices with OIDC are gray
until you [set one up](#set-up-a-provider). With the other two, a provider still signs in people who have an account.

> [!NOTE]
> Your setup stays as it was when you update from before 0.10. If none of the four matches it, the page says so, and it
> changes only when you pick one.

## Require verified emails

**Require Verified Email** lets people in only after they have opened a link sent to their address. It needs a
[mail server](/documentation/configuration/setting-up-email).

> [!WARNING]
> With the sign-up form on and verification off, someone can sign up with another person's email address. If that address
> belongs to a [traveler profile](/documentation/usage/traveller-profiles), they get that person's trips, passports and
> files. Turn on **Require Verified Email**, or choose **Invitation only**.

Turning it on or off signs everyone out. People who already have an account verify their address the next time they sign
in, so send a test email first.

## Set up a provider

1. Open **Site Settings → OIDC** and turn it on. The page shows your **Callback URL**, which looks like
   `https://surmai.example.com/api/oauth2-redirect`.
2. Register Surmai with your provider, using that callback URL. You get a client id and a client secret.
3. Choose the provider and enter both. For your own, such as Authentik, Keycloak or Pocket ID, choose **OIDC Provider**
   and also enter its **Auth URL**, **Token URL** and **User Info URL**.
4. Save, and try it in a private window.
5. Under **Sign-in**, choose whether it can also create accounts.

<Shot name="settings-oidc" alt="The OIDC settings, with the callback URL and a provider of your own filled in" />

**Limit who can sign in at the provider.** With a choice that includes OIDC, everyone it lets in can get an account. For
Google and Microsoft, register Surmai for your own organization only, or for the people you name.

**The provider has to verify email addresses.** Surmai uses them to match people to their accounts, trips and traveler
profiles.

The page sets up one provider. You can add more in the
[PocketBase dashboard](/documentation/configuration/using-pocketbase-admin-portal#more-than-one-sign-in-provider).

## Turn off passwords

**OIDC only** turns off passwords for everyone but administrators. Before you choose it:

- Check that signing in through the provider works.
- Check that the provider has the same email address for each person as Surmai. Someone with another address gets a new,
  empty account.

Administrators then sign in with **Administrator sign-in**, below the button of the provider.

## If signing in does not work

| Message | What it means |
|---|---|
| **There is no account for you here yet. Ask an administrator of this server to invite you.** | The provider knows this person, but Surmai doesn't. Invite them, or choose an option with OIDC. |
| **There is no account for you here yet. Create one first, with the same email address.** | With **Sign-up form only**, people fill in the form first. After that they can use the provider. |
| **… has not verified your email address, so no account could be created.** | The provider did not confirm the address. Verify it there. |
