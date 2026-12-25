---
title: MCP server
description: Let AI assistants such as Claude read your trips through the Model Context Protocol
next:
  text: 'Administration'
  link: '/documentation/mcp/administration'
---

# MCP server

Surmai can serve a [Model Context Protocol](https://modelcontextprotocol.io) (MCP) endpoint, so that an AI assistant
such as Claude, VS Code or any other MCP client can read your trips. You can then ask the assistant things like "what
time is my flight to Lisbon?", "where am I staying on Thursday?", "what is still missing for Costa Rica?" or "how much of the budget is left?", and it
answers from your trips in Surmai.

The assistant works as you. It sees the trips you own, the trips shared with you as a collaborator and the trips you
are a traveler on, and nothing else. When the administrator and you allow it, an assistant can also add expenses,
notes, activities and list entries to trips you can edit. It can never edit or delete a booking, invite anyone or change
who can see a trip.

## Privacy

The endpoint is part of your Surmai server, and is **off** until an administrator turns it on. Nothing is sent anywhere
until a user connects an assistant, and then only to the assistant that user chose. That assistant will usually send
what it reads to its AI service, so connect only assistants you trust with your travel plans.

Traveler profiles are shared by name only. Document numbers and the other profile details are never given to an
assistant.

## Pages in this section

- [Administration](/documentation/mcp/administration): turning the server on, letting assistants make changes,
  limiting how long tokens last, and what administrators should know.
- [Connecting an Assistant](/documentation/mcp/connecting-an-assistant): creating a token, connecting Claude, VS Code
  and other clients, and what an assistant can do.
