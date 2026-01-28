// --- Preloader ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.visibility = 'hidden', 500);
    }, 1500);
});

// --- الكتابة التلقائية ---
const typeWriterElement = document.getElementById('typewriter');
const phrases = ["خصومات تصل إلى 90% لفترة محدودة", "اشتراكات ChatGPT و Canva بأرخص سعر", "عروض حصرية على شحن الألعاب"];
let phraseIndex = 0, charIndex = 0, isDeleting = false, typeSpeed = 80;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
        typeWriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--; typeSpeed = 40;
    } else {
        typeWriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++; typeSpeed = 80;
    }
    if (!isDeleting && charIndex === currentPhrase.length) { isDeleting = true; typeSpeed = 2500; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; typeSpeed = 500; }
    setTimeout(typeEffect, typeSpeed);
}
document.addEventListener('DOMContentLoaded', typeEffect);

// --- الكبسولة (Notifications) ---
const msgs = ["خصم 90% على ChatGPT Plus الآن", "عروض تصل لـ 75% على باقي الخدمات", "ضمان كامل على جميع الاشتراكات"];
let msgIndex = 0; const notifyText = document.getElementById('notifyText');
setInterval(() => {
    notifyText.style.opacity = 0; 
    setTimeout(() => {
        msgIndex = (msgIndex + 1) % msgs.length;
        notifyText.innerText = msgs[msgIndex];
        notifyText.style.opacity = 1;
    }, 500);
}, 4000);

// --- سلة الاستفسار (Cart Logic) ---
let cart = [];
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');

function toggleCart() { cartDrawer.classList.toggle('open'); cartOverlay.classList.toggle('open'); }

function addToCart(name) {
    cart.push(name); updateCartUI();
    const toast = document.getElementById('toast'); toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function removeFromCart(index) { cart.splice(index, 1); updateCartUI(); }

function clearCart() {
    if(confirm('هل أنت متأكد من مسح جميع العروض من القائمة؟')) {
        cart = []; updateCartUI();
    }
}

function updateCartUI() {
    cartCount.innerText = cart.length;
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#555; margin-top:50px;">القائمة فارغة</p>';
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <h4 style="margin:0; color:#fff;">${item}</h4>
                    <div class="remove-item" onclick="removeFromCart(${index})" title="حذف"><i class="fa-solid fa-trash"></i></div>
                </div>
            `;
        });
    }
}

function checkout() {
    if(cart.length === 0) return alert('من فضلك اختر عرضاً واحداً على الأقل.');
    let msg = "مرحباً، مهتم بالعروض والخصومات الحالية على المنتجات دي:%0a";
    cart.forEach(item => { msg += `- ${item}%0a`; });
    msg += `%0aهل العرض لسه متاح؟ وتفاصيل الأسعار بعد الخصم إيه؟`;
    window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
}

// --- Modals Logic ---
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
window.onclick = function(event) {
    if (event.target.classList.contains('info-modal')) {
        event.target.classList.remove('active');
    }
}

// --- Theme Toggle ---
function toggleTheme() {
    const body = document.body;
    if (body.hasAttribute('data-theme')) { body.removeAttribute('data-theme'); localStorage.setItem('theme', 'green'); }
    else { body.setAttribute('data-theme', 'purple'); localStorage.setItem('theme', 'purple'); }
}
window.onload = () => { if(localStorage.getItem('theme') === 'purple') document.body.setAttribute('data-theme', 'purple'); }

// --- FAQ Toggle ---
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
        faqItems.forEach(i => { if(i !== item) i.classList.remove('active'); });
        item.classList.toggle('active');
    });
});

function scrollToGrid() { document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); }