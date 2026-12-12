import { test } from "node:test";
import assert from "node:assert/strict";
import { services } from "../components/catalog";
import {
  bookingTotals,
  availableArtist,
  availableStartTimes,
} from "../lib/booking";
test("all 19 services have unique identifiers and positive demo pricing/duration", () => {
  assert.equal(services.length, 19);
  assert.equal(new Set(services.map((s) => s.id)).size, 19);
  assert.ok(services.every((s) => s.price > 0 && s.minutes > 0));
});
test("selected service totals use catalogue and do not double count", () => {
  const x = bookingTotals(services, ["trim", "wash", "trim", "unknown"]);
  assert.equal(x.total, 849);
  assert.equal(x.minutes, 75);
  assert.equal(x.chosen.length, 2);
});
test("overlap excludes a reserved artist, adjacent bookings allowed", () => {
  const reservations = [
    { date: "2026-12-13", slot: "600", stylist: "a", minutes: 60 },
  ];
  assert.equal(
    availableArtist(["a", "b"], reservations, "2026-12-13", 630, 45),
    "b",
  );
  assert.equal(
    availableArtist(["a"], reservations, "2026-12-13", 660, 45),
    "a",
  );
  assert.equal(
    availableArtist(["a"], reservations, "2026-12-14", 630, 45),
    "a",
  );
});
test("closing time and today lead time constrain slots", () => {
  assert.equal(availableStartTimes(60, false, 0).at(-1), 1140);
  assert.ok(availableStartTimes(60, true, 650).every((n) => n > 665));
  assert.equal(availableStartTimes(601, false, 0).length, 0);
});
