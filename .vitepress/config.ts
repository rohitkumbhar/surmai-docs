import { defineConfig, HeadConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Surmai",
  description: "Travel Planning Made Easy",
  // base: '/surmai-docs/', only needed if not publishing on the root domain
  // About this repository, not part of the site
  srcExclude: ["readme.md"],
  head: [["link", { rel: "icon", href: "/logo.svg" }]],
  transformHead: ({ pageData }) => {
    const head: HeadConfig[] = [];

    if (pageData.frontmatter.title && pageData.frontmatter.description) {
      head.push([
        "meta",
        { property: "og:title", content: pageData.frontmatter.title },
      ]);
      head.push([
        "meta",
        {
          property: "og:description",
          content: pageData.frontmatter.description,
        },
      ]);
    }
    head.push([
      "meta",
      {
        name: "description",
        content:
          "Surmai is a private, self-hosted travel organizer. Plan trips together, keep every booking and document at hand, even offline, on a server you control.",
      },
    ]);
    head.push(["meta", { name: "robots", content: "index, follow" }]);
    head.push(["meta", { name: "og:url", content: "https://surmai.app" }]);
    head.push(["meta", { name: "og:site_name", content: "Surmai" }]);
    head.push(["meta", { name: "og:locale", content: "en_US" }]);

    return head;
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    search: {
      provider: "local",
    },
    nav: [
      { text: "Documentation", link: "/documentation/" },
      { text: "Demo", link: "https://demo.surmai.app" },
      { text: "Go Login", link: "https://go.surmai.app" },
    ],
    sidebar: [
      {
        text: "Start here",
        items: [
          { text: "Documentation", link: "/documentation/" },
          { text: "A look around", link: "/documentation/screenshots" },
          { text: "Install Surmai", link: "/documentation/installation" },
          { text: "Backups and upgrades", link: "/documentation/backups-and-upgrades" },
          { text: "Surmai Go", link: "/documentation/surmai-go" },
          { text: "About", link: "/documentation/about" },
        ],
      },
      {
        text: "Using Surmai",
        items: [
          { text: "Finding your way around", link: "/documentation/usage/finding-your-way" },
          { text: "Planning a trip", link: "/documentation/usage/managing-trips" },
          { text: "Trip map", link: "/documentation/usage/trip-map" },
          { text: "AirTrail", link: "/documentation/usage/airtrail" },
          { text: "Lists and notes", link: "/documentation/usage/lists-and-notes" },
          { text: "Itinerary, PDF and calendar", link: "/documentation/usage/calendar-integration" },
          { text: "Trip journal", link: "/documentation/usage/trip-journal" },
          { text: "Trip photos", link: "/documentation/usage/trip-photos" },
          { text: "Expenses", link: "/documentation/usage/expense-tracking" },
          { text: "Sharing a trip", link: "/documentation/usage/collaborating-on-a-trip" },
          { text: "Travelers and passports", link: "/documentation/usage/traveller-profiles" },
          { text: "Offline access", link: "/documentation/usage/offline-access" },
          { text: "Phones and tablets", link: "/documentation/usage/mobile-apps" },
          { text: "Notifications", link: "/documentation/usage/notifications" },
          { text: "Travel Board", link: "/documentation/usage/travel-board" },
          { text: "Moving trips between servers", link: "/documentation/usage/import-export-trip" },
          { text: "Your profile", link: "/documentation/usage/user-profile" },
        ],
      },
      {
        text: "Running a server",
        items: [
          { text: "Site settings", link: "/documentation/configuration/" },
          { text: "Sign-in and sign-ups", link: "/documentation/configuration/site-configuration" },
          { text: "Users and announcements", link: "/documentation/configuration/managing-users" },
          { text: "Mail server", link: "/documentation/configuration/setting-up-email" },
          { text: "Datasets", link: "/documentation/configuration/loading-datasets" },
          { text: "Flights", link: "/documentation/configuration/third-party-integrations" },
          { text: "Maps and explorer", link: "/documentation/configuration/maps-and-explorer" },
          { text: "Your own Gazetteer", link: "/documentation/configuration/gazetteer" },
          { text: "Photos from Immich", link: "/documentation/configuration/photos" },
          { text: "Notifications on devices", link: "/documentation/configuration/notifications" },
          { text: "Email import", link: "/documentation/configuration/importing-booking-from-email" },
          { text: "PocketBase dashboard", link: "/documentation/configuration/using-pocketbase-admin-portal" },
        ],
      },
      {
        text: "MCP server",
        items: [
          { text: "About", link: "/documentation/mcp/" },
          { text: "Administration", link: "/documentation/mcp/administration" },
          { text: "Connecting an assistant", link: "/documentation/mcp/connecting-an-assistant" },
        ],
      },
    ],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2024-Present Rohit Kumbhar",
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/rohitkumbhar/surmai" },
    ],
  },
});
