/* ==============================
        JAVASCRIPT PROMISES
=================================

 A Promise is an object that represents a result that will come in the future.
— 

Why we use Promises:

JavaScript runs one line at a time (single-threaded).
But some tasks take time:
-Fetching data from server, Reading a file , Database query, setTimeout()
Promises are used to manage asynchronous operations in a clean and structured way.


PROMISE STATES:
  pending   → initial state, neither fulfilled nor rejected
  fulfilled → operation completed successfully
  rejected  → operation failed

 Once a promise is fulfilled or rejected, it is "settled" and its state can NEVER change again.
*/


/*
 ─────────────────────────────────────────────
 1. CREATING A PROMISE
 ─────────────────────────────────────────────
 */

const myPromise = new Promise( (resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Operation succeeded!");   
  } 
  else {
    reject("Something went wrong.");  
  }
} );

myPromise.then( (value) => {
    console.log("Resolved with:", value);
  })
  .catch( (error) => {
    console.error("Rejected with:", error);
  });

/*  
  1: new Promise() object is created.
  2: The function inside new Promise() runs immediately.
  3: success = true
  4: resolve() function called. [resolve() is a callback function here]
  5: myPromise hold promise obj now. promise object = { State: fulfilled; Result: "Operation succeeded!" }
  6: the value we give to resolve, becomes an argument recieved by .then((value) => {})
 */






/* ───────────────────────────────────────────
 3. REAL-WORLD EXAMPLE — In Depth
 ─────────────────────────────────────────────
*/

function Fetch(userId) {

  return new Promise( (resolve, reject) => {
    setTimeout( () => {                        
      const users = { 1: "Alice", 2: "Bob" };
      const user = users[userId];

      if (user) {
        resolve({ id: userId, name: user });    
      } 
      else {
        reject(`User ${userId} not found`); 
      }
    }, 2000);
  });

}

  let sol = Fetch(3)
  sol.then( (user) => { console.log("User found:", user) }) 
  .catch( (err) => { console.log(err) });

/*
1. Fetch(3) Function called
2. Promise created   -> promise{ State: pending; Result: undefined }
3. setTimeout scheduled  -> 2s
4. .then & .catch attached -> storing the func in internal lists
5. 2 seconds pass
6. user = undefined
7. reject("user 3 not found") called   [callback func]
8. Promise becomes Rejected, so .catch() runs instead of .then()
9. Error printed
*/





  

/* ──────────────────────────────────────────
 4. PROMISE CHAINING
 ────────────────────────────────────────────
  .then() always returns a NEW promise → enables chaining.
  Each .then() receives the return value of the previous one.
*/

Fetch(1).then( (res) => {
    console.log(" User:", res.name);      //res = { id: userId, name: user } [object type]
    return user.id * 10;          
  })
  .then((NewID) => {
    console.log(" New ID:", NewID);  //10  [receives the return value from prev .then()]
    return "Done!";
  })
  .then((msg) => {
    console.log(" Message : ", msg);  //Done!
  })
  .catch((err) => {
    console.error("Chain failed:", err.message);    //ONE catch handles errors from ANY step above   
  });   







/* 
 5. PROMISE STATIC METHODS
    Creates a promise that is immediately fulfilled/rejected with the given value.
    Uses : When you already have a value or error, but you need it as a promise.
*/
Promise.resolve(42).then((v) => console.log("Resolved:", v));    // 42
Promise.reject("oops").catch((e) => console.error("Rejected:", e));  // oops



/*
 6.Promise.all():
 Wait for all promises to succeed
 If one fails → reject immediately
 */
const p1 = Promise.resolve("Apple");
const p2 = Promise.resolve("Banana");
const p3 = Promise.resolve("Grape");

Promise.all([p1, p2, p3]).then( (fruits) =>{ console.log("All fruits:", fruits) }) 
  .catch((err) => console.error("One failed:", err));
//fruits = [Apple, Banana, Grape]




