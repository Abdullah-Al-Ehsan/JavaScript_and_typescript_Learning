
// Simulating a database/API request

function fetchUser(userId) {
  return new Promise( (resolve, reject) => {
    setTimeout(() => {
      const users = { 1: "Alice",  2: "Bob" };    //object
      const user = users[userId];
      if (user) {
        resolve({ id: userId, name: user });    //resolve() called, return promise after 3s
      }                                         //from the fetchUser function to where it was called
      else {
        reject(new Error("User not found")); 
      }
    }, 3000);
  });
}

// Async function that uses await
async function loadUser(id) {
  try {
    console.log("Loading user...");
    const user = await fetchUser(id);   // wait for promise
    console.log("User loaded:", user.name);
  } 
  catch (err) {
    console.log("Error:", err.message);
  }
}

loadUser(1);


/*
How the Code Works :

Step 1 — loadUser(1) is called, execution begins.
Step 2 — "Loading user..." prints immediately (synchronous).
Step 3 — fetchUser(1) is called, a Promise is created, 3s timer starts. Promise is now pending.
Step 4 — await pauses loadUser and waits for the Promise.
Step 5 — After 3s, promise returned. userId=1 found → resolve({ id:1, name:"Alice" }) is called.
Step 6 — await receives the resolved value → user = { id:1, name:"Alice" } → loadUser resumes.
Step 7 — "User loaded: Alice" prints. catch is skipped since no error occurred.

If loadUser(9) was called, Step 5 would call reject() → catch prints "Error: User not found".

*/