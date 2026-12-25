import test from "node:test";
import assert from "node:assert/strict";
import { formatBanglaTime } from "../dist/esm/index.js";

const at = (hour, minute) => new Date(2026, 3, 14, hour, minute);

test("formatBanglaTime defaults to Bangla digits and accepts English digits", () => {
  assert.equal(formatBanglaTime(at(10, 30)), "সকাল ১০টা ৩০ মিনিট");
  assert.equal(formatBanglaTime(at(17, 5), { digits: "en" }), "বিকাল 5টা 5 মিনিট");
  assert.equal(formatBanglaTime(at(0, 0), { digits: "bn" }), "রাত ১২টা ০ মিনিট");
  assert.equal(formatBanglaTime(at(12, 0)), "দুপুর ১২টা ০ মিনিট");
});

test("formatBanglaTime switches day periods at the local hour boundary", () => {
  for (const [hour, before, after] of [
    [4, "রাত", "ভোর"],
    [6, "ভোর", "সকাল"],
    [12, "সকাল", "দুপুর"],
    [16, "দুপুর", "বিকাল"],
    [18, "বিকাল", "সন্ধ্যা"],
    [20, "সন্ধ্যা", "রাত"],
  ]) {
    assert.equal(formatBanglaTime(at(hour - 1, 59)).split(" ")[0], before);
    assert.equal(formatBanglaTime(at(hour, 0)).split(" ")[0], after);
  }
});

test("formatBanglaTime rejects an invalid date", () => {
  assert.throws(() => formatBanglaTime(new Date(NaN)), RangeError);
});
