import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TraceDigit } from "@/components/TraceDigit";

describe("TraceDigit", () => {
  it("shows where to start and how much is traced", () => {
    render(<TraceDigit text="3" kind="star" onDone={() => {}} />);
    expect(screen.getByRole("img", { name: /Trace the number 3/ })).toBeInTheDocument();
    expect(screen.getByText(/Start at the green dot/)).toHaveTextContent("Traced: 0%");
  });

  it("can be finished without dragging, and then shows that many numbered things", () => {
    const onDone = vi.fn();
    const { container } = render(<TraceDigit text="4" kind="duck" onDone={onDone} />);
    fireEvent.click(screen.getByRole("button", { name: "Show me how" }));
    expect(container.querySelectorAll(".trace-demo")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "I wrote it on paper" }));
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/You wrote/)).toHaveTextContent("You wrote 4!");
    expect(container.querySelectorAll(".trace-things text")).toHaveLength(4);
    expect(screen.queryByRole("button", { name: "I wrote it on paper" })).toBeNull();
  });
});
