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
    publicDir: ["public/assets-for-opendex"],
    ssr: false,
    routes: {
      main: {
        route: "/",
      },
    },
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
