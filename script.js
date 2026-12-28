window.addEventListener("load", () => {
    const loader = document.getElementById("preloader");
    if (loader) {
        setTimeout(() => { loader.style.opacity = "0"; loader.style.visibility = "hidden"; }, 700);
    }
    revealElements();
    loadSavedReviews();
    startLiveFeatures();
});

function triggerFlash() {
    const flash = document.getElementById("cameraFlash");
    if (flash) {
        flash.style.opacity = "0.95";
        setTimeout(() => { flash.style.opacity = "0"; }, 250);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const btn = document.getElementById("themeBtn");
    if (document.body.classList.contains("dark-mode")) {
        btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

const translations = {
    ar: {
        logo: "خضر <span>الغندور</span>", nav_home: "الرئيسية", nav_about: "من أنا",
        nav_gallery: "المعرض", nav_reviews: "آراء العملاء", nav_contact: "تواصل معي",
        nav_book: "للحجز الآن", hero_tag: "عدسة توثق اللحظة", hero_name: "خضر <span>الغندور</span>",
        hero_desc: "مصور فوتوغرافي محترف بخبرة ميدانية في توثيق أرقى الفعاليات والجلسات بين مصر، عُمان، البحرين، قطر، السعودية، والإمارات.",
        hero_btn1: "للحجز الآن", hero_btn2: "تصفح المعرض", cv_btn: "السيرة الذاتية (CV)",
        cv_title: "السيرة الذاتية | خضر الغندور", cv_job_t: "التخصص:", cv_job: "مصور فوتوغرافي محترف وصانع محتوى بصري",
        cv_exp_t: "الخبرة الميدانية:", cv_exp: "أكثر من 500 جلسة وتغطية احترافية",
        cv_loc_t: "نطاق العمل الدولي:", cv_loc: "مصر • الإمارات • سلطنة عُمان • السعودية • قطر • البحرين",
        cv_skl_t: "المهارات:", cv_skl: "تصوير الأعراس، البورتريه، الفعاليات والمؤتمرات، التصوير التجاري، والمعالجة اللونية الاحترافية",
        stat_1: "جلسة تصوير", stat_2: "دول عربية", stat_3: "جودة واحترافية", gal_sub: "أعمالي الفوتوغرافية",
        gal_title: "معرض الصور المختارة", gal_more: "عرض المزيد من الصور",
        rev_sub: "ثقة عملائنا", rev_title: "ماذا يقول العملاء عن شغلي؟",
        add_rev_title: "شاركنا رأيك في شغلي", add_rev_btn: "نشر الرأي الآن",
        rev_1: '"تصوير فوق الخيال والتزام تام بالمواعيد، الصور طلعت كأنها لوحات سينمائية. شكراً أستاذ خضر!"',
        rev_author1: "أحمد المنصوري - الإمارات",
        rev_2: '"أفضل مصور تعاملت معاه في تغطية الفعاليات، دقة في الإضاءة وسرعة في تسليم الصور بجودة عالية."',
        rev_author2: "سارة محمود - مصر",
        rev_3: '"ذوق رفيع واحترافية عالية في التعامل، انصح أي شخص يبحث عن التميز بالتعامل مع خضر الغندور."',
        rev_author3: "سالم البلوشي - سلطنة عُمان",
        foot_title: "تواصل مع خضر الغندور مباشرة", wa_eg: "واتساب مصر", wa_ae: "واتساب الإمارات",
        ig: "إنستجرام", fb: "فيسبوك", share_btn: "مشاركة الموقع", visitors_txt: "يشاهد الموقع الآن:",
        copy: "جميع الحقوق محفوظة © 2027 | خضر الغندور", dev_by: "تصميم وبرمجة: حسام هاني",
        book_title: "للحجز الآن", book_send: "إرسال الطلب عبر واتساب"
    },
    en: {
        logo: "Khedr <span>Elghandour</span>", nav_home: "Home", nav_about: "About",
        nav_gallery: "Gallery", nav_reviews: "Reviews", nav_contact: "Contact",
        nav_book: "Book Now", hero_tag: "Capturing Moments", hero_name: "Khedr <span>Elghandour</span>",
        hero_desc: "Professional photographer with experience across Egypt, Oman, Bahrain, Qatar, Saudi Arabia, and the UAE.",
        hero_btn1: "Book Now", hero_btn2: "Explore Gallery", cv_btn: "Curriculum Vitae (CV)",
        cv_title: "CV | Khedr Elghandour", cv_job_t: "Specialty:", cv_job: "Professional Photographer & Visual Content Creator",
        cv_exp_t: "Experience:", cv_exp: "500+ Professional Sessions & Event Coverages",
        cv_loc_t: "Countries:", cv_loc: "Egypt • UAE • Oman • Saudi Arabia • Qatar • Bahrain",
        cv_skl_t: "Skills:", cv_skl: "Weddings, Portraits, Corporate Events, Commercial Photography & High-End Retouching",
        stat_1: "Photo Sessions", stat_2: "Countries", stat_3: "Quality & Creativity", gal_sub: "My Portfolio",
        gal_title: "Selected Works", gal_more: "Load More Photos",
        rev_sub: "Client Trust", rev_title: "What Clients Say About My Work",
        add_rev_title: "Share Your Review About My Work", add_rev_btn: "Post Review Now",
        rev_1: '"Beyond imagination photography and punctual commitment, the photos look like cinematic paintings. Thank you Khedr!"',
        rev_author1: "Ahmed Al Mansoori - UAE",
        rev_2: '"Best photographer I worked with for event coverage, accurate lighting and fast delivery in high quality."',
        rev_author2: "Sara Mahmoud - Egypt",
        rev_3: '"High taste and great professionalism, I recommend Khedr Elghandour to everyone."',
        rev_author3: "Salem Al Balushi - Oman",
        foot_title: "Contact Khedr Directly", wa_eg: "WhatsApp Egypt", wa_ae: "WhatsApp UAE",
        ig: "Instagram", fb: "Facebook", share_btn: "Share Portfolio", visitors_txt: "Live Visitors:",
        copy: "All Rights Reserved © 2027 | Khedr Elghandour", dev_by: "Designed & Developed by: Hossam Hany",
        book_title: "Book Now", book_send: "Send via WhatsApp"
    },
    ru: {
        logo: "Хедр <span>Эльгандур</span>", nav_home: "Главная", nav_about: "Обо мне",
        nav_gallery: "Галерея", nav_reviews: "Отзывы", nav_contact: "Контакты",
        nav_book: "Забронировать", hero_tag: "Искусство в кадре", hero_name: "Хедр <span>Эльгандур</span>",
        hero_desc: "Профессиональный фотограф с опытом съемки в Египте, Омане, Бахрейне, Катаре, Саудовской Аравии и ОАЭ.",
        hero_btn1: "Забронировать", hero_btn2: "Смотреть работы", cv_btn: "Резюме (CV)",
        cv_title: "Резюме | Хедр Эльгандур", cv_job_t: "Специализация:", cv_job: "Профессиональный фотограф и визуальный креатор",
        cv_exp_t: "Опыт работы:", cv_exp: "Более 500 фотосессий и мероприятий",
        cv_loc_t: "География:", cv_loc: "Египет • ОАЭ • Оман • Саудовская Аравия • Катар • Бахрейн",
        cv_skl_t: "Навыки:", cv_skl: "Свадебная съемка, портреты, мероприятия, коммерческая съемка и ретушь",
        stat_1: "Фотосессий", stat_2: "Стран", stat_3: "Качество и стиль", gal_sub: "Портфолио",
        gal_title: "Избранные фото", gal_more: "Показать больше",
        rev_sub: "Доверие клиентов", rev_title: "Что клиенты говорят о моей работе",
        add_rev_title: "Оставьте свой отзыв о работе", add_rev_btn: "Опубликовать отзыв",
        rev_1: '"Фотографии превзошли все ожидания, настоящие кинокадры. Спасибо большое, Хедр!"',
        rev_author1: "Ахмед Аль-Мансури - ОАЭ",
        rev_2: '"Лучший фотограф для мероприятий, идеальный свет и быстрая отдача фото."',
        rev_author2: "Сара Махмуд - Египет",
        rev_3: '"Высокий профессионализм и отличный вкус. Рекомендую всем!"',
        rev_author3: "Салем Аль-Балуши - Оман",
        foot_title: "Связаться с Хедром", wa_eg: "WhatsApp Египет", wa_ae: "WhatsApp ОАЭ",
        ig: "Instagram", fb: "Facebook", share_btn: "Поделиться", visitors_txt: "Сейчас на сайте:",
        copy: "Все права защищены © 2027 | Хедр Эльгандур", dev_by: "Разработка сайта: Хоссам Хани",
        book_title: "Забронировать", book_send: "Отправить в WhatsApp"
    }
};
function setLang(lang) {
    const html = document.getElementById("htmlTag");
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.remove("active"));
    document.getElementById("btn-" + lang).classList.add("active");
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });
}

