import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Partners from "./Partners";

describe("Partners", () => {
  it("renders the heading and all five partner rows", () => {
    render(<Partners />);
    expect(
      screen.getByRole("heading", { name: /we never treat.*your family alone/i }),
    ).toBeInTheDocument();
    [
      "KT Doctor",
      "Serendib Healthways",
      "Pediatric After Hours",
      "LAIPT",
      "HMO & IPA plans",
    ].forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });

  it("describes Serendib Healthways as the pediatric IPA and links to its site in a new tab", () => {
    render(<Partners />);
    expect(screen.getByText("Pediatric IPA")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Our pediatric HMO/IPA partner, giving HMO families access to the whole Kids & Teens network.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/diagnostics|radiologists/i)).not.toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Serendib Healthways/i });
    expect(link).toHaveAttribute("href", "https://www.serendibhealthways.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("points the other partner rows at the partners page", () => {
    const { container } = render(<Partners />);
    expect(screen.getByRole("link", { name: /KT Doctor/i })).toHaveAttribute(
      "href",
      "/partners#network",
    );
    expect(container.querySelectorAll('a[href="#book"]')).toHaveLength(0);
  });
});
