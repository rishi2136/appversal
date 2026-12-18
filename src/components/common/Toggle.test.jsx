import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Toggle } from "./Toggle";

describe("Toggle", () => {
  it("exposes its pressed state and calls onChange", () => {
    const onChange = vi.fn();
    render(<Toggle checked={false} label="Enable comments" onChange={onChange} />);
    const control = screen.getByRole("button", { name: "Enable comments" });
    expect(control.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(control);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