function startLiveFeatures() {
    const messages = [
        "تم طلب حجز جلسة تصوير من دبي ✨",
        "عميل من القاهرة يتصفح المعرض الآن 📸",
        "استفسار جديد لحجز تغطية في مسقط 🇴🇲",
        "عميل من الرياض شاهد البورتريه الآن 🇸🇦",
        "تم حجز موعد جديد في الدوحة ✨"
    ];
    let idx = 0;
    setInterval(() => {
        const toast = document.getElementById("liveToast");
        const txt = document.getElementById("liveToastText");
        if (toast && txt) {
            txt.textContent = messages[idx % messages.length];
            toast.classList.add("show");
            setTimeout(() => toast.classList.remove("show"), 4000);
            idx++;
        }
    }, 18000);

    setInterval(() => {
        const v = document.getElementById("liveVisitors");
        if (v) v.textContent = Math.floor(Math.random() * 11) + 9;
    }, 9000);
}

function addNewReview() {
    const name = document.getElementById("revName").value.trim();
    const stars = document.getElementById("revStars").value;
    const text = document.getElementById("revText").value.trim();
    if (!name || !text) { alert("من فضلك اكتب اسمك ورأيك أولاً!"); return; }

    const reviewObj = { name, stars, text };
    renderReviewCard(reviewObj);

    const saved = JSON.parse(localStorage.getItem("khedr_reviews") || "[]");
    saved.push(reviewObj);
    localStorage.setItem("khedr_reviews", JSON.stringify(saved));

    document.getElementById("revName").value = "";
    document.getElementById("revText").value = "";

    const waMsg = `تقييم جديد على موقعك من (${name}):\nالتقييم: ${stars}\nالرأي: "${text}"`;
    window.open("https://" + "wa.me/201002237492?text=" + encodeURIComponent(waMsg), "_blank");
}

