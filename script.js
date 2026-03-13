let total = 0;

function addToCart(name, basePrice, quantity)
{
    let cart = document.getElementById("cartItems");

    let row = document.createElement("tr");

    let nameCell = document.createElement("td");
    nameCell.textContent = name;

    let qtyCell = document.createElement("td");
    qtyCell.textContent = quantity + " kg";

    let price = basePrice * parseFloat(quantity);
    let priceCell = document.createElement("td");
    priceCell.textContent = "₹" + price;

    let removeCell = document.createElement("td");
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = function() { removeFromCart(row, price); };
    removeCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(qtyCell);
    row.appendChild(priceCell);
    row.appendChild(removeCell);

    cart.appendChild(row);

    total += price;

    document.getElementById("total").textContent = total;
}

function removeFromCart(row, price) {
    row.remove();
    total -= price;
    document.getElementById("total").textContent = total;
}

document.getElementById('placeOrderBtn').addEventListener('click', function() {
    if (total > 0) {
        document.getElementById('orderForm').style.display = 'block';
    } else {
        alert('Please add items to the cart first.');
    }
});

document.getElementById('customerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let name = document.getElementById('name').value;
    let address = document.getElementById('address').value;
    let phone = document.getElementById('phone').value;
    let email = document.getElementById('email').value;
    alert('Order placed successfully!\nName: ' + name + '\nAddress: ' + address + '\nPhone: ' + phone + '\nEmail: ' + email + '\nTotal: ₹' + total);
    // Reset cart
    document.getElementById('cartItems').innerHTML = '';
    total = 0;
    document.getElementById('total').textContent = total;
    document.getElementById('orderForm').style.display = 'none';
    document.getElementById('customerForm').reset();
});