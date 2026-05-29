import { add, divide } from "../src/math";

describe("math utilities", () => {
  test("add should return correct sum", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("divide should work", () => {
    expect(divide(10, 2)).toBe(5);
  });
});