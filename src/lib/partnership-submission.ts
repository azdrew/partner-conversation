import { z } from "zod";

export const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScpleyClNL9pi69t5O2WHcOHhllbh9JbGehEcjX66ZiQD_wAA/formResponse";

export const leadSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { message: "Enter your first name." })
    .max(100, { message: "First name must be less than 100 characters." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Enter your email address." })
    .max(255, { message: "Email must be less than 255 characters." })
    .email({ message: "Enter a valid email address." }),
});

export type ChecklistDetails = {
  questions: string[];
  content: string;
  monetization: string;
  demand: string;
  audience: string;
  problem: string;
  result: string;
  selectedFormats: string[];
};

function concise(value: string): string {
  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized ? normalized.slice(0, 240) : "Not provided";
}

export function buildPartnershipSummary(details: ChecklistDetails): string {
  const questions = details.questions
    .map((question, index) => question.trim() ? `${index + 1}) ${question.trim()}` : "")
    .filter(Boolean)
    .join(" / ");

  return [
    "[Partner Checklist]",
    `Recurring questions: ${concise(questions)}`,
    `High-performing content: ${concise(details.content)}`,
    `Current monetization: ${concise(details.monetization)}`,
    `Demand pattern: ${concise(details.demand)}`,
    `Target audience: ${concise(details.audience)}`,
    `Core problem: ${concise(details.problem)}`,
    `Useful result: ${concise(details.result)}`,
    `Product formats: ${concise(details.selectedFormats.join(", "))}`,
  ].join("\n");
}

export function buildGoogleFormBody(
  lead: z.infer<typeof leadSchema>,
  details: ChecklistDetails,
): URLSearchParams {
  return new URLSearchParams({
    "entry.2005620554": lead.firstName,
    "entry.1045781291": lead.email,
    "entry.839337160": buildPartnershipSummary(details),
  });
}
