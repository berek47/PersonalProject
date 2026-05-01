import fs from "node:fs";
import { chromium, defineConfig, devices, firefox, webkit } from "@playwright/test";

const projects = [
  {
    name: "chromium",
    device: "Desktop Chrome",
    executablePath: chromium.executablePath(),
  },
  {
    name: "firefox",
    device: "Desktop Firefox",
    executablePath: firefox.executablePath(),
  },
  {
    name: "webkit",
    device: "Desktop Safari",
    executablePath: webkit.executablePath(),
  },
]
  .filter(
    ({ executablePath }) => process.env.CI || fs.existsSync(executablePath)
  )
  .map(({ name, device }) => ({
    name,
    use: { ...devices[device] },
  }));

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects,
  webServer: [
    {
      command: "npm run dev",
      cwd: "../server",
      url: "http://localhost:4000/health",
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
    {
      command: "npm run dev",
      url: "http://localhost:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
  ],
});
