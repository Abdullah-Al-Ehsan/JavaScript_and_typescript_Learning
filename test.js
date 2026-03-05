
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
