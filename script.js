const translations = {
    ar: {
        logo: "خضر <span>الغندور</span>",
        nav_home: "الرئيسية",
        nav_about: "من أنا",
        nav_gallery: "المعرض",
        nav_contact: "تواصل معي",
        nav_book: "احجز جلسة",
        hero_tag: "عدسة توثق اللحظة",
        hero_name: "خضر <span>الغندور</span>",
        hero_desc: "مصور فوتوغرافي محترف بخبرة ميدانية في توثيق أرقى الفعاليات والجلسات بين مصر، عُمان، البحرين، قطر، السعودية، والإمارات.",
        hero_btn1: "احجز جلستك الآن",
        hero_btn2: "تصفح المعرض",
        stat_1: "جلسة تصوير",
        stat_2: "دول عربية",
        stat_3: "جودة واحترافية",
        gal_sub: "أعمالي الفوتوغرافية",
        gal_title: "معرض الصور المختارة",
        gal_more: "عرض المزيد من الصور",
        foot_title: "تواصل مع خضر الغندور مباشرة",
        wa_eg: "واتساب مصر",
        wa_ae: "واتساب الإمارات",
        ig: "إنستجرام",
        fb: "فيسبوك",
        copy: "جميع الحقوق محفوظة © 2027 | خضر الغندور",
        book_title: "حجز جلسة تصوير",
        book_send: "إرسال الطلب عبر واتساب"
    },
    en: {
        logo: "Khedr <span>Elghandour</span>",
        nav_home: "Home",
        nav_about: "About",
        nav_gallery: "Gallery",
        nav_contact: "Contact",
        nav_book: "Book Session",
        hero_tag: "Capturing Moments with Luxury",
        hero_name: "Khedr <span>Elghandour</span>",
        hero_desc: "Professional photographer with international experience across Egypt, Oman, Bahrain, Qatar, Saudi Arabia, and the UAE.",
        hero_btn1: "Book Your Session",
        hero_btn2: "Explore Gallery",
        stat_1: "Photo Sessions",
        stat_2: "Countries",
        stat_3: "Quality & Creativity",
        gal_sub: "My Portfolio",
        gal_title: "Selected Photography Works",
        gal_more: "Load More Photos",
        foot_title: "Contact Khedr Elghandour Directly",
        wa_eg: "WhatsApp Egypt",
        wa_ae: "WhatsApp UAE",
        ig: "Instagram",
        fb: "Facebook",
        copy: "All Rights Reserved © 2027 | Khedr Elghandour",
        book_title: "Book a Photo Session",
        book_send: "Send Request via WhatsApp"
    },
    ru: {
        logo: "Хедр <span>Эльгандур</span>",
        nav_home: "Главная",
        nav_about: "Обо мне",
        nav_gallery: "Галерея",
        nav_contact: "Контакты",
        nav_book: "Забронировать",
        hero_tag: "Объектив, запечатлевающий мгновения",
        hero_name: "Хедр <span>Эльгандур</span>",
        hero_desc: "Профессиональный фотограф с опытом съемки мероприятий и фотосессий в Египте, Омане, Бахрейне, Катаре, Саудовской Аравии и ОАЭ.",
        hero_btn1: "Заказать фотосессию",
        hero_btn2: "Смотреть работы",
        stat_1: "Фотосессий",
        stat_2: "Стран",
        stat_3: "Качество и стиль",
        gal_sub: "Портфолио",
        gal_title: "Избранные фотографии",
        gal_more: "Показать больше фото",
        foot_title: "Связаться с Хедром Эльгандуром",
        wa_eg: "WhatsApp Египет",
        wa_ae: "WhatsApp ОАЭ",
        ig: "Instagram",
        fb: "Facebook",
        copy: "Все права защищены © 2027 | Хедр Эльгандур",
        book_title: "Бронирование фотосессии",
        book_send: "Отправить в WhatsApp"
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
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}

const totalPhotos = 50;
let currentLoaded = 0;
const batchSize = 12;

function loadMorePhotos() {
    const grid = document.getElementById("galleryGrid");
    const nextLimit = Math.min(currentLoaded + batchSize, totalPhotos);

    for (let i = currentLoaded + 1; i <= nextLimit; i++) {
        const card = document.createElement("div");
        card.className = "photo-card";
        const imgName = `photo (${i}).jpg`;
        card.onclick = () => openBox(imgName);

        const img = document.createElement("img");
        img.src = imgName;
        img.alt = `Khedr Elghandour ${i}`;
        img.loading = "lazy";
        img.onerror = function() {
            card.style.display = "none";
        };

        card.appendChild(img);
        grid.appendChild(card);
    }

    currentLoaded = nextLimit;
    if (currentLoaded >= totalPhotos) {
        document.getElementById("loadMoreBtn").style.display = "none";
    }
}

loadMorePhotos();

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

function openBox(src) {
    document.getElementById("lightImg").src = src;
    document.getElementById("lightbox").style.display = "flex";
}

function closeBox() {
    document.getElementById("lightbox").style.display = "none";
}

function openBooking() {
    document.getElementById("bookModal").style.display = "flex";
}

function closeBooking() {
    document.getElementById("bookModal").style.display = "none";
}

function openSocial(platform) {
    let url = "";
    if (platform === 'wa_eg') {
        url = "https://" + "wa.me/" + "201002237492";
    } else if (platform === 'wa_ae') {
        url = "https://" + "wa.me/" + "971566740328";
    } else if (platform === 'ig') {
        url = "https://www." + "instagram.com" + "/" + "khdrlgndwr" + "/";
    } else if (platform === 'fb') {
        url = "https://www." + "facebook.com" + "/" + "khedre.elandour";
    }
    window.open(url, "_blank");
}

function sendBooking() {
    const name = document.getElementById("cName").value || "New Client";
    const country = document.getElementById("cCountry").value;
    const phone = document.getElementById("waDest").value;
    const msg = `Hello Khedr Elghandour, I am ${name}. I would like to book a photo session in (${country}).`;
    const fullUrl = "https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(fullUrl, "_blank");
    closeBooking();
}
