---
title: Email import
description: Turn forwarded booking confirmations into bookings with an AI model of your choice
---

# Email import

People forward a booking confirmation to a mailbox you choose. Surmai reads it with an AI model, and adds the flights,
stays, cars, parking and activities it finds to the right trip.

> [!NOTE]
> The AI provider gets the whole text of these emails. With a model on your own machine, such as one in
> [Ollama](https://ollama.com), they stay with you. Otherwise, read what the provider does with your data first.

## 1. Set up the AI provider

Open **Site Settings → AI provider**, turn it on, and enter:

<Shot name="settings-ai" alt="The AI provider settings, with an endpoint, a key and a model" />

- **Endpoint URL:** the address of any service that works like OpenAI's API, such as `http://ollama:11434/v1`
- **API Key:** if the service needs one
- **Model:** a model that follows instructions, with enough context for a long email

**Test Prompt** checks that it answers. Email import only works while the provider is on.

## 2. Connect a mailbox

Open **Site Settings → Email import**, turn it on, and enter the IMAP server, port (usually 993), user name and password.

<Shot name="settings-email-import" alt="The Email import settings, with a mail server, a user name and a recipient address" />

- **Recipient Email Address** limits the import to emails sent to that address. Use it when the mailbox gets other email
  too, for example with an address such as `trips+surmai@example.com`.
- **Test Connection** checks the mailbox.
- **Import Bookings** runs it now. Otherwise Surmai looks for unread emails every 15 minutes.

> [!WARNING]
> **Your mail server has to check who sent an email.** Surmai adds bookings to the trips of the user in the From line,
> and does not check that they really sent it. Use a mailbox that rejects emails failing DMARC, or moves them out of the
> inbox. Otherwise anyone who knows its address can add bookings to someone's trip.

## 3. Try it

**Test the assistant with an email**, on the same page, shows what Surmai would import from a text you paste, without
adding anything. Models differ a lot, so try a few of the emails you usually get.

## 4. Tell people

Give them the address, and tell them to forward confirmations **from the email address of their Surmai account**. They
get a [notification](/documentation/usage/notifications) about the result.

## How a booking finds its trip

Surmai adds it to a trip that covers its dates, and that the sender owns or can edit. If there is none, nothing is added
and the sender is told. They can create the trip and send the email again.

## If something is wrong

- **Nothing happens.** Check that the AI provider is on, that the email is unread and in the inbox, and that the sender
  has an account with that address.
- **Details are missing or wrong.** Try a larger model. Emails that are mostly pictures are hard to read.
- **A cruise became a boat.** Email import doesn't know cruises yet. Add the
  [cruise](/documentation/usage/managing-trips#cruises) yourself and delete the boat.
- **Times are off.** Surmai keeps the local time that the email gives. If the model changes it, the test page shows so.

Text in an email is treated as content, never as instructions for the model, and Surmai checks the answer before it uses
it. Still, look over what was added before you rely on it.
