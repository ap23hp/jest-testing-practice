const add = require("./add");
test("add 2 plus 3 equals 5", () => {
  expect(add(2, 3)).toBe(5);
});