function renderReviewCard(rev) {
    const grid = document.getElementById("reviewsGrid");
    const card = document.createElement("div");
    card.className = "rev-card";
    card.innerHTML = `<span class="new-badge">رأي جديد</span><div class="stars">${rev.stars}</div><p>"${rev.text}"</p><h4>${rev.name}</h4>`;
    grid.prepend(card);
}

function loadSavedReviews() {
    const saved = JSON.parse(localStorage.getItem("khedr_reviews") || "[]");
    saved.forEach(rev => renderReviewCard(rev));
}

const totalPhotos = 56;
let currentLoaded = 0, activePhotoIndex = 1;

function loadMorePhotos() {
    const grid = document.getElementById("galleryGrid");
    const nextLimit = Math.min(currentLoaded + 12, totalPhotos);
    for (let i = currentLoaded + 1; i <= nextLimit; i++) {
        const card = document.createElement("div");
        card.className = "photo-card";
        card.onclick = () => openBox(i);
        const img = document.createElement("img");
        img.src = `photo (${i}).jpg`;
        img.loading = "lazy";
        img.onerror = () => card.style.display = "none";
        card.appendChild(img);
        grid.appendChild(card);
    }
    currentLoaded = nextLimit;
    if (currentLoaded >= totalPhotos) document.getElementById("loadMoreBtn").style.display = "none";
}
loadMorePhotos();

function openBox(index) {
    activePhotoIndex = index;
    updateLightbox();
    document.getElementById("lightbox").style.display = "flex";
}

function updateLightbox() {
    document.getElementById("lightImg").src = `photo (${activePhotoIndex}).jpg`;
    document.getElementById("photoCounter").textContent = `${activePhotoIndex} / ${totalPhotos}`;
}

function changePhoto(step, e) {
    if (e) e.stopPropagation();
    activePhotoIndex += step;
    if (activePhotoIndex > totalPhotos) activePhotoIndex = 1;
    if (activePhotoIndex < 1) activePhotoIndex = totalPhotos;
    updateLightbox();
}

