import { test } from "node:test";
import assert from "node:assert/strict";
import { isEmail, isImo, isPhone, looksAutomated, makeReference, summarise, MIN_FILL_MS } from "../src/lib/validate.ts";

test("email addresses", () => {
  assert.ok(isEmail("ops@shipco.com"));
  assert.ok(isEmail(" master@vessel.co.uk "));
  assert.ok(!isEmail("ops@shipco"));
  assert.ok(!isEmail("not an email"));
});

test("IMO numbers use the check digit", () => {
  assert.ok(isImo("9074729")); // published example: 9*7+0*6+7*5+4*4+7*3+2*2 = 139 -> 9
  assert.ok(isImo("IMO 9074729"));
  assert.ok(!isImo("9074728"));
  assert.ok(!isImo("123456"));
});

test("phone numbers", () => {
  assert.ok(isPhone("+880 1712 345678"));
  assert.ok(isPhone("(04) 123-4567"));
  assert.ok(!isPhone("12345"));
  assert.ok(!isPhone("call me"));
});

test("time trap and honeypot", () => {
  assert.ok(looksAutomated(1000, 1000 + MIN_FILL_MS - 1, false));
  assert.ok(looksAutomated(0, 60_000, true));
  assert.ok(!looksAutomated(0, 60_000, false));
});

test("reference format", () => {
  const ref = makeReference("Q", new Date("2026-05-01"), () => 0);
  assert.equal(ref, "Q-AAAA-2026");
  assert.match(makeReference("C"), /^C-[A-Z2-9]{4}-\d{4}$/);
});

test("summary skips empty fields and keeps multi-line text readable", () => {
  const out = summarise([["Name", "Ali"], ["Company", ""], ["Services", ["Ship repair", "Spares"]], ["Description", "Line 1\nLine 2"]]);
  assert.equal(out, "Name: Ali\nServices: Ship repair, Spares\nDescription:\nLine 1\nLine 2");
});
