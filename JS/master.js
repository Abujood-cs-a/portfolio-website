// Menu Toggle
let ul = document.querySelector(".leading-page .container ul");
let i = document.querySelector(".leading-page .container i");

i.addEventListener("click", function () {
  this.classList.toggle("fa-xmark");
  if (ul.style.display === "block") {
    ul.style.display = "none";
  } else {
    ul.style.display = "block";
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    ul.style.display = "";
    i.classList.remove("fa-xmark");
  }
});

// Scroll to Top Button
let myButton = document.querySelector(".btn-up");
window.addEventListener("scroll", function () {
  if (window.scrollY >= 630) {
    myButton.style.display = "block";
  } else {
    myButton.style.display = "none";
  }
});

myButton.onclick = function () {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
};

// Settings Box Toggle
document.querySelector(".toggle-setting .fa-gear").onclick = function () {
  this.classList.toggle("fa-spin");
  document.querySelector(".setting-box").classList.toggle("open");
};

// Background Images
let leadingPage = document.querySelector(".leading-page");
let imageArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];
let backgroundOption = true;
let counter;

// Check Local Storage for Background Option
let backgroundLocalItem = window.localStorage.getItem("background_option");

if (backgroundLocalItem !== null) {
  backgroundOption = backgroundLocalItem === "yes";

  document.querySelectorAll(".random-background span").forEach((ele) => {
    ele.classList.remove("active");
  });

  if (backgroundLocalItem === "yes") {
    document.querySelector(".random-background .yes").classList.add("active");
  } else {
    document.querySelector(".random-background .no").classList.add("active");
  }
}

function randomize() {
  if (backgroundOption === true) {
    counter = setInterval(() => {
      let randomNumber = Math.floor(Math.random() * imageArray.length);
      leadingPage.style.backgroundImage = `url("img/${imageArray[randomNumber]}")`;
    }, 3000);
  }
}
randomize();

// Color Selection
let colorList = document.querySelectorAll(".colors-list li");
if (window.localStorage.getItem("color")) {
  document.documentElement.style.setProperty(
    "--main-color",
    window.localStorage.getItem("color")
  );

  colorList.forEach((ele) => {
    ele.classList.remove("active");
    if (ele.dataset.color === window.localStorage.getItem("color")) {
      ele.classList.add("active");
    }
  });
}

colorList.forEach((ele) => {
  ele.addEventListener("click", function (e) {
    colorList.forEach((ele) => {
      ele.classList.remove("active");
    });
    e.currentTarget.classList.add("active");
    window.localStorage.setItem("color", e.currentTarget.dataset.color);
    document.documentElement.style.setProperty(
      "--main-color",
      e.currentTarget.dataset.color
    );
  });
});

// Font Size Selection
let size = document.querySelector("#size");
size.onchange = function () {
  window.localStorage.setItem("size", size.value);
  document.documentElement.style.setProperty("--main-size", size.value);
};

if (window.localStorage.getItem("size")) {
  document.documentElement.style.setProperty(
    "--main-size",
    window.localStorage.getItem("size")
  );
  size.value = window.localStorage.getItem("size");
}

// Font Family Selection
let family = document.querySelector("#family");
family.onchange = function () {
  window.localStorage.setItem("family", family.value);
  document.body.style.fontFamily = family.value;
};

if (window.localStorage.getItem("family")) {
  document.body.style.fontFamily = window.localStorage.getItem("family");
  family.value = window.localStorage.getItem("family");
}

// Random Background Toggle
let randomBackground = document.querySelectorAll(".random-background span");

randomBackground.forEach((ele) => {
  ele.addEventListener("click", function (e) {
    randomBackground.forEach((e) => e.classList.remove("active"));
    this.classList.add("active");

    if (e.target.dataset.background === "yes") {
      backgroundOption = true;
      randomize();
      window.localStorage.setItem("background_option", "yes");
    } else {
      backgroundOption = false;
      clearInterval(counter);
      window.localStorage.setItem("background_option", "no");
    }
  });
});

// Skills Animation
let ourSkills = document.querySelector(".skills");

window.addEventListener("scroll", function () {
  let skillsOffsetTop = ourSkills.offsetTop;
  let skillsHeight = ourSkills.offsetHeight;
  let windowHeight = this.innerHeight;
  let windowScrolltop = this.pageYOffset;

  if (windowScrolltop >= skillsOffsetTop + skillsHeight - windowHeight) {
    let allSkills = document.querySelectorAll(".skills .container .box span");
    allSkills.forEach((skills) => {
      skills.style.width = skills.dataset.progress;
    });
  }
});