function closeBox() { document.getElementById("lightbox").style.display = "none"; }

document.addEventListener("keydown", (e) => {
    if (document.getElementById("lightbox").style.display === "flex") {
        if (e.key === "ArrowRight") changePhoto(1);
        if (e.key === "ArrowLeft") changePhoto(-1);
        if (e.key === "Escape") closeBox();
    }
});

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        const toast = document.getElementById("copyToast");
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    });
}

let countersStarted = false;
function revealElements() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = ((scrollTop / docHeight) * 100) + "%";

    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add("active");
    });

    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) scrollBtn.style.display = scrollTop > 400 ? "flex" : "none";

    const statsBar = document.querySelector(".stats-bar");
    if (statsBar && !countersStarted && statsBar.getBoundingClientRect().top < window.innerHeight) {
        countersStarted = true;
        document.querySelectorAll(".counter").forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const step = Math.ceil(target / 35);
            let count = 0;
            const update = () => {
                count += step;
                if (count < target) { counter.textContent = count; setTimeout(update, 30); }
                else counter.textContent = target;
            };
            update();
        });
    }
}
window.addEventListener("scroll", revealElements);

function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
function toggleMenu() { document.getElementById("navLinks").classList.toggle("active"); }
function openBooking() { document.getElementById("bookModal").style.display = "flex"; }
function closeBooking() { document.getElementById("bookModal").style.display = "none"; }
function openCV() { document.getElementById("cvModal").style.display = "flex"; }
function closeCV() { document.getElementById("cvModal").style.display = "none"; }

function openSocial(platform) {
    let url = "";
    if (platform === 'wa_eg') url = "https://" + "wa.me/" + "201002237492";
    else if (platform === 'wa_ae') url = "https://" + "wa.me/" + "971566740328";
    else if (platform === 'ig') url = "https://www." + "instagram.com" + "/khdrlgndwr/";
    else if (platform === 'fb') url = "https://www." + "facebook.com" + "/khedre.elandour";
    window.open(url, "_blank");
}

function openDevWhatsApp() {
    const msg = "أهلاً مهندس حسام هاني، أعجبني تصميم موقع خضر الغندور وأرغب في الاستفسار عن تصميم موقع خاص بي.";
    window.open("https://" + "wa.me/201091220295?text=" + encodeURIComponent(msg), "_blank");
}

function sendBooking() {
    const name = document.getElementById("cName").value || "New Client";
    const country = document.getElementById("cCountry").value;
    const phone = document.getElementById("waDest").value;
    const msg = `Hello Khedr Elghandour, I am ${name}. I would like to book a photo session in (${country}).`;
    window.open("https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank");
    closeBooking();
}

(function initNewYearTheme() {
    const now = new Date();
    const startDate = new Date("2026-12-28T00:00:00");
    const endDate = new Date("2027-01-04T00:00:00");
    const newYear2027 = new Date("2027-01-01T00:00:00");
    if (now < startDate || now >= endDate) return;

    const hat = document.getElementById("santaHat");
    if (hat) hat.style.display = "block";

    const banner = document.getElementById("nyBanner");
    if (banner) {
        banner.style.display = "block";
        const updateCountdown = () => {
            const diff = newYear2027 - new Date();
            if (diff <= 0) { banner.innerHTML = "كل سنة وأنتم طيبين 2027 🎉✨ Happy New Year 2027"; return; }
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff / 3600000) % 24);
            const m = Math.floor((diff / 60000) % 60);
            banner.innerHTML = `باقي 0${d} يوم و ${h} ساعة و ${m} دقيقة على 2027 🎉`;
        };
        updateCountdown();
        setInterval(updateCountdown, 60000);
    }

    const canvas = document.getElementById("snowCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
    window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });

    const flakes = Array.from({ length: 45 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3 + 1.5, s: Math.random() * 1 + 0.5
    }));

    function drawSnow() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(225, 29, 72, 0.35)";
        ctx.beginPath();
        for (let f of flakes) {
            ctx.moveTo(f.x, f.y);
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            f.y += f.s;
            if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        }
        ctx.fill();
        requestAnimationFrame(drawSnow);
    }
    drawSnow();
})();
