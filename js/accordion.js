document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const icon = header.querySelector(".icon");

    if (item.classList.contains("active")) {
      item.classList.remove("active");
      icon.textContent = "+";
    } else {
      item.classList.add("active");
      icon.textContent = "−";
    }
  });
});