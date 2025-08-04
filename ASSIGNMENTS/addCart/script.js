document.getElementById("date-container").textContent = new Date().toLocaleDateString();

let cart = {};

function addToCart() {
  const productSelect = document.getElementById("product");
  const productName = productSelect.value;
  const price = parseFloat(productSelect.selectedOptions[0].getAttribute("data-price"));
  const quantity = parseInt(document.getElementById("quantity").value);

 
  if (cart[productName]) {
    cart[productName].quantity += quantity;
    cart[productName].total = cart[productName].quantity * price;
  } else {
    cart[productName] = {
      price: price,
      quantity: quantity,
      total: price * quantity
    };
  }

  updateCartTable();
}

function updateCartTable() {
  const tbody = document.getElementById("cart-body");
  tbody.innerHTML = "";

  let totalBill = 0;

  for (let product in cart) {
    const item = cart[product];
    totalBill += item.total;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product}</td>
      <td>${item.price}</td>
      <td>${item.quantity}</td>
      <td>${item.total}</td>
    `;
    tbody.appendChild(row);
  }

  document.getElementById("total-bill").textContent = "Rs " + totalBill;
}
