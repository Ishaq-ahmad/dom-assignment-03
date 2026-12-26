
// ======================================
// TASK 1: GET AN ATTRIBUTE VALUE
// ======================================

// Select the image using its ID
let myImage = document.getElementById("myImage");

// Get the src attribute value
let imageSource = myImage.getAttribute("src");

// Print image source in console
console.log("Image Source:", imageSource);


// ======================================
// TASK 2: CHANGE IMAGE SOURCE
// ======================================

// Select image and button
let changeImage = document.getElementById("changeImage");
let changeImageBtn = document.getElementById("changeImageBtn");

// Change image when button is clicked
changeImageBtn.onclick = function () {

    changeImage.setAttribute(
        "src",
        "https://picsum.photos/id/1011/400/250"
    );

};


// ======================================
// TASK 3: SET ATTRIBUTE TO INPUT
// ======================================

// Select input field
let nameInput = document.getElementById("nameInput");

// Add placeholder attribute
nameInput.setAttribute("placeholder", "Enter your name");


// ======================================
// TASK 4: REMOVE AN ATTRIBUTE
// ======================================

// Select disabled input and button
let disabledInput = document.getElementById("disabledInput");
let enableBtn = document.getElementById("enableBtn");

// Remove disabled attribute when button is clicked
enableBtn.onclick = function () {

    disabledInput.removeAttribute("disabled");

};


// ======================================
// TASK 5: CHECK IF ATTRIBUTE EXISTS
// ======================================

// Select paragraph
let myParagraph = document.getElementById("myParagraph");

// Check whether paragraph has class attribute
let hasClass = myParagraph.hasAttribute("class");

// Print true or false
console.log("Does paragraph have class?", hasClass);


// ======================================
// TASK 6: CHANGE LINK DESTINATION
// ======================================

// Select link and button
let myLink = document.getElementById("myLink");
let changeLinkBtn = document.getElementById("changeLinkBtn");

// Change link when button is clicked
changeLinkBtn.onclick = function () {

    myLink.setAttribute("href", "https://www.wikipedia.org");

    myLink.innerText = "Visit Wikipedia";

};
