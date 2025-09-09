const categorySelect = document.getElementById("category");
const productList = document.getElementById("productList");
const products = productList.getElementsByClassName("product-box");

categorySelect.addEventListener("change", () => {
  const selectedCategory = categorySelect.value;

  for (let product of products) {
    if (selectedCategory === "All" || product.getAttribute("data-category") === selectedCategory) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  }
});
