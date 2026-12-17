
// FASHION HUB - PRODUCT DATABASE

const products = [
  {
    id: 1, name: "Men Casual Shirt",
    category: "Men", brand: "Nike",
    price: 899,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2, name: "Men Denim Jeans",
    category: "Men", brand: "Levis",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    sizes: ["30", "32", "34", "36", "38"]
  },
  {
    id: 3, name: "Men Sports T-Shirt",
    category: "Men", brand: "Adidas",
    price: 699,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 4, name: "Women Summer Dress",
    category: "Women", brand: "Zara",
    price: 1499,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 5, name: "Women Fashion Top",
    category: "Women", brand: "H&M",
    price: 799,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600",
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 6, name: "Women Jeans",
    category: "Women", brand: "Levis",
    price: 1199,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
    sizes: ["26", "28", "30", "32", "34"]
  },
  {
    id: 7, name: "Kids Casual Dress",
    category: "Kids", brand: "Fashion Hub",
    price: 599,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"]
  },
  {
    id: 8, name: "Kids T-Shirt",
    category: "Kids", brand: "Puma",
    price: 399,
    image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=600",
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"]
  },
  {
    id: 9, name: "Kids Fashion Wear",
    category: "Kids", brand: "H&M",
    price: 799,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"]
  }
];

let cart = [];
let currentUser = null;


// DISPLAY PRODUCTS

function renderProducts() {
  const category = document.getElementById("categoryFilter").value;
  const brand = document.getElementById("brandFilter").value;
  const search = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortFilter").value;

  let filtered = products.filter(p => {
    return (category === "All" || p.category === category) &&
      (brand === "All" || p.brand === brand) &&
      (p.name.toLowerCase().includes(search) ||
       p.brand.toLowerCase().includes(search) ||
       p.category.toLowerCase().includes(search));
  });

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  const grid = document.getElementById("productGrid");

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}"
        onerror="this.src='https://placehold.co/400x400?text=Fashion+Product'">

      <div class="product-info">
        <p class="brand">${p.brand} | ${p.category}</p>
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>

        <select id="size-${p.id}">
          <option value="">Select Size</option>
          ${p.sizes.map(s =>
            `<option value="${s}">${s}</option>`
          ).join("")}
        </select>

        <button class="add-btn" onclick="addToCart(${p.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join("");
}


// CATEGORY FILTER

function filterCategory(category) {
  document.getElementById("categoryFilter").value = category;
  document.getElementById("brandFilter").value = "All";

  renderProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}


// SEARCH

document.getElementById("searchInput").addEventListener("input", renderProducts);


// ADD TO CART

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const size = document.getElementById(`size-${id}`).value;

  if (!size) {
    alert("Please select a dress size!");
    return;
  }

  const existing = cart.find(item =>
    item.id === id && item.size === size
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size: size,
      quantity: 1
    });
  }

  updateCart();
  alert(product.name + " added to cart!");
}


// UPDATE CART

function updateCart() {
  const count = cart.reduce((sum, item) =>
    sum + item.quantity, 0
  );

  document.getElementById("cartCount").innerText = count;

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  document.getElementById("cartTotal").innerText = total;

  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <b>${item.name}</b>
          <p>Size: ${item.size}</p>
          <p>Quantity: ${item.quantity}</p>
          <p>₹${item.price * item.quantity}</p>
        </div>

        <button onclick="removeItem(${item.id}, '${item.size}')">
          Remove
        </button>
      </div>
    `).join("");
  }
}


// REMOVE CART ITEM

function removeItem(id, size) {
  cart = cart.filter(item =>
    !(item.id === id && item.size === size)
  );

  updateCart();
}


// CART OPEN AND CLOSE

function showCart() {
  document.getElementById("cartPanel").style.display = "block";
}

function closeCart() {
  document.getElementById("cartPanel").style.display = "none";
}


// LOGIN DEMO

function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function loginUser() {
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim();

  if (!name || !email ||
      !document.getElementById("loginEmail").checkValidity()) {
    alert("Please enter a valid name and email.");
    return;
  }

  currentUser = { name, email };

  document.getElementById("loginMessage").innerText =
    "Welcome " + name + "! Login demo successful.";

  document.querySelector(".header-actions button").innerText =
    "👤 " + name;
}


// CHECKOUT

function showCheckout() {
  if (cart.length === 0) {
    alert("Your shopping cart is empty!");
    return;
  }

  if (!currentUser) {
    alert("Please login before checkout.");
    openLogin();
    return;
  }

  document.getElementById("customerName").value = currentUser.name;

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  document.getElementById("checkoutTotal").innerText = total;

  document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
  document.getElementById("checkoutModal").style.display = "none";
}


// PLACE ORDER - DEMO

document.getElementById("checkoutForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const orderNumber = "FH" + Date.now().toString().slice(-8);

  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("customerPhone").value;
  const address = document.getElementById("customerAddress").value;
  const city = document.getElementById("customerCity").value;
  const pincode = document.getElementById("customerPincode").value;
  const payment = document.getElementById("paymentMethod").value;

  const order = {
    orderNumber,
    name,
    phone,
    address,
    city,
    pincode,
    payment,
    items: [...cart],
    total: cart.reduce((sum, item) =>
      sum + item.price * item.quantity, 0
    ),
    date: new Date().toLocaleString()
  };

  // Save demo order in this browser
  const previousOrders = JSON.parse(
    localStorage.getItem("fashionOrders") || "[]"
  );

  previousOrders.push(order);

  localStorage.setItem(
    "fashionOrders",
    JSON.stringify(previousOrders)
  );

  document.getElementById("orderMessage").innerText =
    "Thank you, " + name +
    "! Your demo order number is " + orderNumber +
    ". Payment: " + payment + ".";

  cart = [];
  updateCart();

  closeCart();
  closeCheckout();

  document.getElementById("checkoutForm").reset();
  document.getElementById("successModal").style.display = "flex";
});


// FINISH ORDER

function finishOrder() {
  document.getElementById("successModal").style.display = "none";
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}


// INITIALIZE WEBSITE

renderProducts();
updateCart();
