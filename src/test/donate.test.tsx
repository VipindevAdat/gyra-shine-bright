import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Donate from "@/pages/Donate";
import Navbar from "@/components/Navbar";

const PAYPAL_URL = "https://www.paypal.com/ncp/payment/DE2MCD4T3P2D8";

describe("Donate page", () => {
  it("sends donations to the GYRA PayPal button", () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );
    const button = screen.getByRole("button", { name: "Donate Now" });
    const form = button.closest("form");
    expect(form?.getAttribute("action")).toBe(PAYPAL_URL);
    expect(form?.getAttribute("method")).toBe("post");
  });

  it("shows a QR code pointing at the same PayPal page", () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );
    const qr = screen.getByRole("img", { name: /QR code/i });
    expect(qr.getAttribute("src")).toContain("donate-qr.png");
  });

  it("states the correct charity ID", () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );
    expect(screen.getByText(/Charity ID 201561396/)).toBeInTheDocument();
  });
});

describe("site navigation", () => {
  it("places Events between About and Donate, and Donate before Contact", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    const labels = screen.getAllByRole("link").map((l) => l.textContent?.trim());
    const about = labels.indexOf("About");
    const events = labels.indexOf("Events");
    const donate = labels.indexOf("Donate");
    const contact = labels.indexOf("Contact");
    expect(about).toBeGreaterThan(-1);
    expect(events).toBe(about + 1);
    expect(donate).toBe(events + 1);
    expect(contact).toBe(donate + 1);
  });
});
