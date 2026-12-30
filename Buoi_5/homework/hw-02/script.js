async function fetchProducts() {
  const container = document.getElementById("product-list");

  try {
    const response = await fetch("https://fakestoreapi.com/products?limit=8");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const products = await response.json();

    products.forEach(({ id, title, price, category, image, rating: { rate } }) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${image}" alt="${title}" />
        <div>
          <h2>${title}</h2>
          <p class="category"><strong>Category:</strong> ${category}</p>
          <p><strong>ID:</strong> ${id} | <strong>Rating:</strong> ${rate}/5</p>
          <p class="price">$${price}</p>
        </div>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching product data:", error);
    container.textContent = "Không thể tải danh sách sản phẩm từ API.";
  }
}

document.addEventListener("DOMContentLoaded", fetchProducts);
