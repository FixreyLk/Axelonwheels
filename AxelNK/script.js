// Находим все основные ссылки
const navLinks = document.querySelectorAll('.nav-main-menu > li > a');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        console.log("Клик по разделу: " + this.innerText);
    });
});