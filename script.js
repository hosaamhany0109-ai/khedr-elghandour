window.addEventListener("load", () => {
    const loader = document.getElementById("preloader");
    if (loader) {
        setTimeout(() => { loader.style.opacity = "0"; loader.style.visibility = "hidden"; }, 800);
    }
    revealElements();
});

const translations = {
    ar: {
        logo: "خضر <span>الغندور</span>", nav_home: "الرئيسية", nav_about: "من أنا",
        nav_gallery: "المعرض", nav_reviews: "آراء العملاء", nav_contact: "تواصل معي",
        nav_book: "احجز جلسة", hero_tag: "عدسة توثق اللحظة", hero_name: "خضر <span>الغندور</span>",
        hero_desc: "مصور فوتوغرافي محترف بخبرة ميدانية في توثيق أرقى الفعاليات والجلسات بين مصر، عُمان، البحرين، قطر، السعودية، والإمارات.",
        hero_btn1: "احجز جلستك الآن", hero_btn2: "تصفح المعرض", stat_1: "جلسة تصوير",
        stat_2: "دول عربية", stat_3: "جودة واحترافية", gal_sub: "أعمالي الفوتوغرافية",
        gal_title: "معرض الصور المختارة", gal_more: "عرض المزيد من الصور",
        rev_sub: "ثقة عملائنا", rev_title: "ماذا يقول العملاء عن عدستي؟",
        rev_1: '"تصوير فوق الخيال والتزام تام بالمواعيد، الصور طلعت كأنها لوحات سينمائية. شكراً أستاذ خضر!"',
        rev_author1: "أحمد المنصوري - الإمارات",
        rev_2: '"أفضل مصور تعاملت معاه في تغطية الفعاليات، دقة في الإضاءة وسرعة في تسليم الصور بجودة عالية."',
        rev_author2: "سارة محمود - مصر",
        rev_3: '"ذوق رفيع واحترافية عالية في التعامل، انصح أي شخص يبحث عن التميز بالتعامل مع خضر الغندور."',
        rev_author3: "سالم البلوشي - سلطنة عُمان",
        foot_title: "تواصل مع خضر الغندور مباشرة", wa_eg: "واتساب مصر", wa_ae: "واتساب الإمارات",
        ig: "إنستجرام", fb: "فيسبوك", copy: "جميع الحقوق محفوظة © 2027 | خضر الغندور",
        book_title: "حجز جلسة تصوير", book_send: "إرسال الطلب عبر واتساب"
    },
    en: {
        logo: "Khedr <span>Elghandour</span>", nav_home: "Home", nav_about: "About",
        nav_gallery: "Gallery", nav_reviews: "Reviews", nav_contact: "Contact",
        nav_book: "Book Session", hero_tag: "Capturing Moments", hero_name: "Khedr <span>Elghandour</span>",
        hero_desc: "Professional photographer with experience across Egypt, Oman, Bahrain, Qatar, Saudi Arabia, and the UAE.",
        hero_btn1: "Book Your Session", hero_btn2: "Explore Gallery", stat_1: "Photo Sessions",
        stat_2: "Countries", stat_3: "Quality & Creativity", gal_sub: "My Portfolio",
        gal_title: "Selected Works", gal_more: "Load More Photos",
        rev_sub: "Client Trust", rev_title: "Client Testimonials",
        rev_1: '"Beyond imagination photography and punctual commitment, the photos look like cinematic paintings. Thank you Khedr!"',
        rev_author1: "Ahmed Al Mansoori - UAE",
        rev_2: '"Best photographer I worked with for event coverage, accurate lighting and fast delivery in high quality."',
        rev_author2: "Sara Mahmoud - Egypt",
        rev_3: '"High taste and great professionalism, I recommend Khedr Elghandour to everyone."',
        rev_author3: "Salem Al Balushi - Oman",
        foot_title: "Contact Khedr Directly", wa_eg: "WhatsApp Egypt", wa_ae: "WhatsApp UAE",
        ig: "Instagram", fb: "Facebook", copy: "All Rights Reserved © 2027 | Khedr Elghandour",
        book_title: "Book a Session", book_send: "Send via WhatsApp"
    },
    ru: {
        logo: "Хедр <span>Эльгандур</span>", nav_home: "Главная", nav_about: "Обо мне",
        nav_gallery: "Галерея", nav_reviews: "Отзывы", nav_contact: "Контакты",
        nav_book: "Забронировать", hero_tag: "Искусство в кадре", hero_name: "Хедр <span>Эльгандур</span>",
        hero_desc: "Профессиональный фотограф с опытом съемки в Египте, Омане, Бахрейне, Катаре, Саудовской Аравии и ОАЭ.",
        hero_btn1: "Заказать фотосессию", hero_btn2: "Смотреть работы", stat_1: "Фотосессий",
        stat_2: "Стран", stat_3: "Качество и стиль", gal_sub: "Портфолио",
        gal_title: "Избранные фото", gal_more: "Показать больше",
        rev_sub: "Доверие клиентов", rev_title: "Отзывы клиентов",
        rev_1: '"Фотографии превзошли все ожидания, настоящие кинокадры. Спасибо большое, Хедр!"',
        rev_author1: "Ахмед Аль-Мансури - ОАЭ",
        rev_2: '"Лучший фотограф для мероприятий, идеальный свет и быстрая отдача фото."',
        rev_author2: "Сара Махмуд - Египет",
        rev_3: '"Высокий профессионализм и отличный вкус. Рекомендую всем!"',
        rev_author3: "Салем Аль-Балуши - Оман",
        foot_title: "Связаться с Хедром", wa_eg: "WhatsApp Египет", wa_ae: "WhatsApp ОАЭ",
        ig: "Instagram", fb: "Facebook", copy: "Все права защищены © 2027 | Хедр Эльгандур",
        book_title: "Бронирование", book_send: "Отправить в WhatsApp"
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

const totalPhotos = 50;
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

function copyPhone(number) {
    navigator.clipboard.writeText(number).then(() => {
        const toast = document.getElementById("copyToast");
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    });
}

let countersStarted = false;
function revealElements() {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add("active");
    });
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) scrollBtn.style.display = window.scrollY > 400 ? "flex" : "none";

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
