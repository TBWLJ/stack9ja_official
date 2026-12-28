import test from "node:test";
import assert from "node:assert/strict";
import { addOns, carePlans, formatNaira, packagePriceLabel, servicePackages } from "../src/index.ts";

test("catalogue contains the approved one-time package prices and ranges", () => {
  assert.equal(packagePriceLabel(servicePackages.find((item) => item.key === "starter")!), "₦35,000");
  assert.equal(packagePriceLabel(servicePackages.find((item) => item.key === "business")!), "₦55,000 – ₦75,000");
  assert.equal(packagePriceLabel(servicePackages.find((item) => item.key === "store")!), "₦85,000 – ₦130,000");
  assert.equal(packagePriceLabel(servicePackages.find((item) => item.key === "custom")!), "Custom quotation");
});

test("care prices are monthly and optional add-ons are never implicit", () => {
  assert.deepEqual(carePlans.map((plan) => plan.priceMonthly), [7000, 9000, 14000]);
  assert.ok(addOns.every((addon) => addon.key && addon.pricing));
  assert.equal(formatNaira(7000), "₦7,000");
});
