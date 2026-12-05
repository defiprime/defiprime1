import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.mjs";

function assetsReturning(status, headers = {}) {
  const seen = [];
  return {
    seen,
    fetch: async (request) => {
      seen.push(new URL(request.url).pathname);
      return new Response(status === 200 ? "page" : null, { status, headers });
    },
  };
}

async function get(path, assets) {
  return worker.fetch(new Request(`https://defiprime.com${path}`), { ASSETS: assets });
}

test("html_handling temporary redirect from .html becomes permanent", async () => {
  const assets = assetsReturning(307, { location: "/aero-merger-migration-rewards" });
  const response = await get("/aero-merger-migration-rewards.html", assets);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "/aero-merger-migration-rewards");
});

test("html_handling temporary redirect from a trailing slash becomes permanent", async () => {
  const assets = assetsReturning(307, { location: "/exchanges" });
  const response = await get("/exchanges/", assets);
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "/exchanges");
});

test("redirects declared in _redirects keep their own status", async () => {
  const assets = assetsReturning(302, { location: "/elsewhere" });
  const response = await get("/promo.html", assets);
  assert.equal(response.status, 302);
});

test("pages served directly pass through unchanged", async () => {
  const assets = assetsReturning(200);
  const response = await get("/exchanges", assets);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "page");
});

test("tag pages keep their .html URL with a 200", async () => {
  const assets = assetsReturning(200);
  const response = await get("/t/dexs.html", assets);
  assert.equal(response.status, 200);
  assert.deepEqual(assets.seen, ["/t/dexs"]);
});
