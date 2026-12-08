import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Blueprint printing", () => {
  it("opens the browser print dialog instead of the Whop checkout", async () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const print = vi.spyOn(window, "print").mockImplementation(() => {});
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({}));

    const Component = Route.options.component;
    if (!Component) throw new Error("Checklist component is missing");
    render(<Component />);

    fireEvent.click(screen.getByRole("button", { name: /Continue to Digital Offer/ }));
    fireEvent.click(screen.getByRole("button", { name: /Analyze Partnership Fit/ }));
    fireEvent.change(screen.getByLabelText("First Name"), { target: { value: "Andrew" } });
    fireEvent.change(screen.getByLabelText("Creator Email Address"), {
      target: { value: "andrew@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Generate Product Blueprint & Open Dashboard/ }));

    const printButton = await screen.findByRole("button", { name: "Print / Save Blueprint (PDF)" });
    fireEvent.click(printButton);

    await waitFor(() => expect(print).toHaveBeenCalledTimes(1));
    expect(open).not.toHaveBeenCalled();
  });
});
