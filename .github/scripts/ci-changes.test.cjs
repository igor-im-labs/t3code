const assert = require("node:assert/strict");
const test = require("node:test");

const { decide, readWorkspace } = require("./ci-changes.cjs");

const packages = readWorkspace();
const appGates = [
  "build",
  "desktop_launch",
  "test",
  "test_web",
  "test_server",
  "rust",
  "release_smoke",
  "ghostty",
  "mobile_native",
];

test("policy and workflow changes do not start app jobs on pull requests", () => {
  for (const file of [
    ".aisteering/project.json",
    ".aisteering/summaries/2026-12-31-ci-policy.md",
    ".github/workflows/sync-upstream.yml",
    ".github/workflows/ci.yml",
    ".github/actions/ci-changes/action.yml",
    ".github/scripts/ci-changes.cjs",
    ".github/scripts/ci-changes.test.cjs",
  ]) {
    const { outputs } = decide([file], packages, false);
    for (const gate of appGates) assert.equal(outputs[gate], false, `${file}: ${gate}`);
    assert.equal(outputs.test_packages, "", file);
  }
});

test("release workflow changes run release smoke without app tests", () => {
  for (const file of [
    ".github/workflows/release.yml",
    ".github/workflows/release-desktop.yml",
    ".github/workflows/publish-aur.yml",
  ]) {
    const { outputs } = decide([file], packages, false);
    assert.equal(outputs.release_smoke, true);
    for (const gate of appGates.filter((gate) => gate !== "release_smoke")) {
      assert.equal(outputs[gate], false, gate);
    }
  }
});

test("app changes still select their owners", () => {
  assert.equal(decide(["apps/server/src/bin.ts"], packages, false).outputs.test_server, true);
  assert.equal(decide(["apps/web/src/AppRoot.tsx"], packages, false).outputs.test_web, true);
  assert.equal(decide(["apps/mobile/src/Example.kt"], packages, false).outputs.mobile_native, true);
  assert.equal(decide(["native/resource-monitor/src/main.rs"], packages, false).outputs.rust, true);
});

test("unknown code paths and explicit full runs select every job", () => {
  for (const { files, full } of [
    { files: ["new-feature/source.ts"], full: false },
    { files: null, full: true },
    { files: [".github/workflows/ci.yml"], full: true },
  ]) {
    const { outputs } = decide(files, packages, full);
    for (const gate of appGates) assert.equal(outputs[gate], true, gate);
  }
});

test("server benchmark exclusion keeps all other tests", async () => {
  const { excludeTestFiles } = await import("../../scripts/lib/cached-tests.ts");
  const files = [
    "apps/server/src/server.test.ts",
    "apps/server/benchmarks/transferBudgetV2.integration.test.ts",
    "apps/server/benchmarks/wireTransferBenchmark.integration.test.ts",
  ];
  assert.deepEqual(excludeTestFiles(files, files.slice(1)), ["apps/server/src/server.test.ts"]);
});
