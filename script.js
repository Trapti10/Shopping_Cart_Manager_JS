const productList = document.querySelector(".productList")
const addtocartBtn = document.querySelectorAll(".addtocartBtn")
const plusBtn = document.querySelector(".plusBtn")
const cartDisplay = document.querySelector(".cartDisplay")
const minusBtn = document.querySelector(".minusBtn")
const lineTotal = document.querySelector(".lineTotal")
const resetBtn = document.querySelector(".resetBtn")


const products = [
    {  name: "Apple",  price: 5 },
    {  name: "Milk",   price: 12 },
    {  name: "Bread",  price: 8 },
    {  name: "Eggs",   price: 10 }
];

products.forEach((product, index) => {
    const card = document.createElement('div');
    card.classList.add("product_card")
    card.innerHTML = `<div class="productName">${product.name}</div>
            <div class="productPrice">$${product.price}</div>
            <button class="addtocartBtn" data-index=${index}>Add to cart</button>`;

    productList.appendChild(card);


})

const addtocartBtns = document.querySelectorAll(".addtocartBtn")

addtocartBtns.forEach(btn =>{
    btn.addEventListener("click", () => {
        let index = btn.getAttribute("data-index")
        const product = products[index];
        const items = document.createElement('div')
        items.classList.add("displayItems")
        items.innerHTML = `<div class="productName">${product.name}</div>
        <div class="productPrice">$${product.price}</div>
        <button class="plusBtn">+</button>
        <div class="quantity">
        1
        </div>
        <button class="minusBtn">-</button>
        <div class="lineTotal">
            Total $${product.price}
        </div>
        <button class="removeBtn">x</button>`;
        
        cartDisplay.appendChild(items);
        
        btn.innerHTML = "Already Added";
        btn.disabled = true;  
        updateCartSummary();
    })
})

cartDisplay.addEventListener("click",(e)=>{
    let item = e.target.closest(".displayItems");
    if(!item) return;
    const qntyElem = item.querySelector(".quantity")
    let qnty =parseInt(qntyElem.textContent);
    const price = parseInt(item.querySelector(".productPrice").textContent.replace("$",""))
    const total = item.querySelector(".lineTotal")

    if(e.target.classList.contains("plusBtn")){
        qnty++;
       
    }
    
    if(e.target.classList.contains("minusBtn")){
        if(qnty >1){
            qnty--;
        }
    }
    qntyElem.textContent = qnty;
    total.textContent = `Total $${qnty * price}`

    if(e.target.classList.contains("removeBtn")){
          item.remove();
          const productName = item.querySelector(".productName").textContent;
          const addBtn = document.querySelector(`.addtocartBtn[data-index='${products.findIndex(p => p.name === productName)}']`);
          addBtn.disabled = false;
          addBtn.textContent = "Add to cart"
        }

    let bulkBadge = item.querySelector(".bulkBadge")

    if(!bulkBadge){
        bulkBadge = document.createElement("span")
        if(qnty>5){
            bulkBadge.classList.add("bulkBadge");
            bulkBadge.style.color = "red";
            bulkBadge.style.marginLeft = '2px';
            qntyElem.after(bulkBadge)
        }
    }

    bulkBadge.textContent = qnty>5?"Bulk!":"";

    updateCartSummary();
})


function updateCartSummary(){
    let subTotal = 0;  
    let totalItems = 0;
    let Items = document.querySelectorAll(".displayItems");

    Items.forEach(item =>{
        let lineTotalValue = parseInt(item.querySelector(".lineTotal").textContent.replace("Total $",""));
        let qty = parseInt(item.querySelector(".quantity").textContent);

        subTotal += lineTotalValue;
        totalItems += qty;         
    })

    let discount = 0;
    let discountText = "No discount applied";

    if(subTotal > 100){
        discount = subTotal*0.15;
        discountText = "15% discount active!";
    }
    else if(subTotal >= 50){
        discount = subTotal*0.10;
        discountText = "10% discount active!";
    }

    let finalTotal = subTotal - discount;

    document.querySelector(".subTotal").textContent = `Subtotal: $${subTotal.toFixed(2)}`;
    document.querySelector(".Discount").textContent = `Discount: -$${discount.toFixed(2)} (${discountText})`;
    document.querySelector(".finalTotal").textContent = `Final Total: $${finalTotal.toFixed(2)}`;
    document.querySelector(".noOfItems").textContent = `Items in cart: ${totalItems}`;
}

updateCartSummary()

resetBtn.addEventListener("click", () => {
    cartDisplay.innerHTML = "";
    document.querySelectorAll(".addtocartBtn").forEach(btn => {
        btn.disabled = false;
        btn.textContent = "Add to cart";
    });

    document.querySelector(".noOfItems").textContent = "Items in cart: 0";
    document.querySelector(".subTotal").textContent = "Subtotal: $0.00";
    document.querySelector(".Discount").textContent = "Discount: -$0.00 (No discount applied)";
    document.querySelector(".finalTotal").textContent = "Final Total: $0.00";

    alert("Cart has been emptied!");
});
