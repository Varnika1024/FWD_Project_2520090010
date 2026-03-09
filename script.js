/* =========================
LOGIN & REGISTER FUNCTIONS
========================= */

function login(){

try{

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

if(email === "" || password === ""){
alert("Please enter email and password");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

for(let i=0;i<users.length;i++){

if(users[i].email === email && users[i].password === password){

window.location.href = "dashboard.html";
return;

}

}

alert("User not found. Please register.");

}catch(error){

console.log("Login Error:", error);

}

}

const registerUser = () => {

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

if(email === "" || password === ""){
alert("Enter email and password to register");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

const user = {
email: email,
password: password
};

users.push(user);

localStorage.setItem("users", JSON.stringify(users));

alert("Registration successful! Now login.");

};

/* =========================
REVIEW FORM
========================= */

document.addEventListener("DOMContentLoaded", ()=>{

const form = document.getElementById("reviewForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

try{

const review = {

location: document.getElementById("location").value,
places: document.getElementById("places").value,
hotel: document.getElementById("hotel").value,
food: document.getElementById("food").value,
experience: document.getElementById("experience").value,

overallRating: document.getElementById("overallRating").value,
foodRating: document.getElementById("foodRating").value,
hotelRating: document.getElementById("hotelRating").value,
placesRating: document.getElementById("placesRating").value

};

fakeApiCall(review).then(()=>{

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

reviews.push(review);

localStorage.setItem("reviews", JSON.stringify(reviews));

alert("Thank you for the review");

form.reset();

window.location.href = "dashboard.html";

});

}catch(error){

console.log("Submit Error:", error);

}

});

}

loadReviews();

});

/* =========================
PROMISE (ASYNC)
========================= */

function fakeApiCall(review){

return new Promise((resolve)=>{

setTimeout(()=>{

resolve("Saved Successfully");

},500);

});

}

/* =========================
POPUP REVIEWS
========================= */

function toggleReviews(){

const popup = document.getElementById("reviewPopup");

if(!popup) return;

if(popup.style.display === "none"){
popup.style.display = "block";
loadReviews();
}else{
popup.style.display = "none";
}

}

function loadReviews(){

const reviewsContainer = document.getElementById("reviewsContainer");
const viewContainer = document.getElementById("reviewsList");

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

if(reviewsContainer){

reviewsContainer.innerHTML = "";

reviews.forEach((review,index)=>{

const card = document.createElement("div");

card.innerHTML = `

<h3>${review.location}</h3>

<p><strong>Places:</strong> ${review.places}</p>

<p><strong>Hotel:</strong> ${review.hotel || "-"}</p>

<p><strong>Food:</strong> ${review.food || "-"}</p>

<p><strong>Experience:</strong> ${review.experience}</p>

<p><strong>Overall Rating:</strong> ${review.overallRating}</p>

<button onclick="editReview(${index})">Edit</button> <button onclick="deleteReview(${index})">Delete</button>

`;

reviewsContainer.appendChild(card);

});

}

if(viewContainer){

viewContainer.innerHTML="";

reviews.forEach(review=>{

const div=document.createElement("div");

div.className="review-item";

div.innerHTML=`

<h3>${review.location}</h3>
<p>${review.experience}</p>
<p><strong>Rating:</strong> ${review.overallRating}</p>

`;

viewContainer.appendChild(div);

});

}

}

/* =========================
EDIT DELETE
========================= */

function deleteReview(index){

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

reviews.splice(index,1);

localStorage.setItem("reviews", JSON.stringify(reviews));

loadReviews();

}

function editReview(index){

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

const review = reviews[index];

document.getElementById("location").value = review.location;
document.getElementById("places").value = review.places;
document.getElementById("hotel").value = review.hotel;
document.getElementById("food").value = review.food;
document.getElementById("experience").value = review.experience;

document.getElementById("overallRating").value = review.overallRating;
document.getElementById("foodRating").value = review.foodRating;
document.getElementById("hotelRating").value = review.hotelRating;
document.getElementById("placesRating").value = review.placesRating;

deleteReview(index);

toggleReviews();

}
