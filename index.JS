// 1. Smooth Cursor with Lerp
const cursor = document.createElement('div');
cursor.id = 'cursor';
document.body.appendChild(cursor);

let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

gsap.ticker.add(() => {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;
    gsap.set(cursor, { css: { left: posX - 6, top: posY - 6 } });
});

// 2. Magnitli elementlar va Kursor effekti
const interactive = document.querySelectorAll('button, a, li');
interactive.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '80px';
        cursor.style.height = '80px';
        cursor.style.backgroundColor = 'rgba(255,255,255,0.2)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
        cursor.style.backgroundColor = '#fff';
    });
});

// 3. Matnlar uchun "Reveal" effekti
gsap.registerPlugin(ScrollTrigger);

const titles = document.querySelectorAll('h1');
titles.forEach(title => {
    // Har bir harfni alohida chiqarish (split text imitatsiyasi)
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        y: 150,
        rotate: 5,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out"
    });
});

// 4. Parallaks effekt (Section harakati)
gsap.utils.toArray('section').forEach(section => {
    gsap.to(section, {
        scrollTrigger: {
            trigger: section,
            scrub: true
        },
        y: -50,
        ease: "none"
    });
});

// 5. Tugmalar uchun Magnit kuchi
const magneticBtns = document.querySelectorAll('button');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
        const position = btn.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', function() {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    });
});
gsap.registerPlugin(ScrollTrigger);

// 1. Tugmalar uchun silliq magnit effekti
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        
        // Kursordan tugma markazigacha bo'lgan masofa
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Tugmani biroz va silliq surish (0.3 koeffitsient yumshoqlik beradi)
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', () => {
        // Sichqoncha ketganda o'z joyiga qaytishi
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.3)" // Qaytishda biroz "prujina" effekti
        });
    });
});

// 2. Matnlar uchun silliq reveal (skroll qilinganda)
gsap.utils.toArray('h1, p').forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
});
