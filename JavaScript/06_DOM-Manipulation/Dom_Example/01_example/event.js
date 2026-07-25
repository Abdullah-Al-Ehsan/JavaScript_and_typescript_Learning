

// 1. Selecting Elements

const container = document.getElementById("container");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const styleBtn = document.getElementById("styleBtn");



// 2. Adding New Element

addBtn.addEventListener("click", function() {

    // Create new element
    const newItem = document.createElement("li");    // Create the element (in memory, not on page yet)
    // Add text
    newItem.innerText = "New Item";      // Add text inside it  [ <li> New Items </li> ]
    // Add class
    newItem.classList.add("item");     // Add a class to it  [ <li class="item">New Item</li> ]
    // Append to parent
    list.appendChild(newItem);        // now add it into the parent [ id = 'list']

    console.log("Child Nodes:", list.childNodes);       //list er childs browser er console e dekhabe
    console.log("Parent Node:", newItem.parentNode);
});





// 3. Removing Last Element

removeBtn.addEventListener("click", function() {

    // Access children elements
    const children = list.children;
    let size = children.length;    //total children in "list"
    if(size > 0) {
        list.removeChild(children[size - 1]);    //remove last item from "list"
    }
});




// 4. Changing Style using JS

styleBtn.addEventListener("click", function () {

    const title = document.getElementById("title");

    // Inline style manipulation
    title.style.color = "red";
    title.style.backgroundColor = "yellow";

});