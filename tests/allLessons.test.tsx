import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { AreaLesson } from "@/app/lessons/area/AreaLesson";
import { BothSidesLesson } from "@/app/lessons/both-sides/BothSidesLesson";
import { ChainLesson } from "@/app/lessons/chain-rule/ChainLesson";
import { ExponentialLesson } from "@/app/lessons/exponential/ExponentialLesson";
import { FunctionsLesson } from "@/app/lessons/functions/FunctionsLesson";
import { LikeTermsLesson } from "@/app/lessons/like-terms/LikeTermsLesson";
import { PolynomialsLesson } from "@/app/lessons/polynomials/PolynomialsLesson";
import { QuadraticsLesson } from "@/app/lessons/quadratics/QuadraticsLesson";
import { SystemsLesson } from "@/app/lessons/systems/SystemsLesson";
import { UnitCircleLesson } from "@/app/lessons/unit-circle/UnitCircleLesson";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const answer = (a: string, b: string) => {
  click(a);
  click("Next question");
  click(b);
  click("Continue");
};
const slide = (label: RegExp, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name: label }), { target: { value: String(value) } });
const finished = () => expect(screen.getByLabelText("Warm-up 2/2 → Final 2/2")).toBeInTheDocument();

describe("every new lesson can be finished without dragging", () => {
  it("Collect like terms", () => {
    render(<LikeTermsLesson />);
    answer("5x + 5", "3x and 5x");
    click("Slide like terms together");
    click("Your turn");
    for (let i = 0; i < 4; i++) click("One more x's");
    for (let i = 0; i < 7; i++) click("One more 1's");
    click("Final check");
    answer("5x + 5", "3x and 5x");
    finished();
  });

  it("x on both sides", () => {
    render(<BothSidesLesson />);
    answer("take x from both sides", "4");
    click("− x from both sides");
    click("− 2 from both sides");
    click("÷ 2 on both sides");
    expect(screen.getByText(/Solved:/)).toBeInTheDocument();
    click("Try a challenge");
    click("− x from both sides");
    click("+ 3 to both sides");
    click("÷ 3 on both sides");
    click("Final check");
    answer("take x from both sides", "4");
    finished();
  });

  it("Where two lines meet", () => {
    render(<SystemsLesson />);
    answer("the point where the lines cross", "never meet");
    slide(/^x =/, 2);
    click("Move a line");
    slide(/^b =/, 5);
    click("Final check");
    answer("the point where the lines cross", "never meet");
    finished();
  });

  it("Quadratics", () => {
    render(<QuadraticsLesson />);
    answer("9", "x = 2 and x = −2");
    for (const x of [-3, -2, -1, 1, 2, 3]) slide(/^x =/, x);
    click("Find the lowest point");
    slide(/^x =/, 2);
    click("Where it hits zero");
    slide(/^x =/, 1);
    slide(/^x =/, 3);
    click("Final check");
    answer("9", "x = 2 and x = −2");
    finished();
  });

  it("What is a function?", () => {
    render(<FunctionsLesson />);
    answer("5", "(1, 2), (1, 3), (2, 4)");
    click("Drop in 1");
    click("Drop in 2");
    click("Drop in 1");
    click("Drop in 3");
    click("Spot the fake");
    click("1 → 4, 2 → 4, 3 → 4");
    expect(screen.getByText(/Many inputs giving the same output is allowed/)).toBeInTheDocument();
    click("1 → 2, 1 → 5, 2 → 6");
    click("Final check");
    answer("5", "(1, 2), (1, 3), (2, 4)");
    finished();
  });

  it("Exponential growth", () => {
    render(<ExponentialLesson />);
    answer("32", "× 2 each day");
    for (let i = 0; i < 7; i++) click("Next day");
    click("Guess the day");
    click("day 10");
    click("Final check");
    answer("32", "× 2 each day");
    finished();
  });

  it("Polynomials", () => {
    render(<PolynomialsLesson />);
    answer("goes up", "y = x⁴ − x²");
    slide(/^degree =/, 2);
    slide(/^degree =/, 3);
    click("Flip the sign");
    slide(/^degree =/, 4);
    click(/Leading number/);
    click("Final check");
    answer("goes up", "y = x⁴ − x²");
    finished();
  });

  it("The unit circle", () => {
    render(<UnitCircleLesson />);
    answer("height (y)", "1");
    slide(/^angle =/, 90);
    click("Next");
    slide(/^angle =/, 180);
    click("Next");
    slide(/^angle =/, 45);
    click("Final check");
    answer("height (y)", "1");
    finished();
  });

  it("The chain rule", () => {
    render(<ChainLesson />);
    answer("10 times", "8");
    click("Turn A once");
    click("6 times");
    click("Two machines");
    click("18");
    click("Final check");
    answer("10 times", "8");
    finished();
  });

  it("Area under a curve", () => {
    render(<AreaLesson />);
    answer("closer to the true area", "6");
    slide(/^rectangles =/, 16);
    click("Squeeze it");
    slide(/^rectangles =/, 16);
    click("Final check");
    answer("closer to the true area", "6");
    finished();
  });
});
