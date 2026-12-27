document.getElementById("darkBtn").onclick = function() {
  document.body.classList.toggle("dark");
};

document.getElementById("menuBtn").onclick = function() {
  document.getElementById("nav").classList.toggle("show");
};

function sendForm() {
  alert("Thank you! Your message was sent.");
  return false;
}

function order(name) {
  alert("You ordered: " + name);
}
