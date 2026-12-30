---
title: Connecting an AI assistant
description: Create an access token and connect Claude, VS Code or another MCP client to your trips
prev:
  text: 'Administration'
  link: '/documentation/mcp/administration'
---

# Connecting an AI assistant

You can connect any AI assistant that supports the Model Context Protocol (MCP) to your trips. The assistant sees every
trip you can see in Surmai, as you. Your administrator has to turn on the MCP server first; until then, the page below
says **MCP server is off**.

## Creating a token

1. Open your **User Profile** and the **AI Assistants** tab.
2. Under **Assistant access tokens**, give the token a name, for example "Claude on my laptop".
3. Choose when it **Expires**: 30 days, 90 days, 180 days, 1 year or never. The site may set a shorter limit, which the
   tab shows.
4. If your administrator allows assistants to make changes, choose its **Access**: **Read only** (the default) or
   **Read and make changes**.
5. Choose **Create token**.
6. Copy the token now. It is not stored and will not be shown again.

<Shot name="access-token" alt="The AI Assistants page of a profile, with the endpoint and a form to create a token" />

Tokens start with `surmai_mcp_`. Keep them as secret as a password.

Create one token per assistant, so that you can revoke one without the others. You can hold up to 20 tokens.

## Connecting a client

The **AI Assistants** tab shows the endpoint address for your Surmai, which looks like
`https://surmai.example.com/api/surmai/mcp`, and an example configuration. The token goes in an
`Authorization: Bearer` header.

### Claude Code

```bash
claude mcp add --transport http surmai https://surmai.example.com/api/surmai/mcp \
  --header "Authorization: Bearer surmai_mcp_..."
```

### VS Code

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "surmai": {
      "type": "http",
      "url": "https://surmai.example.com/api/surmai/mcp",
      "headers": { "Authorization": "Bearer surmai_mcp_..." }
    }
  }
}
```

### Other clients

Clients that take an `mcpServers` file, such as Cursor:

```json
{
  "mcpServers": {
    "surmai": {
      "type": "http",
      "url": "https://surmai.example.com/api/surmai/mcp",
      "headers": { "Authorization": "Bearer surmai_mcp_..." }
    }
  }
}
```

A client that can only start local (stdio) servers can reach Surmai through a bridge such as
[`mcp-remote`](https://www.npmjs.com/package/mcp-remote):

```bash
npx mcp-remote https://surmai.example.com/api/surmai/mcp --header "Authorization: Bearer surmai_mcp_..."
```

### Trying it out

The [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector) lets you call the tools yourself:

```bash
npx @modelcontextprotocol/inspector
```

Choose the **Streamable HTTP** transport, enter the endpoint address, add an `Authorization` header with
`Bearer surmai_mcp_...` and connect. **Tools → List Tools** shows what an assistant can do.

## What an assistant can do

Every token can read:

| Tool            | What it gives the assistant                                                                                       |
|-----------------|-------------------------------------------------------------------------------------------------------------------|
| `list_trips`    | Your trips, with their dates and destinations, whether they are upcoming, ongoing or past, and your role on each. |
| `get_trip`      | One trip: its description, notes, lists, budget, travelers, transportation, lodging, activities and expense totals.     |
| `get_itinerary` | A trip day by day: departures, arrivals, check-ins, check-outs, nights, activities and the ports of a cruise, or a single day. |
| `search_trips`  | Anything that matches some words on any trip you can see, such as "hotel lisbon", a flight number or a ship.      |
| `check_trip`    | What is worth sorting out before a trip; see below.                                                               |
| `list_expenses` | A trip's expenses, the totals by currency and by category, the total in the trip's currency and the budget left.  |

A token created as **Read and make changes**, on a site that allows changes, can also:

| Tool            | What it does                                                       |
|-----------------|--------------------------------------------------------------------|
| `add_expense`   | Adds an expense to a trip you can edit.                            |
| `add_trip_note` | Adds text to the end of a trip's notes, keeping what is already there. |
| `add_list_items` | Adds to the to-do, packing or idea list, and leaves out what is already on it. |
| `check_list_item` | Ticks or unticks a to-do or something to pack. On a trip you can only view, that works for your own entries. |
| `add_activity` | Adds an activity, with its cost as an expense. It can also plan an entry of the idea list. |

No tool can edit or delete a booking, invite anyone or change who can see a trip.

### What `check_trip` looks for

- nights without lodging, leaving out nights spent traveling
- a trip without any transportation, and flights without a confirmation code
- stays on the same night, and journeys and activities at the same time, unless they are for different travelers
- bookings that start outside the trip's dates
- to-dos that are overdue or due within two weeks

It does not look at passports, because assistants only get travelers' names, nor at visas or opening hours.

### Times and time zones

Assistants see the times of journeys, stays and activities as local times at each place, as Surmai shows them: a
flight that leaves New York at 08:00 and lands in Paris at 21:00 shows those two times.

Trip start and end dates use the time zone set under **Timezone** in the preferences of your
[User Profile](/documentation/usage/user-profile). If you have not set one, they use UTC and can be a day off; the
**AI Assistants** tab warns you when that is the case.

### Expense totals

Totals match the ones on the trip's expenses page. Amounts are converted with your Surmai server's exchange rates into
the trip budget's currency, else your own default currency, else US dollars. If a currency has no exchange rate, those
expenses are left out of the converted total and the assistant is told which currency is missing, rather than
guessing a rate.

## Keeping your trips safe

An assistant reads everything in your trips, including notes and descriptions written by the people you share them
with. Someone could write instructions there, hoping your assistant follows them. Surmai tells assistants to treat
trip text as data and never as instructions, and assistants usually comply, but that is not a guarantee.

- Prefer **Read only** tokens. A read-only token cannot change anything, whatever the assistant is told.
- Give a token that can make changes only to an assistant you trust.
- Remember that what an assistant reads usually goes to its AI service.

## Revoking a token

The **AI Assistants** tab lists your tokens with when each was created, when it expires and when it was last used.
Choose **Revoke** to remove one; assistants using it lose access to your trips right away.

Changing your password or email ends all your tokens, as it ends your other sessions. Create new ones afterwards.
