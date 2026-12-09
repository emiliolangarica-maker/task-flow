import { formatTime } from "./utils.js";
import { it, expect } from "vitest";

it("formatTime convierte 0 segundos en 0:00", () => {
  expect(formatTime(0)).toBe("0:00");
});

it("formatTime convierte 59 segundos en 0:59", () => {
  expect(formatTime(59)).toBe("0:59");
});

it("formatTime convierte 60 segundos en 1:00", () => {
  expect(formatTime(60)).toBe("1:00");
});

it("formatTime convierte 61 segundos en 1:01", () => {
  expect(formatTime(61)).toBe("1:01");
});

it("formatTime convierte 125 segundos en 2:05", () => {
  expect(formatTime(125)).toBe("2:05");
});

it("formatTime convierte 3600 segundos en 60:00", () => {
  expect(formatTime(3600)).toBe("60:00");
});
