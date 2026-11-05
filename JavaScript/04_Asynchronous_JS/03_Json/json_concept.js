

// =============================================
//           JSON 
// =============================================

// JSON stands for JavaScript Object Notation. It's just a way to store and send data as text.
// every language can read it — not just JS.


// This is a normal JS object:
const person = {
  name: "Ehsan",
  age: 22,
  isStudent: true,
};
// This is the same thing but in JSON format (it's just a string):
const personJSON = '{"name":"Ehsan","age":22,"isStudent":true}';

// See the difference?
// - JSON uses double quotes for keys (JS object doesn't need quotes on keys)
// - JSON is wrapped in a string (single quotes on the outside)



// ────────────────────────
// 2. JSON.stringify() —
// ────────────────────────
//  Object → JSON string  :  Use this when you want to SEND data somewhere (like an API or localStorage)

const user = {
  name: "Ehsan",
  age: 22,
  skills: ["Python", "JavaScript"],
};
const json = JSON.stringify(user); //'{"name":"Ehsan","age":22,"skills":["Python","JavaScript"]}' ← JSON string




// ────────────────────────
// 3. JSON.parse() — 
// ────────────────────────

// JSON string → Object  :  Use this when you RECEIVE data (like from an API)

const receivedData = '{"name":"Ehsan","age":22,"skills":["Python","JavaScript"]}';

const parsedObject = JSON.parse(receivedData);

console.log(parsedObject);       // Output: { name: 'Ehsan', age: 22, skills: [ 'Python', 'JavaScript' ] }
console.log(parsedObject.age); // 22  ← now we can use dot notation!
console.log(typeof parsedObject);   // object  





// ─────────────────────────────────────────────
// 4. Fetch() — Fetching data from an API
// ─────────────────────────────────────────────

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(function (response) {
    return response.json();  // this converts the response into a JS object
  })
  .then(function (data) {
    console.log(data); // now you can use the data normally
    console.log(data.name); // "Leanne Graham"
  });

// response.json() is basically doing JSON.parse() for you behind the scenes
 