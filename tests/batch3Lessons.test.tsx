import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FactoringLesson } from "@/app/lessons/factoring/FactoringLesson";
import { OptimisationLesson } from "@/app/lessons/optimisation/OptimisationLesson";
import { PythagorasLesson } from "@/app/lessons/pythagoras/PythagorasLesson";
import { RationalLesson } from "@/app/lessons/rational/RationalLesson";
import { RelatedRatesLesson } from "@/app/lessons/related-rates/RelatedRatesLesson";
import { SequencesLesson } from "@/app/lessons/sequences/SequencesLesson";
import { SineWavesLesson } from "@/app/lessons/sine-waves/SineWavesLesson";
import { TrigRatiosLesson } from "@/app/lessons/trig-ratios/TrigRatiosLesson";
import { VectorsLesson } from "@/app/lessons/vectors/VectorsLesson";
import { ReadAloud } from "@/components/ReadAloud";
import { toSpeech } from "@/lib/speech";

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

describe("the extension lessons can be finished without dragging", () => {
  it("Pythagoras", () => {
    render(<PythagorasLesson />);
    answer("10", "the longest side, across from the right angle");
    slide(/^a =/, 4);
    slide(/^b =/, 3);
    expect(screen.getByText(/c = 5 exactly/)).toBeInTheDocument();
    click("Try a ladder");
    click("4 m");
    expect(screen.getByText(/Work it out/)).toBeInTheDocument();
    click("8 m");
    click("Final check");
    answer("10", "the longest side, across from the right angle");
    finished();
  });

  it("SOH CAH TOA", () => {
    render(<TrigRatiosLesson />);
    answer("opposite ÷ hypotenuse", "1");
    slide(/^angle =/, 45);
    click("Use it on a ramp");
    click("5 m");
    click("Final check");
    answer("opposite ÷ hypotenuse", "1");
    finished();
  });

  it("Factoring", () => {
    render(<FactoringLesson />);
    answer("add to 5 and multiply to 6", "(x + 2)(x + 4)");
    slide(/^p =/, 3);
    slide(/^q =/, 2);
    expect(screen.getByText("(x + 2)(x + 3)")).toBeInTheDocument();
    click("Your turn");
    click("(x + 3)(x + 4)");
    click("Final check");
    answer("add to 5 and multiply to 6", "(x + 2)(x + 4)");
    finished();
  });

  it("Sequences and series", () => {
    render(<SequencesLesson />);
    answer("17", "55");
    slide(/^start =/, 3);
    slide(/^add each time =/, 4);
    click("Add them up");
    click("55");
    click("Final check");
    answer("17", "55");
    finished();
  });

  it("Sine waves", () => {
    render(<SineWavesLesson />);
    answer("3", "180°");
    slide(/^a =/, 3);
    click("Squeeze it");
    slide(/^k =/, 3);
    expect(screen.getByText(/Too squeezed/)).toBeInTheDocument();
    slide(/^k =/, 2);
    click("Final check");
    answer("3", "180°");
    finished();
  });

  it("Rational functions", () => {
    render(<RationalLesson />);
    answer("gets huge", "x = 3");
    slide(/^step =/, 4);
    click("Move the wall");
    slide(/^h =/, 2);
    click("Final check");
    answer("gets huge", "x = 3");
    finished();
  });

  it("Vectors", () => {
    render(<VectorsLesson />);
    answer("(3, 4)", "5");
    slide(/^green across =/, -2);
    slide(/^green up =/, 3);
    click("How long is it?");
    click("5");
    click("Final check");
    answer("(3, 4)", "5");
    finished();
  });

  it("Optimisation", () => {
    render(<OptimisationLesson />);
    answer("5 m by 5 m", "0");
    slide(/^width =/, 3);
    expect(screen.getAllByText(/21 m²/).length).toBeGreaterThan(0);
    slide(/^width =/, 5);
    click("Why the top?");
    click("0");
    click("Final check");
    answer("5 m by 5 m", "0");
    finished();
  });

  it("Related rates", () => {
    render(<RelatedRatesLesson />);
    answer("20 cm² per second", "faster and faster");
    for (let i = 0; i < 5; i++) click("Wait 1 second");
    click("Try a square");
    click("20 cm² per second");
    click("Final check");
    answer("20 cm² per second", "faster and faster");
    finished();
  });
});

describe("read aloud", () => {
  afterEach(() => {
    // @ts-expect-error test cleanup of a browser API
    delete window.speechSynthesis;
    // @ts-expect-error test cleanup of a browser API
    delete window.SpeechSynthesisUtterance;
  });

  it("turns maths into words", () => {
    expect(toSpeech("x² − 4 = 0")).toBe("x squared minus 4 equals 0");
    expect(toSpeech("√25 ÷ 5 × 2")).toBe("square root of 25 divided by 5 times 2");
    expect(toSpeech("sin 30° = 0.5")).toBe("sin 30 degrees equals 0.5");
  });

  it("is hidden when the browser cannot speak", () => {
    render(<ReadAloud getText={() => "hi"} />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("speaks the text as words and can be stopped", () => {
    const speak = vi.fn();
    const cancel = vi.fn();
    Object.assign(window, {
      speechSynthesis: { speak, cancel },
      SpeechSynthesisUtterance: class {
        text: string;
        lang = "";
        rate = 1;
        onend: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(t: string) {
          this.text = t;
        }
      },
    });
    render(<ReadAloud getText={() => "x² = 9"} />);
    act(() => click("Read it to me"));
    expect(speak).toHaveBeenCalledOnce();
    expect(speak.mock.calls[0][0].text).toBe("x squared equals 9");
    expect(screen.getByRole("button", { name: "Stop reading" })).toHaveAttribute("aria-pressed", "true");
    act(() => click("Stop reading"));
    expect(cancel).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Read it to me" })).toBeInTheDocument();
  });
});
