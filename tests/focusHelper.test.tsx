import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FocusHelper } from "@/components/FocusHelper";

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

afterEach(() => {
  window.sessionStorage.clear();
  // @ts-expect-error test cleanup of a browser API
  delete navigator.mediaDevices;
});

describe("Focus helper", () => {
  it("explains privacy and asks before using the camera", () => {
    const getUserMedia = vi.fn();
    Object.defineProperty(navigator, "mediaDevices", { value: { getUserMedia }, configurable: true });
    render(<FocusHelper />);
    click("Focus helper");
    expect(screen.getByRole("dialog", { name: "Focus helper" })).toBeInTheDocument();
    expect(screen.getByText(/Nothing is recorded or sent anywhere/)).toBeInTheDocument();
    expect(screen.getByText(/phone check you can switch on\. It is an early test/)).toBeInTheDocument();
    expect(window.sessionStorage.getItem("see-the-math:focus-phone")).toBeNull();
    expect(getUserMedia).not.toHaveBeenCalled();
    click("Not now");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(getUserMedia).not.toHaveBeenCalled();
  });

  it("says so kindly when the camera is blocked, and does not remember it as on", async () => {
    const blocked = Object.assign(new Error("denied"), { name: "NotAllowedError" });
    Object.defineProperty(navigator, "mediaDevices", { value: { getUserMedia: vi.fn().mockRejectedValue(blocked) }, configurable: true });
    render(<FocusHelper />);
    click("Focus helper");
    await act(async () => click("Turn on the camera"));
    expect(screen.getByRole("status")).toHaveTextContent(/camera was blocked/);
    expect(window.sessionStorage.getItem("see-the-math:focus-on")).toBeNull();
    expect(screen.getByRole("button", { name: "Focus helper" })).toBeInTheDocument();
  });

  it("works without a camera at all", async () => {
    render(<FocusHelper />);
    click("Focus helper");
    await act(async () => click("Turn on the camera"));
    expect(screen.getByRole("status")).toHaveTextContent(/No camera was found/);
  });
});
