import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "e2e",
  workers: 1,
  timeout: 60000,
  webServer: {
    command: "npm start -- -H 127.0.0.1 -p 3100",
    port: 3100,
    env: { DATABASE_URL: "" },
  },
  use: {
    baseURL: "http://127.0.0.1:3100",
    viewport: { width: 1440, height: 930 },
    launchOptions: {
      executablePath: process.env.CHROME_BIN,
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
        "--disable-dev-shm-usage",
      ],
    },
  },
});
