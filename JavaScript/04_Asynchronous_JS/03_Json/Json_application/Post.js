

const loadPost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then( (res) => {
           console.log("Response received:", res);
            console.log("Status:", res.status);

            return res.json();
      } )
        .then( (data) => {
            displayPost(data);
        })
        .catch(error => {  
            console.error("Failed to load data:", error.message);
            alert("the API server isn't reachable");
        });
}

const displayPost = (posts) => {
  
    const postList = document.getElementById("post-list");
    postList.innerHTML = ""; // Clear previous posts
    posts.forEach( (e) => {
       const postCard = document.createElement("div");
       postCard.innerHTML = `
       <div class="postCard">
         <h2> Title : ${e.title} </h2>
         <p> This is sample body. </p>  
       </div>
     `;
     postList.append(postCard);
})
}





/*

body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
id: 1
title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit"
userId: 1

*/