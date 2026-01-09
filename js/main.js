/* =========== Add to cart =========== */
// ------------------ ELEMENTS ------------------
const addToCartBtn = document.getElementById("addToCart");

const planRadios = document.querySelectorAll('input[name="plan"]');
const singleContent = document.querySelector('[data-plan="single"]');
const doubleContent = document.querySelector('[data-plan="double"]');

// ------------------ PLAN TOGGLE (UI ONLY) ------------------
planRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    const plan = radio.value;

    if (plan === "single") {
      singleContent.classList.add("active");
      doubleContent.classList.remove("active");
    } else {
      doubleContent.classList.add("active");
      singleContent.classList.remove("active");
    }
  });
});

// ------------------ HELPER ------------------
function getSelectedFragrance(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  if (!checked) return null;

  return checked
    .closest(".fragrance-card")
    .querySelector(".radio-label")
    .textContent
    .toLowerCase();
}

// ------------------ ADD TO CART (ONLY HERE) ------------------
addToCartBtn.addEventListener("click", () => {
  const plan = document.querySelector('input[name="plan"]:checked')?.value;

  if (!plan) {
    alert("Please select a subscription plan");
    return;
  }

  let cartLink = "https://example.com/cart?";

  // SINGLE
  if (plan === "single") {
    const fragrance = getSelectedFragrance("single-fragrance");

    if (!fragrance) {
      alert("Please select a fragrance");
      return;
    }

    cartLink += `plan=single&fragrance=${fragrance}`;
  }

  // DOUBLE
  if (plan === "double") {
    const fragrance1 = getSelectedFragrance("double-fragrance1");
    const fragrance2 = getSelectedFragrance("double-fragrance2");

    if (!fragrance1 || !fragrance2) {
      alert("Please select both fragrances");
      return;
    }

    cartLink += `plan=double&fragrance1=${fragrance1}&fragrance2=${fragrance2}`;
  }

  // ✅ FINAL RESULT
  console.log("Add to cart link:", cartLink);

  // Uncomment when ready to redirect
  window.location.href = cartLink;
});
