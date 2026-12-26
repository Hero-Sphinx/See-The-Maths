import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { BalanceLesson } from "@/app/lessons/balance/BalanceLesson";
import { LinesLesson } from "@/app/lessons/lines/LinesLesson";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const quiz = (first: string, second: string, last = "Continue") => {
  click(first);
  click("Next question");
  click(second);
  click(last);
};

describe("BalanceLesson", () => {
  it("can be finished with buttons only", () => {
    render(<BalanceLesson />);
    quiz("take 7 from both sides", "24");

    click("Take 2 off the left side only");
    expect(screen.getByText(/It tips!/)).toBeInTheDocument();
    click("Undo, and take 2 off both sides");
    click("Solve one yourself");

    // A move that makes decimals, then start over.
    click("÷ 3 on both sides");
    expect(screen.getByText(/Decimals make this harder/)).toBeInTheDocument();
    click("Start over");
    click("− 3 from both sides");
    click("÷ 2 on both sides");
    expect(screen.getByText(/Solved:/)).toBeInTheDocument();
    click("Try a challenge");

    click("+ 4 to both sides");
    click("÷ 3 on both sides");
    click("Check the answer");

    click("15");
    expect(screen.getByText(/Not quite/)).toBeInTheDocument();
    click("11");
    click("Final check");

    quiz("take 7 from both sides", "6", "Continue");
    expect(screen.getByLabelText("Warm-up 1/2 → Final 2/2")).toBeInTheDocument();
  });
});

describe("LinesLesson", () => {
  it("can be finished with sliders only", () => {
    render(<LinesLesson />);
    quiz("at y = 3", "y = −x + 4");

    fireEvent.change(screen.getByRole("slider"), { target: { value: "2" } });
    click("Now meet m");
    fireEvent.change(screen.getByRole("slider"), { target: { value: "-1" } });
    expect(screen.getByText(/down 1 for every 1 step right/)).toBeInTheDocument();
    click("Match a line");

    const [m, b] = screen.getAllByRole("slider");
    fireEvent.change(m, { target: { value: "2" } });
    expect(screen.getByText(/b is too big/)).toBeInTheDocument();
    fireEvent.change(b, { target: { value: "-1" } });
    click("Next challenge");

    const [m2, b2] = screen.getAllByRole("slider");
    fireEvent.change(m2, { target: { value: "-0.5" } });
    fireEvent.change(b2, { target: { value: "3" } });
    click("Final check");

    quiz("at y = 2", "y = −x + 4");
    expect(screen.getByLabelText("Warm-up 1/2 → Final 2/2")).toBeInTheDocument();
  });
});
