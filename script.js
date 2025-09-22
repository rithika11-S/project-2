
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    const contact = {
      name: name,
      email: email,
      message: message
    };

    let contactList = JSON.parse(localStorage.getItem("contactList")) || [];

    contactList.push(contact);

    localStorage.setItem("contactList", JSON.stringify(contactList));

    alert(`Thank you, ${name}! Your message has been received.`);
    contactForm.reset();
  });
}


const loginForm = document.querySelector(".login-form"); 

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = document.getElementById("floatingInput");
    const passwordInput = document.getElementById("floatingPassword");
    const rememberMe = document.getElementById("checkDefault");

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email || !password) {
      alert("Please fill in both email and password.");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Login successful! Welcome " + email);
    loginForm.reset();
    window.location.href = "index.html";
  });
}
const buttons = document.querySelectorAll(".addToCartBtn");

buttons.forEach(button => {
  button.onclick = () => {
    alert("Item added to cart!");
  };
});