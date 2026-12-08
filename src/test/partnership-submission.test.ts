import { describe, expect, it } from "vitest";

import {
  buildGoogleFormBody,
  buildPartnershipSummary,
  leadSchema,
  type ChecklistDetails,
} from "@/lib/partnership-submission";

const details: ChecklistDetails = {
  questions: ["How do I price my guide?", "Where should I launch?", "How long should it be?"],
  content: "My pricing breakdown reel",
  monetization: "One coaching package",
  demand: "turning expertise into a digital product",
  audience: "Creators with an engaged audience",
  problem: "They do not know what to sell",
  result: "A validated digital offer",
  selectedFormats: ["Ebook / Written Guide", "Actionable Toolkit / Checklists"],
};

describe("Partnership submission", () => {
  it("requires a first name", () => {
    const result = leadSchema.safeParse({ firstName: "  ", email: "creator@example.com" });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("Enter your first name.");
  });

  it("rejects an invalid email address", () => {
    const result = leadSchema.safeParse({ firstName: "Andrew", email: "not-an-email" });

    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.message === "Enter a valid email address.")).toBe(true);
  });

  it("maps the lead and checklist summary to the requested Google Form entries", () => {
    const lead = leadSchema.parse({ firstName: " Andrew ", email: " creator@example.com " });
    const body = buildGoogleFormBody(lead, details);

    expect(body.get("entry.2005620554")).toBe("Andrew");
    expect(body.get("entry.1045781291")).toBe("creator@example.com");
    expect(body.get("entry.839337160")).toContain("1) How do I price my guide?");
    expect(body.get("entry.839337160")).toContain("Target audience: Creators with an engaged audience");
    expect(body.get("entry.839337160")).toContain("Product formats: Ebook / Written Guide, Actionable Toolkit / Checklists");
  });

  it("prefixes every checklist summary with the partner checklist tag", () => {
    expect(buildPartnershipSummary(details).startsWith("[Partner Checklist]\n")).toBe(true);
  });

  it("defaults unanswered checklist fields to None in the payload", () => {
    const body = buildGoogleFormBody({ firstName: "Andrew", email: "creator@example.com" }, {
      questions: [], content: "", monetization: "", demand: "", audience: "",
      problem: "", result: "", selectedFormats: [],
    });
    expect(body.get("entry.839337160")).toBe([
      "[Partner Checklist]", "Recurring questions: None", "High-performing content: None",
      "Current monetization: None", "Demand pattern: None", "Target audience: None",
      "Core problem: None", "Useful result: None", "Product formats: None",
    ].join("\n"));
  });
});
