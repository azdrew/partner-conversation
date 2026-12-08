import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
}));

afterEach(cleanup);

function openSignup() {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const Component = Route.options.component;
  if (!Component) throw new Error("Checklist component is missing");
  render(<Component />);
  fireEvent.click(screen.getByRole("button", { name: /Continue to Digital Offer/ }));
  fireEvent.click(screen.getByRole("button", { name: /Analyze Partnership Fit/ }));
}

describe("Signup validation timing", () => {
  it("shows no errors while typing before the first submission", () => {
    openSignup();
    fireEvent.change(screen.getByLabelText("Creator Email Address"), { target: { value: "invalid" } });
    fireEvent.blur(screen.getByLabelText("Creator Email Address"));
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });

  it("marks both missing fields only after submission", () => {
    openSignup();
    fireEvent.click(screen.getByRole("button", { name: /Generate Product Blueprint & Open Dashboard/ }));
    expect(screen.getByLabelText("First Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Creator Email Address")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByRole("alert")).toHaveLength(2);
  });

  it("clears only the edited field's error as soon as typing starts", () => {
    openSignup();
    fireEvent.click(screen.getByRole("button", { name: /Generate Product Blueprint & Open Dashboard/ }));
    fireEvent.change(screen.getByLabelText("First Name"), { target: { value: "A" } });
    expect(screen.getByLabelText("First Name")).toHaveAttribute("aria-invalid", "false");
    expect(screen.getByLabelText("Creator Email Address")).toHaveAttribute("aria-invalid", "true");
    fireEvent.change(screen.getByLabelText("Creator Email Address"), { target: { value: "a" } });
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });
});