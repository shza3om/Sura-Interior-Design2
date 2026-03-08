// 1. وظيفة تحريك الصور (Image Slider) الجديدة
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    if (slides.length > 0) {
        // إزالة الكلاس النشط من الصورة الحالية
        slides[currentSlide].classList.remove('active');
        // الانتقال للصورة التالية
        currentSlide = (currentSlide + 1) % slides.length;
        // إضافة الكلاس النشط للصورة الجديدة
        slides[currentSlide].classList.add('active');
    }
}

// تغيير الصورة كل 4 ثوانٍ
if (slides.length > 0) {
    setInterval(nextSlide, 4000);
}

// ------------------------------------------------

// 2. وظيفة إضافة التفاعل عند ظهور العناصر (Reveal)
function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', reveal);
reveal(); // تشغيل الدالة عند التحميل

// ------------------------------------------------

// 3. خلفية الجزيئات المتفاعلة (Canvas Background)
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

// موقع الماوس
let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 80) * (canvas.width / 80)
};

window.addEventListener('mousemove', function(event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

// إنشاء الجزيئات
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = '#000000'; 
        ctx.fill();
    }
    update() {
        if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 9000;
    for (let i = 0; i < numberOfParticles * 0.5; i++) {
        let size = Math.random() * 2 + 1;
        let x = Math.random() * (innerWidth - size * 2) + size;
        let y = Math.random() * (innerHeight - size * 2) + size;
        let directionX = (Math.random() * 2) - 1;
        let directionY = (Math.random() * 2) - 1;
        let color = '#000000';
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// ربط الجزيئات بخطوط
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particles))
        }
    }
}

