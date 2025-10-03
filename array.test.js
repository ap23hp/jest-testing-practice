const { largestnum, sumArray, filterEvenNumbers } = require("./array");

test("largest number in [1,2,3,4,5] is 5", () => {
  expect(largestnum([1, 2, 3, 4, 5])).toBe(5);
});

test("largest number in [10, -5, 0, 20] is 20", () => {
  expect(largestnum([10, -5, 0, 20])).toBe(20);
});

test("largest number in [-10, -20, -5] is -5", () => {
  expect(largestnum([-10, -20, -5])).toBe(-5);
});

test("empty array throws error", () => {
  expect(() => largestnum([])).toThrow("Array is empty");
});

test("sum in [1,2,3] is 6", () => {
  expect(sumArray([1, 2, 3])).toBe(6);
});
test("even numbers in [1,2,3,4,5] are [2,4]", () => {
  expect(filterEvenNumbers([1, 2, 3, 4, 5])).toEqual([2, 4]);
});
