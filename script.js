window.addEventListener("load", () => {
    const loader = document.getElementById("preloader");
    if (loader) {
        setTimeout(() => { loader.style.opacity = "0"; loader.style.visibility = "hidden"; }, 700);
    }
    revealElements();
    loadSavedReviews();
});

function triggerFlash() {
    const flash = document.getElementById("cameraFlash");
    if (flash) {
        flash.style.opacity = "0.95";
        setTimeout(() => { flash.style.opacity = "0"; }, 250);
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
        ig: "إنستجرام", fb: "فيسبوك", share_btn: "مشاركة الموقع", copy: "جميع الحقوق محفوظة © 2027 | خضر الغندور",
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
        ig: "Instagram", fb: "Facebook", share_btn: "Share Portfolio", copy: "All Rights Reserved © 2027 | Khedr Elghandour",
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
        ig: "Instagram", fb: "Facebook", share_btn: "Поделиться", copy: "Все права защищены © 2027 | Хедр Эльгандур",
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

function addNewReview() {
    const name = document.getElementById("revName").value.trim();
    const stars = document.getElementById("revStars").value;
    const text = document.getElementById("revText").value.trim();

    if (!name || !text) {
        alert("من فضلك اكتب اسمك ورأيك أولاً!");
        return;
    }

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
    card.innerHTML = `
        <span class="new-badge">رأي جديد</span>
        <div class="stars">${rev.stars}</div>
        <p>"${rev.text}"</p>
        <h4>${rev.name}</h4>
    `;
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
    const progress = (scrollTop / docHeight) * 100;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = progress + "%";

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

function sendBooking() {
    const name = document.getElementById("cName").value || "New Client";
    const country = document.getElementById("cCountry").value;
    const phone = document.getElementById("waDest").value;
    const msg = `Hello Khedr Elghandour, I am ${name}. I would like to book a photo session in (${country}).`;
    window.open("https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank");
    closeBooking();
}
