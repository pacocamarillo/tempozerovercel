import { describe, expect, it } from "vitest";
import {
  filterPublishedEvents,
  formatEventDateParts,
  splitPublishedEvents,
} from "@/modules/events/public-list";

const sample = [
  {
    id: "past",
    name: "Trail Otoño",
    venue: "Atlixco",
    eventDate: new Date("2026-10-12T13:00:00.000Z"),
  },
  {
    id: "next",
    name: "10K Puebla",
    venue: "Centro",
    eventDate: new Date("2026-12-30T13:00:00.000Z"),
  },
  {
    id: "later",
    name: "MTB Volcán",
    venue: "Paso de Cortés",
    eventDate: new Date("2027-02-14T13:00:00.000Z"),
  },
];

describe("listado público de eventos", () => {
  it("separa próximos y pasados y ordena el próximo primero", () => {
    const { upcoming, past } = splitPublishedEvents(sample, new Date("2026-12-28T12:00:00.000Z"));
    expect(upcoming.map((event) => event.id)).toEqual(["next", "later"]);
    expect(past.map((event) => event.id)).toEqual(["past"]);
  });

  it("filtra por nombre o lugar sin distinguir mayúsculas", () => {
    expect(filterPublishedEvents(sample, "puebla").map((event) => event.id)).toEqual(["next"]);
    expect(filterPublishedEvents(sample, "VOLCÁN").map((event) => event.id)).toEqual(["later"]);
    expect(filterPublishedEvents(sample, "  ").map((event) => event.id)).toEqual(["past", "next", "later"]);
  });

  it("formatea la fecha editorial en zona de México", () => {
    const parts = formatEventDateParts(new Date("2026-12-30T13:00:00.000Z"));
    expect(parts.day).toBe("30");
    expect(parts.month).toMatch(/dic/i);
    expect(parts.year).toBe("2026");
    expect(parts.time).toMatch(/07:00|7:00/);
  });
});
