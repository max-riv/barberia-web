import { describe, expect, it } from "vitest";

import { HALF_HOUR_OPTIONS } from "@/components/admin/time-options";
import { formatSlotTimeAmPm, formatWorkingHourTime } from "@/lib/booking";

describe("formatWorkingHourTime", () => {
  it("convierte horas de la base de datos a 12 horas", () => {
    expect(formatWorkingHourTime("08:00")).toBe("8:00 a.m.");
    expect(formatWorkingHourTime("08:00:00")).toBe("8:00 a.m.");
    expect(formatWorkingHourTime("12:00")).toBe("12:00 p.m.");
    expect(formatWorkingHourTime("18:00")).toBe("6:00 p.m.");
    expect(formatWorkingHourTime("00:00")).toBe("12:00 a.m.");
    expect(formatWorkingHourTime("23:30")).toBe("11:30 p.m.");
  });
});

describe("formatSlotTimeAmPm", () => {
  it("convierte UTC a 12 horas de Costa Rica", () => {
    expect(formatSlotTimeAmPm("2026-11-19T14:30:00+00:00")).toBe("8:30 a.m.");
    expect(formatSlotTimeAmPm("2026-11-20T00:00:00+00:00")).toBe("6:00 p.m.");
    expect(formatSlotTimeAmPm("2026-11-19T18:00:00+00:00")).toBe("12:00 p.m.");
    expect(formatSlotTimeAmPm("2026-11-19T06:00:00+00:00")).toBe("12:00 a.m.");
    expect(formatSlotTimeAmPm("2026-11-20T05:30:00+00:00")).toBe("11:30 p.m.");
  });
});

describe("HALF_HOUR_OPTIONS", () => {
  it("conserva el valor en 24 h y la etiqueta en 12 h", () => {
    expect(HALF_HOUR_OPTIONS).toHaveLength(48);

    expect(HALF_HOUR_OPTIONS[0]).toEqual({
      value: "00:00",
      label: "12:00 a.m.",
    });

    expect(
      HALF_HOUR_OPTIONS.find((option) => option.value === "08:00")?.label,
    ).toBe("8:00 a.m.");

    expect(
      HALF_HOUR_OPTIONS.find((option) => option.value === "12:00")?.label,
    ).toBe("12:00 p.m.");

    expect(HALF_HOUR_OPTIONS[HALF_HOUR_OPTIONS.length - 1]).toEqual({
      value: "23:30",
      label: "11:30 p.m.",
    });
  });
});
