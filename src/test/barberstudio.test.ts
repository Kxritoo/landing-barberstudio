import { describe, expect, it } from "vitest";
import { plans, trialDays, whatsappUrl } from "@/lib/barberstudio";

describe("BarberStudio commercial rules", () => {
  it("sets Basic at 59,900 COP monthly", () => { expect(plans[0].monthly).toBe(59900); });
  it("sets Basic at 599,000 COP annually", () => { expect(plans[0].annual).toBe(599000); });
  it("allows 2 active barbers on Basic", () => { expect(plans[0].barberLimit).toBe(2); });
  it("sets Pro at 89,900 COP monthly", () => { expect(plans[1].monthly).toBe(89900); });
  it("sets Pro at 899,000 COP annually", () => { expect(plans[1].annual).toBe(899000); });
  it("allows unlimited barbers on Pro", () => { expect(plans[1].barberLimit).toBe(Infinity); });
  it("includes 300 monthly assistant queries on Pro", () => { expect(plans[1].assistantQueries).toBe(300); });
  it("includes 14 trial days", () => { expect(trialDays).toBe(14); });
  it("gives two free months on annual plans", () => {
    for (const plan of plans) expect(plan.annual).toBe(Math.round(plan.monthly * 10 / 1000) * 1000);
  });
  it("sends inquiries to the approved WhatsApp recipient", () => {
    const url = new URL(whatsappUrl);
    expect(url.origin + url.pathname).toBe("https://wa.me/573023683672");
    expect(url.searchParams.get("text")).toBe("Hola, quiero probar BarberStudio");
  });
});