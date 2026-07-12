import { appTools, defineConfig } from "@modern-js/app-tools";

export default defineConfig({
  plugins: [appTools()],
  source: {
    alias: {
      "@": "./src",
    },
    disableDefaultEntries: true,
    entries: {
      main: "./src/entry.tsx",
    },
    mainEntryName: "main",
  },
  server: {
    publicDir: false,
    ssr: false,
    routes: {
      main: {
        route: "/",
      },
    },
  },
  html: {
    favicon: "./public/assets-for-opendex/favicon.ico",
    title: "Opendex",
  },
  performance: {
    buildCache: false,
  },
  tools: {
    rspack(config) {
      config.cache = false;
      return config;
    },
  },
});
