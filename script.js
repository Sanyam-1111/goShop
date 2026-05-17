let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

document.querySelectorAll(".product-card").forEach(card => {
  let btn = card.querySelector("button");
  if (btn) {
    btn.addEventListener("click", () => {
      let name = card.querySelector("h3").innerText;
      let price = card.querySelector(".price").innerText;
      addToCart(name, price);
    });
  }
});


let contactForm = document.querySelector(".contact form");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = contactForm.querySelector("input[type='text']").value;
    let email = contactForm.querySelector("input[type='email']").value;
    let message = contactForm.querySelector("textarea").value;

    if (!name || !email || !message) {
      alert("Please fill all fields!");
      return;
    }

    alert("Thank you " + name + "! Your message has been sent.");
    contactForm.reset();
  });
}


let reviewForm = document.querySelector(".reviews + .contact form");

if (reviewForm) {
  reviewForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = reviewForm.querySelector("input").value;
    let rating = reviewForm.querySelector("select").value;
    let feedback = reviewForm.querySelector("textarea").value;

    if (!name || !rating || !feedback) {
      alert("Please complete all fields!");
      return;
    }

    alert("Thanks " + name + " for your feedback!");
    reviewForm.reset();
  });
}


function viewCart() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  let items = cart.map(item => item.name + " - " + item.price).join("\n");
  alert("Your Cart:\n\n" + items);
}