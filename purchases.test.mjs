import { test } from "node:test";
import assert from "node:assert/strict";
import { pointsForSpend } from "./src/purchases.mjs";

test("1 point per whole dollar", () => {
  assert.equal(pointsForSpend(1), 1);
  assert.equal(pointsForSpend(20), 20);
});
