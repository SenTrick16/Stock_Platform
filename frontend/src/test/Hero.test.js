import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

const mockNavigate = jest.fn();

jest.mock(
  "react-router-dom",
  () => ({
    useNavigate: () => mockNavigate,
  }),
  { virtual: true }
);

describe("Hero Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test("renders Hero heading", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/invest/i);
  });

  test("renders the hero image", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "images/homeHero.png");
  });

  test("renders signup button and navigates to /signup on click", () => {
    render(<Hero />);
    const signupButton = screen.getByRole("button", {
      name: /Sign up for free/i,
    });
    expect(signupButton).toBeInTheDocument();

    fireEvent.click(signupButton);
    expect(mockNavigate).toHaveBeenCalledWith("/signup");
  });
});
