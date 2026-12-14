import { test } from "node:test";
import assert from "node:assert/strict";
import { tierForPoints } from "./src/tiers.mjs";

test("1000 points reaches Gold", () => {
  assert.equal(tierForPoints(1000), "gold");
});

test("250 points is Silver", () => {
  assert.equal(tierForPoints(250), "silver");
});

// Regression: gold threshold was wrongly deployed as >= 5000, so members
// with 1,000-4,999 points showed Silver (memberStatus(1200) -> "silver").
test("1200 points reaches Gold (regression)", () => {
  assert.equal(tierForPoints(1200), "gold");
});

test("4999 points stays Gold", () => {
  assert.equal(tierForPoints(4999), "gold");
});

test("999 points stays Silver", () => {
  assert.equal(tierForPoints(999), "silver");
});
