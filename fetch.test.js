const { fetchData, delayedSum, fetchUserData ,fetchUserAndFriends} = require("./fetchdata");

test('fetchData resolves with "data received" for valid URL', async () => {
  await expect(fetchData("https://api.example.com")).resolves.toBe(
    "data received"
  );
});

test('fetchData throws "Invalid URL" for empty URL', async () => {
  await expect(fetchData("")).rejects.toThrow("Invalid URL");
});

test("delayedSum resolves 2 + 3 = 5", async () => {
  await expect(delayedSum(2, 3, 50)).resolves.toBe(5);
});

test("delayedSum rejects when input is invalid", async () => {
  await expect(delayedSum(2, "3", 50)).rejects.toThrow("Invalid numbers");
});

test("fetchUserData resolves with valid user", async () => {
  await expect(fetchUserData(1)).resolves.toEqual({ id: 1, name: "User1" });
});

test("fetchUserData rejects for invalid user", async () => {
  await expect(fetchUserData(0)).rejects.toThrow("User not found");
});

test('fetchUserAndFriends resolves for valid user', async () => {
  await expect(fetchUserAndFriends(1)).resolves.toEqual({
    user: { id:1, name:"User1" },
    friends: [
      { id:2, name:"User2" },
      { id:3, name:"User3" }
    ]
  });
});