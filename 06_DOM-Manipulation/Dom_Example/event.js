

// 1. Selecting Elements

const container = document.getElementById("container");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const styleBtn = document.getElementById("styleBtn");



// 2. Adding New Element

addBtn.addEventListener("click", function () {

    // Create new element
    const newItem = document.createElement("li");

    // Add text
    newItem.textContent = "New Item";

    // Add class
    newItem.classList.add("item");

    // Append to parent
    list.appendChild(newItem);

    console.log("Child Nodes:", list.childNodes);
    console.log("Parent Node:", newItem.parentNode);
});




// 3. Removing Last Element

removeBtn.addEventListener("click", function () {

    // Access children elements
    const children = list.children;

    if (children.length > 0) {
        list.removeChild(children[children.length - 1]);
    }
});




// 4. Changing Style using JS

styleBtn.addEventListener("click", function () {

    const title = document.getElementById("title");

    // Inline style manipulation
    title.style.color = "red";
    title.style.backgroundColor = "yellow";

    // Toggle class
    list.classList.toggle("active");

});