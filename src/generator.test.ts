import assert from "node:assert/strict";
import test from "node:test";
import { generateTypes } from "./generator.js";

test("generates interfaces for nested JSON", () => {
  const result = generateTypes({ id: 1, profile: { display_name: "Ada" }, tags: ["ts"] }, { rootName: "User" });
  assert.equal(result, `export interface User {\n  id: number;\n  profile: Profile;\n  tags: (string)[];\n}\n\nexport interface Profile {\n  display_name: string;\n}\n`);
});

test("handles top-level primitive values", () => {
  assert.equal(generateTypes(true, { rootName: "Enabled" }), "export type Enabled = boolean;\n");
});
