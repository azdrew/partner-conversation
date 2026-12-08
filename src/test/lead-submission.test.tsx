import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";
import { GOOGLE_FORM_ACTION } from "@/lib/partnership-submission";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function openSignup() {
  vi.spyOn(console, "log").mockImplementation(() => {});
  const Component = Route.options.component;
  if (!Component) throw new Error("Checklist component is missing");
  render(<Component />);
  fireEvent.click(screen.getByRole("button", { name: /Continue to Digital Offer/ }));
  fireEvent.click(screen.getByRole("button", { name: /Analyze Partnership Fit/ }));
}

function fillLead() {
  fireEvent.change(screen.getByLabelText("First Name"), { target: { value: "Andrew" } });
  fireEvent.change(screen.getByLabelText("Creator Email Address"), {
    target: { value: "creator@example.com" },
  });
}

describe("Screen 3 submission", () => {
  it("blocks invalid leads visibly without sending or advancing", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    openSignup();
    fireEvent.click(screen.getByRole("button", { name: /Generate Product Blueprint & Open Dashboard/ }));
    expect(screen.getByLabelText("First Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Creator Email Address")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByRole("alert")).toHaveLength(2);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Print / Save Blueprint (PDF)" })).toBeNull();
  });

  it("sends a no-cors POST with empty-answer defaults and advances after completion", async () => {
    let finish: (() => void) | undefined;
    const pending = new Promise<void>((resolve) => { finish = resolve; });
    const fetchMock = vi.fn().mockReturnValue(pending);
    vi.stubGlobal("fetch", fetchMock);
    openSignup();
    fillLead();
    fireEvent.click(screen.getByRole("button", { name: /Generate Product Blueprint & Open Dashboard/ }));
    expect(screen.getByRole("button", { name: /Sending your blueprint/ })).toBeDisabled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error("Submission was not sent");
    const [url, options] = call;
    expect(url).toBe(GOOGLE_FORM_ACTION);
    expect(options).toMatchObject({ method: "POST", mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" } });
    expect(options.body).toBeInstanceOf(URLSearchParams);
    expect(options.body.get("entry.2005620554")).toBe("Andrew");
    expect(options.body.get("entry.1045781291")).toBe("creator@example.com");
    expect(options.body.get("entry.839337160")).toContain("Recurring questions: 1) None / 2) None / 3) None");
    expect(options.body.get("entry.839337160")).toContain("Product formats: None");
    expect(screen.queryByRole("button", { name: "Print / Save Blueprint (PDF)" })).toBeNull();
    if (!finish) throw new Error("Missing request completion");
    finish();
    expect(await screen.findByRole("button", { name: "Print / Save Blueprint (PDF)" })).toBeEnabled();
  });

  it("advances after a rejected request submitted through the form", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Network failed")));
    openSignup();
    fillLead();
    const form = screen.getByLabelText("Creator Email Address").closest("form");
    if (!form) throw new Error("Signup form is missing");
    fireEvent.submit(form);
    expect(await screen.findByRole("button", { name: "Print / Save Blueprint (PDF)" })).toBeEnabled();
  });
});