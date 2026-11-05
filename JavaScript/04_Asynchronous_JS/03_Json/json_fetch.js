
const loadData =  () => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then( (res) => res.json() )   // res.json() returns a promise of parsed JSON data
    .then( (data) => {
        console.log("Data loaded:", data);
    })
}





/**
 * loadData() EXECUTION FLOW
 * 
 * 1. loadData() called → enters call stack
 * 2. fetch("URL") → Browser Web API sends HTTP request - Returns Promise (P1) with state: pending
 * 3. .then(res => res.json()) → Registers callback on P1
 *    - Returns new Promise (P2) with state: pending
 *    - Callback will execute when P1 resolves
 * 
 * 4. .then(data => console.log()) → Registers callback on P2
 *    - Returns new Promise (P3) with state: pending
 *    - Callback will execute when P2 resolves
 * 
 * 5. loadData() returns undefined → Popped off call stack
 * 
 * ========== WAITING: Network request in progress ==========
 * 
 * 6. HTTP Response received → Browser gets headers + body stream
 *    - P1 resolves with Response object
 *    - First callback moves to Microtask Queue
 * 
 * 7. Event Loop checks: Call stack empty? → Push callback to stack
 *    - res => res.json() executes
 *    - res.json() reads body stream + parses JSON (async)
 * 
 * 8. P2 resolves → Second callback moves to Microtask Queue
 *    - Event Loop pushes it to call stack
 *    - data => console.log(data) executes
 *    - Prints: "Data loaded:" + { userId:1, id:1, ... }
 * 
 * 9. All Promises settled → Call stack empty → Program continues
 * 
 
 */