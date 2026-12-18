import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Temperature Control (<App />)", () => {
  test("renders initial 10°C Cold state and secondary 50°F readout", () => {
    render(<App />);
    const dial = screen.getByRole("status");

    expect(dial).toHaveClass("temperature-display", "cold");
    expect(dial).toHaveTextContent("Cold");
    expect(dial).toHaveTextContent("10°C");
    expect(dial).toHaveTextContent("50°F");
    expect(screen.getByRole("button", { name: /reset/i })).toBeDisabled();
  });

  test("transitions 10°C -> 11°C (Moderate) -> 10°C (Cold) and 20°C (Hot)", () => {
    render(<App />);
    const dial = screen.getByRole("status");
    const incBtn = screen.getByRole("button", {
      name: /increase temperature/i,
    });
    const decBtn = screen.getByRole("button", {
      name: /decrease temperature/i,
    });

    userEvent.click(incBtn);
    expect(dial).toHaveClass("neutral");
    expect(dial).toHaveTextContent("11°C");
    expect(dial).toHaveTextContent("Moderate");

    // Regression check: returning to 10°C restores Cold zone.
    userEvent.click(decBtn);
    expect(dial).toHaveClass("cold");
    expect(dial).toHaveTextContent("10°C");

    // Step up to 20°C -> Hot.
    for (let i = 0; i < 10; i += 1) {
      userEvent.click(incBtn);
    }
    expect(dial).toHaveClass("hot");
    expect(dial).toHaveTextContent("20°C");
    expect(dial).toHaveTextContent("Hot");
  });

  test("toggles °C/°F unit, uses slider & presets, clamps bounds, and resets", () => {
    render(<App />);
    const dial = screen.getByRole("status");
    const slider = screen.getByRole("slider", { name: /temperature slider/i });

    userEvent.click(screen.getByRole("button", { name: "°F" }));
    expect(dial).toHaveTextContent("50°F");
    expect(dial).toHaveTextContent("10°C");

    userEvent.click(screen.getByRole("button", { name: "°C" }));
    userEvent.click(screen.getByRole("button", { name: /warm/i }));
    expect(dial).toHaveTextContent("28°C");
    expect(dial).toHaveClass("hot");

    fireEvent.change(slider, { target: { value: "50" } });
    expect(
      screen.getByRole("button", { name: /increase temperature/i })
    ).toBeDisabled();

    fireEvent.change(slider, { target: { value: "-20" } });
    expect(
      screen.getByRole("button", { name: /decrease temperature/i })
    ).toBeDisabled();

    userEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect(dial).toHaveTextContent("10°C");
    expect(dial).toHaveClass("cold");
  });
});
