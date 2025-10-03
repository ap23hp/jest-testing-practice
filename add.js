function add(a, b) {
  return a + b;
}
module.exports = add;

//Use for primitive values: numbers, strings, booleans, null, undefined.
// expect(2 + 3).toBe(5);           //  number
// expect("hello").toBe("hello");   // string
// expect(true).toBe(true);         // boolean
// expect(null).toBe(null);         // null

//toEqual() : Use for non-primitive values: arrays, objects.