// Gallery Popup
let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach((img) => {
  img.addEventListener("click", (e) => {
    let overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    document.body.appendChild(overlay);

    let popupBox = document.createElement("div");
    popupBox.className = "popup-box";

    if (img.alt !== null && img.alt !== "") {
      let heading = document.createElement("h3");
      heading.className = "head";
      let imgText = document.createTextNode(img.alt);
      heading.appendChild(imgText);
      popupBox.appendChild(heading);
    }

    let closeBtn = document.createElement("span");
    closeBtn.className = "close-buton";
    let xText = document.createTextNode("X");
    closeBtn.appendChild(xText);
    popupBox.appendChild(closeBtn);

    let popupImg = document.createElement("img");
    popupImg.src = img.src;
    popupBox.appendChild(popupImg);

    document.body.appendChild(popupBox);
  });
});

// Close Popup
document.addEventListener("click", function (e) {
  if (e.target.className === "close-buton") {
    e.target.parentNode.remove();
    document.querySelector(".popup-overlay").remove();
  }
});

document.querySelectorAll(".leading-page a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // active
    document
      .querySelectorAll(".leading-page a")
      .forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // scroll
    document.querySelector(link.dataset.section)?.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Navigation Bullets - Fixed
let navBullets = document.querySelectorAll(".nav-bullets .bullet");

navBullets.forEach((bullet) => {
  bullet.addEventListener("click", (e) => {
    let targetSection = document.querySelector(
      "." + e.currentTarget.dataset.section
    );
    targetSection.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Reset Option
document.querySelector(".reset").onclick = function () {
  window.localStorage.removeItem("color");
  window.localStorage.removeItem("size");
  window.localStorage.removeItem("family");
  window.localStorage.removeItem("background_option");

  //  reload
  window.location.reload();
};

// Translation System
const translation = {
  en: {
    color: "Color",
    size: "Size",
    family: "Family",
    bgRandom: "Background Random",
    yes: "Yes",
    no: "No",
    language: "Language",
    logo: "Special Design",
    about: "About",
    Skills: "Skills",
    Gallery: "Gallery",
    TimeLine: "Timeline",
    Featuers: "Features",
    Testimonials: "Testimonials",
    mainTitle: "We Are <span>Creative</span> Agency",
    mainDesc:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus odit nihil ullam nesciunt quidem iste",
    SUSE: "SUSE Mono",
    Open: "Open Sans",
    Cairo: "Cairo",
    Playfair: "Playfair Display",
    Dancing: "Dancing Script",
    Finger: "Finger Paint",
    ab: "About Us",
    p: "I am a passionate Software and Web Developer with strong skills in building modern, user-friendly, and efficient applications. I enjoy solving problems through clean code and innovative solutions. My focus is on continuous learning and improving my technical abilities to deliver high-quality projects. I am eager to contribute to impactful teams and grow professionally in the software development field.",
    our: "Our Skills",
    html: "HTML",
    css: "CSS",
    js: "JavaScript",
    py: "Python",
    php: "PHP",
    MySQL: "MySQL",
    ga: "Our Gallery",
    featuers: "Our Features",
    development: "Development",
    marketing: "Marketing",
    hosting: "Hosting",
    mobile: "Mobile Development",
    cloud: "Cloud and Servers",
    seo: "SEO",
    mobileDesc:
      "We are professional marketeers, we will do anything you imagine in no time.",
    Testing: "Testing Heading",
    lorem: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga recusandae quos quas quia ex
                            dolor voluptas qui quidem accusantium quo placeat consectetur earum, voluptatum at nostrum
                            aliquid. Nobis, tempore modi!`,
    one: "Image One",
    two: "Image Two",
    three: "Image Three",
    four: "Image Four",
    five: "Image Five",
    six: "Image Six",
    seven: "Image Seven",
    eight: "Image Eight",
    nine: "Image Nine",
    ten: "Image Ten",
    testimonials: "testimonials",
    iam: `Iam very happy with the product its amazing and i recieve it very fast and the price was amazing.`,
    ahmed: "Ahmed Mosaad",
    CEO: "CEO At Company",
    Mohammad: "Mohammad Ibrahim",
    Sherief: "Sherief Ashraf",
    reset: 'reset',
    contact : 'Contact Us',
    footer: 'Created With Love By Osama Elzero',
    send: 'Send',
    input_name: "اسمك",
    input_phone: "رقم هاتفك",
    input_email: "بريدك الإلكتروني",
    input_subject: "الموضوع",
    input_name: "Your Name",
    input_phone: "Your Phone",
    input_email: "Your Email",
    input_subject: "Your Subject",
    message1: 'Message',
    en: "English",
    ar: "Arabic",
  },
  ar: {
    color: "اللون",
    size: "الحجم",
    family: "الخط",
    bgRandom: "خلفية عشوائية",
    yes: "نعم",
    no: "لا",
    language: "اللغة",
    logo: "تصميم مميز",
    about: "من نحن",
    Skills: "المهارات",
    Gallery: "المعرض",
    TimeLine: "الجدول الزمني",
    Featuers: "المميزات",
    Testimonials: "آراء العملاء",
    mainTitle: "نحن <span>وكالة</span> إبداعية",
    mainDesc: "لوريم ايبسوم نص تجريبي لعرض محتوى توضيحي للصفحة",
    SUSE: "SUSE مونو",
    Open: "أوبن سانس",
    Cairo: "كايرو",
    Playfair: "بلايفير ديسبلاي",
    Dancing: "دانسينج سكريبت",
    Finger: "فينجر بينت",
    ab: "نبذة عنا",
    p: "أنا مطوّر برمجيات وويب شغوف بمجال التكنولوجيا، أمتلك مهارات قوية في بناء تطبيقات حديثة وسهلة الاستخدام وفعّالة. أستمتع بحل المشكلات من خلال كتابة كود نظيف وإيجاد حلول مبتكرة. أركّز دائمًا على التعلّم المستمر وتطوير قدراتي التقنية لتقديم مشاريع عالية الجودة. أسعى لأن أكون جزءًا من فرق عمل مؤثرة وأن أنمو مهنيًا في مجال تطوير البرمجيات.",
    our: "مهاراتنا",
    html: "إتش تي إم إل",
    css: "سي إس إس",
    js: "جافاسكربت",
    py: "بايثون",
    php: "بي إتش بي",
    ga: "معرضنا",
    MySQL: "ماي إس كيو إل",
    featuers: "مميزاتنا",
    development: "التطوير",
    marketing: "التسويق",
    hosting: "الاستضافة",
    mobile: "تطوير التطبيقات",
    cloud: "السحابة والخوادم",
    seo: "تحسين محركات البحث",
    mobileDesc:
      "نحن متخصصون في التسويق ونقوم بتحقيق أي أفكار تخيلها في وقت قياسي.",
    // 🆕 النصوص الخاصة بالـ Testing
    Testing: "عنوان الاختبار",
    lorem: `لوريم ايبسوم نص تجريبي يستخدم في تصميم الصفحات ليعطي شكلاً افتراضياً للنصوص 
                دون الحاجة لنصوص حقيقية، ويُستخدم لمعرفة كيف سيبدو الشكل النهائي للتصميم.`,
    one: "الصورة الأولى",
    two: "الصورة الثانية",
    three: "الصورة الثالثة",
    four: "الصورة الرابعة",
    five: "الصورة الخامسة",
    six: "الصورة السادسة",
    seven: "الصورة السابعة",
    eight: "الصورة الثامنة",
    nine: "الصورة التاسعة",
    ten: "الصورة العاشرة",
    testimonials: "آراء العملاء",
    iam: `أنا سعيد جدًا بالمنتج، إنه رائع وقد وصلني بسرعة، والسعر كان ممتازًا.`,
    ahmed: "أحمد مسعد",
    CEO: "الرئيس التنفيذي في الشركة",
    Mohammad: "محمد إبراهيم",
    Sherief: "شريف أشرف",
     contact: 'اتصل بنا',
    reset: 'إعادة تعيين',
        footer: 'تم الإنشاء بمحبة بواسطة أسامة الزيرو',
    send: 'إرسال',
    input_name: "اسمك",
    input_phone: "رقم هاتفك",
    input_email: "بريدك الإلكتروني",
    input_subject: "الموضوع",
    message1: 'الرسالة',
    en: "الإنجليزية",
    ar: "العربية",
  },
};
function translatePage(lang) {
  document.querySelectorAll("[data-translate]").forEach((el) => {
    let key = el.getAttribute("data-translate");
    if (translation[lang][key]) {
      if (el.tagName.toLowerCase() === "img") {
        el.alt = translation[lang][key];
      } else if (el.tagName.toLowerCase() === "input" || el.tagName.toLowerCase() === "textarea") {
        // Handle input and textarea placeholders
        el.placeholder = translation[lang][key];
      } else if (el.classList.contains("bullet")) {
        // Special handling for navigation bullets
        el.setAttribute("data-translated-text", translation[lang][key]);
      } else {
        el.innerHTML = translation[lang][key];
      }
    }
  });
} 
// Keep your existing language switching code
let currentLang = window.localStorage.getItem("lang") || "en";
translatePage(currentLang);
document.getElementById("current-lang").textContent =
  translation[currentLang][currentLang];
document.dir = currentLang === "ar" ? "rtl" : "ltr";

document.getElementById("lang-btn").onclick = function () {
  currentLang = currentLang === "en" ? "ar" : "en";
  window.localStorage.setItem("lang", currentLang);
  translatePage(currentLang);
  document.getElementById("current-lang").textContent =
    translation[currentLang][currentLang];
  document.dir = currentLang === "ar" ? "rtl" : "ltr";
};