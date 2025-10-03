const divide = require("./divide");

test("divide two positive numbers 6 / 2 = 3", () => {
  expect(divide(6, 2)).toBe(3);
});

test("divide positive by negative 6 / -2 = -3", () => {
  expect(divide(6, -2)).toBe(-3);
});

test("divide two negatives -6 / -2 = 3", () => {
  expect(divide(-6, -2)).toBe(3);
});

test("divide by zero throws error", () => {
  expect(() => divide(6, 0)).toThrow("Cannot divide by zero");
});
