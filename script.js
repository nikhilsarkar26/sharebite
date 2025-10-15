"use strict";

/* ---------------------------
   AUTH
---------------------------- */
window.handleLogin = function (event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    alert("Please fill in all fields.");
    return false;
  }

  alert("Login successful (frontend only demo)");
  window.location.href = "index.html";
  return false;
};

window.handleRegister = function (event) {
  event.preventDefault();
  const name = document.getElementById("name")?.value.trim();
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value;
  const confirmPassword = document.getElementById("confirmPassword")?.value;

  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill in all fields.");
    return false;
  }
  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return false;
  }

  alert("Registration successful (frontend only demo)");
  window.location.href = "login.html";
  return false;
};

/* ---------------------------
   RESTAURANT LIST + MODAL
---------------------------- */
const restaurantData = {
  "Foodie Hub": {
    details: "Foodie Hub offers a variety of North & South Indian meals.",
    rating: 4.5,
    veg: false,
  },
  "Spicy Bites": {
    details: "Specializes in biryanis and curries. Surplus packages from ₹50.",
    rating: 4.2,
    veg: false,
  },
  "Green Leaf": {
    details: "Healthy salads, sandwiches, and organic juices.",
    rating: 4.8,
    veg: true,
  },
};

function generateStars(rating) {
  let full = Math.floor(rating);
  let half = rating % 1 >= 0.5;
  let html = "★".repeat(full);
  if (half) html += "☆";
  while (html.length < 5) html += "✩";
  return `<span class="stars">${html} (${rating})</span>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("restaurantModal");
  const resName = document.getElementById("resName");
  const resDetails = document.getElementById("resDetails");
  const closeBtn = modal?.querySelector(".close");

  function openRestaurantModal(name) {
    const info = restaurantData[name];
    if (!info) return;

    resName.textContent = name;
    resDetails.innerHTML = `
      <p>${info.details}</p>
      ${generateStars(info.rating)}
      <br><br>
      <button class="order-btn">Order Now</button>
    `;

    resDetails.querySelector(".order-btn").addEventListener("click", () => {
      alert(`✅ Order placed at ${name}`);
      modal.style.display = "none";
    });

    modal.style.display = "block";
  }

  document.querySelectorAll(".restaurant").forEach((card) => {
    card.addEventListener("click", () =>
      openRestaurantModal(card.getAttribute("data-name"))
    );
  });

  closeBtn?.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Search
  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    let filter = e.target.value.toLowerCase();
    document.querySelectorAll(".restaurant").forEach((card) => {
      let name = card.getAttribute("data-name").toLowerCase();
      card.style.display = name.includes(filter) ? "block" : "none";
    });
  });

  // Sort
  const sortSelect = document.getElementById("sortSelect");
  const listContainer = document.getElementById("restaurantList");
  sortSelect?.addEventListener("change", () => {
    let cards = Array.from(listContainer.getElementsByClassName("restaurant"));
    if (sortSelect.value === "name") {
      cards.sort((a, b) =>
        a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"))
      );
    } else if (sortSelect.value === "rating") {
      cards.sort(
        (a, b) =>
          (restaurantData[b.getAttribute("data-name")].rating || 0) -
          (restaurantData[a.getAttribute("data-name")].rating || 0)
      );
    }
    listContainer.innerHTML = "";
    cards.forEach((c) => listContainer.appendChild(c));
  });
});

/* ---------------------------
   FOOD PAGE
---------------------------- */
const foodItems = [
  { name: "Chicken Biryani", price: 250, rating: 4.5, image: "images/chicken.jpg" },
  { name: "Paneer Butter Masala", price: 180, rating: 4.7, image: "images/paneer.jpg" },
  { name: "Veg Fried Rice", price: 150, rating: 4.2, image: "images/rice.jpg" },
];

function displayFood(items) {
  const container = document.getElementById("foodList");
  if (!container) return;
  container.innerHTML = items
    .map(
      (f) => `
    <div class="food-card">
      <img src="${f.image}" alt="${f.name}">
      <h3>${f.name}</h3>
      <p>₹${f.price}</p>
      <p>⭐ ${f.rating}</p>
      <button onclick="addToCart('${f.name}')">Add to Cart</button>
    </div>`
    )
    .join("");
}

function setupFoodPage() {
  if (!document.getElementById("foodList")) return;
  displayFood(foodItems);

  document.getElementById("searchFood").addEventListener("input", (e) => {
    let q = e.target.value.toLowerCase();
    displayFood(foodItems.filter((f) => f.name.toLowerCase().includes(q)));
  });

  document.getElementById("sortFood").addEventListener("change", (e) => {
    let sorted = [...foodItems];
    if (e.target.value === "price") sorted.sort((a, b) => a.price - b.price);
    if (e.target.value === "rating") sorted.sort((a, b) => b.rating - a.rating);
    displayFood(sorted);
  });
}

document.addEventListener("DOMContentLoaded", setupFoodPage);

/* ---------------------------
   CART
---------------------------- */
function addToCart(foodName) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = foodItems.find((f) => f.name === foodName);
  if (item) {
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`✅ ${foodName} added to cart`);
  }
}

function displayCart() {
  const cartContainer = document.getElementById("cartContainer");
  if (!cartContainer) return;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Cart is empty 🛒</p>";
    document.getElementById("cartTotal").textContent = "0";
    return;
  }
  let total = 0;
  cartContainer.innerHTML = cart
    .map((item, i) => {
      total += item.price;
      return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button onclick="removeFromCart(${i})">❌</button>
      </div>`;
    })
    .join("");
  document.getElementById("cartTotal").textContent = total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function setupCartPage() {
  if (!document.getElementById("cartContainer")) return;
  displayCart();
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    alert("🎉 Order placed!");
    localStorage.removeItem("cart");
    displayCart();
  });
}

document.addEventListener("DOMContentLoaded", setupCartPage);
