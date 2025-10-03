const { notifyUser, delayedNotify } = require("./mockfns");

test("notifyUser calls sendFn with correct message", () => {
  const sendFn = jest.fn(); // mock function
  notifyUser("Hello", sendFn);
  expect(sendFn).toHaveBeenCalledWith("Hello"); // check it was called with 'Hello'
});

//jest.fn() → creates a mock function that records calls and arguments.

//notifyUser('Hello', sendFn) → calls your mock function.

//expect(sendFn).toHaveBeenCalledWith('Hello') → checks exactly what was passed.

//No real email/message is sent.

jest.useFakeTimers(); // enable fake timers

test("delayedNotify calls sendFn after delay", () => {
  const sendFn = jest.fn(); // mock function
  delayedNotify("Hello", 500, sendFn); // call function

  // before timers run, sendFn should not be called
  expect(sendFn).not.toHaveBeenCalled();

  // fast-forward time
  jest.runAllTimers();

  // now sendFn should have been called with 'Hello'
  expect(sendFn).toHaveBeenCalledWith("Hello");
});
