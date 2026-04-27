var items = [
    ['Samosa', 50],
    ['Roll', 40],
    ['Chana Chat', 60],
    ['Biryani', 100],
    ['Pulao', 150],
    ['Chips', 50]
];

var cart = [];
var billPrice = [];


var menu = document.getElementById('menu');

for (var i = 0; i < items.length; i++) {
    menu.innerHTML += `
        <li>
            <span>${items[i][0]}</span>
            <span class="price-section">
                ${items[i][1]} Rs
                <button class="add-but" onclick="addItem(${i})">Add</button>
            </span>
        </li>
    `;
}

function addItem(index) {

    cart.push(items[index][0]);
    billPrice.push(items[index][1]);

    cartList();
}


function cartList() {

    var bill = document.getElementById('bill-list');
    bill.innerHTML = '';

    for (var i = 0; i < cart.length; i++) {

        bill.innerHTML += `
            <li>
                <span>${cart[i]}</span>
                <span class="price-section">
                    ${billPrice[i]} Rs
                    <button class="dlt-but" onclick="deleteItem(${i})">Delete</button>
                </span>
            </li>
        `;
    }

    totalAmount();
}


function totalAmount() {

    var total = 0;

    for (var i = 0; i < billPrice.length; i++) {
        total += billPrice[i];
    }

    document.getElementById('total-price').innerHTML = total + " Rs";
}


function deleteItem(index) {

    cart.splice(index, 1);
    billPrice.splice(index, 1);

    cartList();
}






