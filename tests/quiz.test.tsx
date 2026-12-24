import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Quiz } from "@/components/Quiz";
import { DERIVATIVE_CHECK, score } from "@/lib/quiz";

describe("score", () => {
  it("counts only correct answers", () => {
    expect(score(DERIVATIVE_CHECK, { meaning: 1, flat: 0 })).toBe(2);
    expect(score(DERIVATIVE_CHECK, { meaning: 0 })).toBe(0);
  });
});

describe("Quiz", () => {
  it("gives instant feedback in check mode and reports the answers", () => {
    const onDone = vi.fn();
    render(<Quiz questions={DERIVATIVE_CHECK} mode="check" onDone={onDone} />);
    fireEvent.click(screen.getByRole("button", { name: "how high the curve is there" }));
    expect(screen.getByText(/Not quite/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    fireEvent.click(screen.getByRole("button", { name: "at x = 0" }));
    expect(screen.getByText(/Yes!/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onDone).toHaveBeenCalledWith({ meaning: 0, flat: 0 });
  });

  it("does not reveal the answer in the warm-up", () => {
    render(<Quiz questions={DERIVATIVE_CHECK} mode="pre" onDone={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "how high the curve is there" }));
    expect(screen.queryByText(/Not quite/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Yes!/)).not.toBeInTheDocument();
  });

  it("locks the answer once chosen", () => {
    render(<Quiz questions={DERIVATIVE_CHECK} mode="check" onDone={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "the area under the curve" }));
    expect(screen.getByRole("button", { name: "how steep the curve is there" })).toBeDisabled();
  });
});
