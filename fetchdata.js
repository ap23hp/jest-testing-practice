function fetchData(url) {
  return new Promise((resolve, reject) => {
    if (!url) {
      reject(new Error("Invalid URL"));
    } else {
      setTimeout(() => {
        resolve("data received");
      }, 100); // simulate async delay
    }
  });
}
function delayedSum(a, b, delay) {
  return new Promise((resolve, reject) => {
    if (typeof a !== "number" || typeof b !== "number") {
      reject(new Error("Invalid numbers"));
    } else {
      setTimeout(() => {
        resolve(a + b);
      }, delay); // use the delay parameter
    }
  });
}

function fetchUserData(id) {
  return new Promise((resolve, reject) => {
    if (id <= 0) {
      reject(new Error("User not found"));
    } else {
      resolve({ id, name: "User" + id });
    }
  });
}

async function fetchUserAndFriends(userId) {
  try {
    //get the main user
    const user = await fetchUserData(userId);
    //create friends ids
    const friendIds = [userId + 1, userId + 2];
    //fetch friends using promise.all,Promise.all lets you fetch multiple users at the same time, not one by one.
    const friends = await Promise.all(friendIds.map(id => fetchUserData(id)));
    return { user, friends };
  } catch (error) {
    throw error;
  }
}

module.exports = { fetchData, delayedSum, fetchUserData ,fetchUserAndFriends};
