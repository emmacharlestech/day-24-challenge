// 1. Select HTML elements
const heading = document.querySelector("#heading");
const message = document.querySelector("#message");
const moodButton = document.querySelector("#moodButton");
const highlightButton = document.querySelector("#highlightButton");
const list = document.querySelector("#myList");
const image = document.querySelector("#myImage");

// 2. Change heading text
heading.textContent = "Hello! JavaScript Changed This Heading";

// 3. Change paragraph text
message.textContent = "I am successfully manipulating the DOM with JavaScript!";

// 4. Change heading color directly
heading.style.color = "teal";

// 5. Add a CSS class
heading.classList.add("highlight");

// 6. Toggle the highlight class
heading.classList.toggle("highlight");

// 7. Remove a CSS class
heading.classList.remove("highlight");

// 8. Add the highlight class again
heading.classList.add("highlight");

// 9. Change an image attribute
image.setAttribute("alt", "A beautiful learning image");

// 10. Create new list items
const item1 = document.createElement("li");
item1.textContent = "Learning HTML";

const item2 = document.createElement("li");
item2.textContent = "Learning CSS";

const item3 = document.createElement("li");
item3.textContent = "Learning JavaScript";

// 11. Add items to the list
list.append(item1, item2, item3);

// 12. Change page mood
let happyMood = false;

moodButton.addEventListener("click", function () {

    if (happyMood === false) {
        document.body.style.backgroundColor = "#d1fae5";
        heading.textContent = "Today is a Beautiful Day!";
        message.textContent = "JavaScript makes websites interactive!";
        happyMood = true;

    } else {
        document.body.style.backgroundColor = "#f1f5f9";
        heading.textContent = "Welcome to My DOM Playground";
        message.textContent = "I am learning how JavaScript changes HTML elements.";
        happyMood = false;
    }

});

// 13. Highlight button
highlightButton.addEventListener("click", function () {
    heading.classList.toggle("highlight");
});