import { createRequire } from "node:module"; const require = createRequire(import.meta.url);

// src/pantry.ts
import { join as join2 } from "node:path";
import { execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, statSync } from "node:fs";

// src/pantryMount.ts
function ensureMountPoint(path, io) {
  try {
    io.mkdir(path);
    return;
  } catch {
  }
  io.sudo(["mkdir", "-p", "--", path]);
  const { uid, gid } = io.ids();
  io.sudo(["chown", `${uid}:${gid}`, "--", path]);
}

// src/pantryPaths.ts
import { createHash } from "node:crypto";
import { basename, isAbsolute, join, resolve } from "node:path";
function pantryPaths(input, home, workspace) {
  const listed = [
    ...new Set(
      input.split("\n").map((line) => line.trim()).filter(Boolean).map(
        (line) => line === "~" ? home : line.startsWith("~/") ? join(home, line.slice(2)) : isAbsolute(line) ? resolve(line) : resolve(workspace, line)
      )
    )
  ];
  const inside = (path) => listed.some((other) => other !== path && path.startsWith(other + "/"));
  return {
    paths: listed.filter((path) => !inside(path)).map((path) => ({ path, folder: pantryFolder(path) })),
    nested: listed.filter(inside)
  };
}
function pantryFolder(path) {
  const name = basename(path).replace(/[^A-Za-z0-9._-]/g, "_") || "root";
  const id = createHash("sha256").update(path).digest("hex").slice(0, 16);
  return `${id}-${name}`;
}
var UNAVAILABLE = {
  not_granted: "only runs on the default branch and pull requests from this repository get one",
  no_drive: "this runner started from a machine saved before pantries; a later run will have one",
  no_room: "no disk room on this machine right now",
  cache_dir_in_use: "the /cache folder is not empty"
};
function unavailableReason(answer) {
  if (answer.reason === "attach_lease" && answer.readOnly)
    return "nothing has been saved from the default branch yet";
  return (answer.reason && UNAVAILABLE[answer.reason]) ?? "Boba could not attach it this time";
}

// src/stepFile.ts
import { readFileSync } from "node:fs";
var STEP_FILES = {
  vm: "/run/boba/step.json",
  container: "/__e/boba/step.json"
};
function readStepFile() {
  const places = ["vm", "container"];
  for (const place of places) {
    let text;
    try {
      text = readFileSync(STEP_FILES[place], "utf8");
    } catch {
      continue;
    }
    return parseStepFile(text, place);
  }
  return null;
}
function parseStepFile(text, place) {
  const parsed = JSON.parse(text);
  if (typeof parsed === "object" && parsed !== null && "apiUrl" in parsed && "token" in parsed && typeof parsed.apiUrl === "string" && typeof parsed.token === "string")
    return { apiUrl: parsed.apiUrl, token: parsed.token, place };
  throw new Error(`${STEP_FILES[place]} is not what Boba writes there`);
}

// src/pantry.ts
var ROOT = "/cache";
var ATTACH_TIMEOUT_MS = 12e4;
function notice(text) {
  console.log(`::notice::Boba pantry: ${text}`);
}
function unavailable(reason) {
  notice(`not available for this run (${reason}). The job continues without it.`);
}
async function attach(apiUrl, token) {
  try {
    const response = await fetch(`${apiUrl.replace(/\/$/, "")}/api/boba/pantry`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(ATTACH_TIMEOUT_MS)
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}
function mount(source, path) {
  mkdirSync(source, { recursive: true });
  ensureMountPoint(path, {
    mkdir: (folder) => mkdirSync(folder, { recursive: true }),
    sudo: (args) => execFileSync("sudo", ["-n", ...args], { stdio: "ignore" }),
    ids: () => ({ uid: process.getuid?.() ?? 1001, gid: process.getgid?.() ?? 1001 })
  });
  execFileSync("sudo", ["-n", "mount", "--bind", "--", source, path], {
    stdio: "ignore"
  });
}
async function main() {
  const home = process.env.HOME ?? "/home/runner";
  const { paths, nested } = pantryPaths(
    process.env.INPUT_PATH ?? "",
    home,
    process.env.GITHUB_WORKSPACE ?? process.cwd()
  );
  let step = null;
  try {
    step = readStepFile();
  } catch {
    step = null;
  }
  if (!step) return unavailable("this run is not on a Boba runner");
  if (step.place === "container")
    return unavailable("jobs with container: don't get a pantry");
  if (process.env.BOBA_PANTRY !== "1") {
    const answer = await attach(step.apiUrl, step.token);
    if (!answer) return unavailable("Boba could not be reached");
    if (answer.state !== "attached")
      return unavailable(unavailableReason(answer));
    const env = process.env.GITHUB_ENV;
    if (env) appendFileSync(env, `BOBA_PANTRY=1
NSC_CACHE_PATH=${ROOT}
`);
    const branch = answer.defaultBranch ?? "the default branch";
    notice(
      answer.readOnly ? `restored from ${branch}. Changes in this pull request are not saved.` : answer.hit ? `restored from the last run of ${branch}.` : "empty, first run. Saved when this job ends."
    );
  }
  for (const path of nested)
    notice(`skipped ${path}: it is inside another listed path.`);
  for (const { path, folder } of paths) {
    try {
      if (statSync(path, { throwIfNoEntry: false })?.isFile()) {
        notice(`skipped ${path}: it is a file.`);
        continue;
      }
      mount(join2(ROOT, "pantry", folder), path);
    } catch {
      notice(`skipped ${path}: Boba could not put it in the pantry.`);
    }
  }
}
main().catch(() => unavailable("Boba could not attach it this time")).finally(() => {
  process.exitCode = 0;
});
