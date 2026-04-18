const btn = document.getElementById("changeColor"); 
const mainSection = document.querySelector("section"); 
const Myicon=document.querySelector("icon")

btn.addEventListener("click", () => {
    // نتحقق من اللون الحالي للخلفية
    // ملاحظة: المتصفح يقرأ الألوان بصيغة rgb
    if (mainSection.style.backgroundColor === "rgb(195, 195, 195)") {
        // إذا كان اللون غامقاً، نعيده للأبيض
        mainSection.style.backgroundColor = "#ffffff";
        mainSection.style.color = "#000000";
    } else {
        // إذا كان اللون أي شيء آخر (فاتح)، نجمله غامقاً
        mainSection.style.backgroundColor = "rgb(195, 195, 195)";
        mainSection.style.color = "#ffffff";

    }
});

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

profileBtn.addEventListener("click", (event) => {
    // منع الحدث من الانتشار لكي لا يغلق القائمة فوراً
    event.stopPropagation();
    profileMenu.classList.toggle("hidden");
});

// إغلاق القائمة إذا نقر المستخدم في أي مكان آخر خارجها
window.addEventListener("click", () => {
    profileMenu.classList.add("hidden");
});


document.querySelector('.logout-item').addEventListener('click', () => {
    
    // هنا يمكنك إضافة كود التوجيه لصفحة الدخول
     window.location.href = 'login.html'; 
})
document.querySelector('.logout-Item').addEventListener('click', () => {
    
    // هنا يمكنك إضافة كود التوجيه لصفحة الدخول
     window.location.href = 'index.html'; 
})


