import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { HowToUse } from "@/components/HowToUse";
import { LEVEL_KEY, LessonList } from "@/components/LessonList";

beforeEach(() => window.localStorage.clear());

describe("home page", () => {
  it("explains how to use the app in numbered steps", () => {
    render(<HowToUse />);
    expect(screen.getByRole("heading", { name: "How to use See the Math" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(5);
    expect(screen.getByText("Pick your level.")).toBeInTheDocument();
  });

  it("starts on Basic algebra and switches level, remembering the choice", () => {
    render(<LessonList />);
    expect(screen.getByRole("button", { name: "Basic algebra (Grade 9)" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Start: Solve for x: keep it balanced" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Grade 10" }));
    expect(screen.getByRole("button", { name: "Grade 10" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Start: Lines: y = mx + b" })).toBeInTheDocument();
    expect(window.localStorage.getItem(LEVEL_KEY)).toBe("grade10");
  });

  it("gives every level a lesson to start", () => {
    render(<LessonList />);
    fireEvent.click(screen.getByRole("button", { name: "Grade 11" }));
    expect(screen.getByRole("link", { name: "Start: Shift and stretch a graph" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Grade 12 / Pre-calculus" }));
    expect(screen.getByRole("link", { name: "Start: Logarithms undo exponents" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Kindergarten" }));
    expect(screen.getByRole("link", { name: "Start: Count to 10" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Grade 7" }));
    expect(screen.getByRole("link", { name: "Start: Percent" })).toBeInTheDocument();
  });
});
