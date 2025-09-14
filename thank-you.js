  // Nav toggle
    const menuToggle=document.querySelector('.menu-toggle');
    const navLinks=document.querySelector('.nav-links');
    menuToggle.addEventListener('click',()=>navLinks.classList.toggle('active'));
    document.querySelectorAll('.nav-links a').forEach(link=>{
      link.addEventListener('click',()=>navLinks.classList.remove('active'));
    });

    // Order summary load
    document.addEventListener('DOMContentLoaded',()=>{
      // Order number
      document.getElementById('order-number').textContent=Math.floor(1000+Math.random()*9000);
      // Details
      const orderDetails=JSON.parse(localStorage.getItem('orderDetails'));
      if(orderDetails){
        document.getElementById('order-product').textContent=orderDetails.product;
        document.getElementById('order-quantity').textContent=orderDetails.quantity;
        document.getElementById('order-price').textContent=parseFloat(orderDetails.price).toFixed(2);
        document.getElementById('order-total').textContent=orderDetails.total;
        localStorage.removeItem('orderDetails');
      } else {
        // Default fallback
        document.getElementById('order-product').textContent='Classic Espresso';
        document.getElementById('order-quantity').textContent='1';
        document.getElementById('order-price').textContent='3.50';
        document.getElementById('order-total').textContent='3.50';
      }
    });