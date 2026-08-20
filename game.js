let cart = [];
let total = 0;

function addToCart(pName, price) {
    cart.push({ name: pName, price: price });
    total += price;
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('cart-total').innerText = total;
}

function sendWhatsApp() {
    if (cart.length === 0) {
        alert("السلة فاضية! أضف بعض الوجبات أولاً.");
        return;
    }
    // إظهار النافذة
    document.getElementById('orderModal').style.display = 'flex';
}

function confirmOrder() {
    let name = document.getElementById('custName').value;
    let phone = document.getElementById('custPhone').value;
    let address = document.getElementById('custAddress').value;

    if(!name || !phone || !address) {
        alert("من فضلك املأ جميع البيانات!");
        return;
    }

    let phoneNumber = "201008209378";
    let message = `طلب جديد من مطعم خير الرحمن:\n\n`;
    message += `الاسم: ${name}\n`;
    message += `التليفون: ${phone}\n`;
    message += `العنوان: ${address}\n\n`;
    message += `الوجبات:\n`;
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - ${item.price} ج.م\n`;
    });
    
    message += `\nإجمالي المبلغ: ${total} ج.م`;
    
    let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
    window.open(url, '_blank');
    
    // إخفاء النافذة بعد الإرسال
    document.getElementById('orderModal').style.display = 'none';
}
