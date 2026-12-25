import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { LimitsLesson } from "@/app/lessons/limits/LimitsLesson";

beforeAll(() => {
  // Mafs measures its container; jsdom has no layout, so give it a stub.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

function answerWarmUp() {
  click("the value of f at exactly x = 1");
  click("Next question");
  click("is 2");
  click("Continue");
}

describe("LimitsLesson", () => {
  it("can be finished with sliders and buttons only (no dragging)", () => {
    render(<LimitsLesson />);
    answerWarmUp();

    // Step 1: slide onto the hole.
    fireEvent.change(screen.getByRole("slider"), { target: { value: "1" } });
    expect(screen.getByText(/At x = 1 there is/)).toBeInTheDocument();
    click("Where is it heading?");

    // Step 2: halve the gap from both sides until "extremely close".
    for (let i = 0; i < 7; i++) {
      click(/From the left/);
      click(/From the right/);
    }
    expect(screen.getByText(/That is the/)).toBeInTheDocument();
    click("Try a challenge");

    // Step 3: standing on the hole does not count; 1.005 does.
    fireEvent.change(screen.getByRole("slider"), { target: { value: "1" } });
    expect(screen.getByText(/That's the hole/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider"), { target: { value: "1.005" } });
    click("One more idea");

    // Step 4: the jump disagrees from each side.
    for (let i = 0; i < 7; i++) {
      click(/From the left/);
      click(/From the right/);
    }
    expect(screen.getByText(/does not exist/)).toBeInTheDocument();
    click("Final check");

    // Final check: both right this time.
    click("the value f(x) gets closer to as x gets close to 1");
    click("Next question");
    click("does not exist");
    click("Continue");
    expect(screen.getByLabelText("Warm-up 0/2 → Final 2/2")).toBeInTheDocument();
  });

  it("disables a side once it is extremely close", () => {
    render(<LimitsLesson />);
    answerWarmUp();
    fireEvent.change(screen.getByRole("slider"), { target: { value: "1" } });
    click("Where is it heading?");
    for (let i = 0; i < 7; i++) click(/From the left/);
    expect(screen.getByRole("button", { name: /From the left/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /From the right/ })).toBeEnabled();
  });
});
