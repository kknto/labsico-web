import { execSync } from "node:child_process";

const isCloudflareTarget =
  process.argv.includes("--cloudflare") ||
  Boolean(process.env.WORKERS_CI) ||
  Boolean(process.env.CF_PAGES);

function run(command) {
  execSync(command, { stdio: "inherit" });
}

run("npx next build");

if (isCloudflareTarget) {
  run("npx opennextjs-cloudflare build --skipNextBuild");
}
