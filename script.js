/* ================= COLLECTION FILTER ================= */

const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const items = document.querySelectorAll(".card");

function filterItems() {
  if (!searchInput || !categorySelect) return;

  const searchValue = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  items.forEach(item => {
    const text = item.innerText.toLowerCase();

    const matchSearch = text.includes(searchValue);
    const matchCategory =
      category === "all" || item.classList.contains(category);

    if (matchSearch && matchCategory) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

/* AUTO EVENTS */
if (searchInput && categorySelect) {
  searchInput.addEventListener("input", filterItems);
  categorySelect.addEventListener("change", filterItems);
}

/* ================= 3D CARD EFFECT ================= */


/* ================= SIMPLE ANIMATION ================= */

window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach(card => {
    const rect = card.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height / 2) / 12;
    const rotateY = (x - rect.width / 2) / 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  function addToCart(name, price) {
  alert(name + " added to cart 🛒");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({ name: name, price: price });

  localStorage.setItem("cart", JSON.stringify(cart));
}

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });

  function toggleMode() {
  document.body.classList.toggle("light-mode");
}

});