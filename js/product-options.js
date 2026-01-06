const addToCart = document.getElementById("addToCart");

function updateCartLink() {
  const fragrance = document.querySelector("input[name='fragrance']:checked").value;
  const plan = document.querySelector("input[name='plan']:checked").value;

  addToCart.href = `https://example.com/cart?f=${fragrance}&p=${plan}`;

  document.querySelectorAll(".subscription").forEach(s => {
    s.classList.toggle("active", s.dataset.plan === plan);
  });
}

document.querySelectorAll("input[type=radio]").forEach(r =>
  r.addEventListener("change", updateCartLink)
);

updateCartLink();
