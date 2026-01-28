const form = document.getElementById("emailForm");


form.addEventListener("submit", function (e) {
e.preventDefault();


const email = form.querySelector("input").value;


if (email) {
alert("Thank you! We'll notify you at " + email);
form.reset();
}
});