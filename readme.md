# Surmai Documentation

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/rohitkumbhar/surmai-docs/blob/main/LICENSE)

## Overview

This repository contains the official documentation for [Surmai](https://surmai.app), a personal/family travel
organizer. The documentation is written in Markdown and built as a static site
using [VitePress](https://vitepress.dev/).

Surmai helps users plan and manage their trips with features focused on:

- **Privacy First**: No cookies, tracking, or third-party data sharing
- **Collaboration**: Work together with fellow travelers to coordinate plans
- **Offline Access**: Sync travel data to your device for availability without internet
- **Open Source**: Available under MIT license for self-hosting or customization

## Structure

- `documentation/` has the pages: using Surmai (`usage/`), running a server (`configuration/`) and the MCP server (`mcp/`)
- `.vitepress/config.ts` has the sidebar. A new page has to be added there
- `public/screenshots/` has the pictures

Keep the address of a page when you rename it. Surmai and other sites link to them.

## Working on it

```bash
npm ci
npm run docs:dev
```

Then open `http://localhost:3333`. `npm run docs:build` also reports links to pages that don't exist.

### Screenshots

`<Shot name="home" alt="..." />` shows `public/screenshots/home.webp`, or `home-dark.webp` in dark mode. Its size has to
be in `.vitepress/theme/shots.json`. Set `width="520px"` for dialogs and phones, and `single` when there is no dark one.

Only use made-up trips and people, with example.com addresses.

## Contributing

Contributions to improve the documentation are welcome. Please feel free to submit pull requests or open issues to
suggest improvements.

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/rohitkumbhar/surmai-docs/blob/main/LICENSE) file for details.

## Contact

For questions regarding Surmai, please visit the [GitHub repository](https://github.com/rohitkumbhar/surmai).

## Disclaimer

If you feel like the documentation reads like AI generated text, that is because it is. Pretty much most of the
documentation has been "revised" by AI using the Jetbrains Junie agent based on my initial writeup of every page of the
documentation. To it's credit, it has done a much better job of writing readable/understandable documentation than my
terse bullet points would have. I have read every word it generated and (hopefully) removed all the extra features that
it described but don't really exist quite yet. 
