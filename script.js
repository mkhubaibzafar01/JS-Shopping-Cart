const products = [
    { id: 1, name: "Gaming Mouse", price: 4500, category: "Tech", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=2070" },
    { id: 2, name: "Mechanical Keyboard", price: 12000, category: "Tech", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=2070" },
    { id: 3, name: "Nike Sneakers", price: 25000, category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070" },
    { id: 4, name: "Smart Watch", price: 15000, category: "Tech", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2000" },
    { id: 5, name: "Wireless Headphones", price: 8500, category: "Accessories", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070" }
];

let cart = [];

function displayProducts() {
    const tableBody = document.getElementById('product-list-body');
    tableBody.innerHTML = ""; // پہلے صاف کریں

   products.forEach(item => {
    // یہ وہ سانچہ ہے جو ہر ڈیٹا کو اپنی صحیح ہیڈنگ کے نیچے فٹ کرے گا
    tableBody.innerHTML += `
        <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">
            <td style="padding: 15px; color: white; text-align: center;">${item.id}</td>
            <td style="padding: 15px; text-align: center;"><img src="${item.image}" width="50" height="50" style="border-radius: 8px; object-fit: cover;"></td>
            <td style="padding: 15px; color: white;">${item.name}</td>
            <td style="padding: 15px; color: white;">${item.category}</td>
            <td style="padding: 15px; color: #00f2fe; font-weight: bold; text-align: center;">RS ${item.price}</td>
            <td style="padding: 15px; text-align: center;"><button onclick="addToCart(${item.id})" class="add-btn">Add to Cart</button></td>
        </tr>
    `;
});
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    console.log("Cart:", cart);
    updateCartUI(); // اسے یہاں پکاریں
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartList = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('total-price');
    
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <li style="color: white; list-style: none; margin-bottom: 10px;">
                ${item.name} - RS ${item.price}
                <button onclick="removeFromCart(${index})" style="color: red; background: none; border: 1px solid red; cursor: pointer; margin-left: 10px;">X</button>
            </li>
        `;
        total += item.price;
    });

    totalDisplay.innerText = total;
}

// پیج لوڈ ہوتے ہی پروڈکٹس دکھائیں
displayProducts();