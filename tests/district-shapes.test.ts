import { describe, expect, it } from "vitest";

import { DISTRICT_SHAPES } from "@/lib/district-shapes";

const EXPECTED = [
  "ampara",
  "anuradhapura",
  "badulla",
  "batticaloa",
  "colombo",
  "galle",
  "gampaha",
  "hambantota",
  "jaffna",
  "kalutara",
  "kandy",
  "kegalle",
  "kilinochchi",
  "kurunegala",
  "mannar",
  "matale",
  "matara",
  "monaragala",
  "mullaitivu",
  "nuwara-eliya",
  "polonnaruwa",
  "puttalam",
  "ratnapura",
  "trincomalee",
  "vavuniya",
];

describe("district shapes", () => {
  it("covers all 25 Sri Lankan districts", () => {
    expect(DISTRICT_SHAPES).toHaveLength(25);
    expect(DISTRICT_SHAPES.map((d) => d.slug).sort()).toEqual(EXPECTED);
  });

  it("gives every district a drawable path", () => {
    for (const district of DISTRICT_SHAPES) {
      expect(district.path.startsWith("M")).toBe(true);
      expect(district.path.includes("Z")).toBe(true);
    }
  });
});
