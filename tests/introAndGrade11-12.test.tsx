import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { LogLesson } from "@/app/lessons/logarithms/LogLesson";
import { TransformLesson } from "@/app/lessons/transformations/TransformLesson";
import { LessonIntro } from "@/components/LessonIntro";
import { INTROS } from "@/components/intros";
import { LESSONS, levelInfo } from "@/lib/lessons";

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
const slide = (label: RegExp, value: number) =>
  fireEvent.change(screen.getByRole("slider", { name: label }), { target: { value: String(value) } });

describe("LessonIntro", () => {
  it("shows the picture and three lines first, then the lesson", () => {
    render(
      <LessonIntro id="logarithms">
        <p>the lesson</p>
      </LessonIntro>,
    );
    expect(screen.getByRole("heading", { name: "Logarithms count the steps" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /bars growing 1, 2, 4, 8/ })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.queryByText("the lesson")).toBeNull();
    click("Watch it again");
    click("Start the warm-up");
    expect(screen.getByText("the lesson")).toBeInTheDocument();
  });

  it("has an intro, a hook and a textbook for every ready lesson", () => {
    for (const lesson of LESSONS.filter((l) => l.ready)) {
      const intro = INTROS[lesson.id as keyof typeof INTROS];
      expect(intro, lesson.id).toBeDefined();
      expect(intro.beats).toHaveLength(3);
      expect(intro.hook.length).toBeGreaterThan(10);
      // OpenStax has no books below Grade 6, so K–5 levels have none; every other level must link one.
      const book = levelInfo(lesson.level).textbook;
      if (["k", "grade1", "grade2", "grade3", "grade4", "grade5"].includes(lesson.level)) expect(book).toBeUndefined();
      else expect(book?.url).toMatch(/^https:\/\/openstax\.org\/details\/books\//);
    }
  });

  it("lets you tap a beat to see that part again", () => {
    render(
      <LessonIntro id="balance">
        <p>the lesson</p>
      </LessonIntro>,
    );
    const first = screen.getByRole("button", { name: /weigh the same/ });
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("link", { name: /Elementary Algebra 2e/ })).toHaveAttribute("href", "https://openstax.org/details/books/elementary-algebra-2e");
  });
});

describe("TransformLesson", () => {
  it("can be finished with sliders only", () => {
    render(<TransformLesson />);
    quiz("3 units higher", "at x = 2");
    slide(/^k =/, 2);
    expect(screen.getByText(/turning point is at \(0, 2\)/)).toBeInTheDocument();
    click("Now slide sideways");
    slide(/^h =/, 3);
    click("Now stretch it");
    slide(/^a =/, 2);
    click("Match a graph");
    slide(/^a =/, 2);
    slide(/^h =/, -1);
    expect(screen.getByText("k is too big: slide it left.")).toBeInTheDocument();
    slide(/^k =/, -3);
    click("Final check");
    quiz("3 units higher", "at x = 2");
    expect(screen.getByLabelText("Warm-up 2/2 → Final 2/2")).toBeInTheDocument();
  });
});

describe("LogLesson", () => {
  it("can be finished with buttons only", () => {
    render(<LogLesson />);
    quiz("8", "3² = 9");
    for (let i = 0; i < 5; i++) click("Double it (× 2)");
    expect(screen.getAllByText("2⁵ = 32", { selector: "strong" }).length).toBeGreaterThan(0);
    click("Now undo it");
    for (let i = 0; i < 6; i++) click("Halve it (÷ 2)");
    click("Try base 3");
    for (let i = 0; i < 4; i++) click("Triple it (× 3)");
    click("3");
    expect(screen.getByText(/Count the presses, not the bars/)).toBeInTheDocument();
    click("4");
    click("Final check");
    quiz("4", "3² = 9");
    expect(screen.getByLabelText("Warm-up 1/2 → Final 2/2")).toBeInTheDocument();
  });
});
