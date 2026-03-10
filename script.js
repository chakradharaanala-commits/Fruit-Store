let total = 0;

function addToCart(name, price)
{
    let cart = document.getElementById("cartItems");

    let row = document.createElement("tr");

    let nameCell = document.createElement("td");
    nameCell.textContent = name;

    let priceCell = document.createElement("td");
    priceCell.textContent = "₹" + price;

    row.appendChild(nameCell);
    row.appendChild(priceCell);

    cart.appendChild(row);

    total += price;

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