import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { summarizeRsvps } from "./rsvp-summary";

describe("private RSVP totals", () => {
  test("counts each confirmed companion as a guest", () => {
    assert.equal(summarizeRsvps([{ asiste: true, personas: 3 }]).guests, 3);
  });
  test("excludes declined groups from attending guests", () => {
    assert.equal(summarizeRsvps([{ asiste: false, personas: 2 }]).guests, 0);
  });
});