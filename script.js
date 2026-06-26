const translations = {
  zh: {
    languageButton: "English",
    eyebrow: "個人電子名片",
    name: "William",
    role: "前端開發者 / 數位創作者",
    bio: "我專注於建立清楚、快速且易於使用的網頁體驗，喜歡把想法變成穩定、漂亮、能真正被使用的作品。",
    email: "寄信給我",
    phone: "聯絡電話",
    locationLabel: "所在地",
    locationValue: "台灣 Taipei",
    workLabel: "專長",
    workValue: "HTML / CSS / JavaScript",
    statusLabel: "狀態",
    statusValue: "開放合作",
    aboutTitle: "關於我",
    aboutText: "我重視細節、速度與使用者感受。無論是個人品牌頁、活動頁或小型工具，我都希望介面簡潔、資訊清楚，並且在不同裝置上都有舒服的閱讀體驗。",
    skillsTitle: "技能",
    skillOne: "響應式設計",
    skillTwo: "互動介面",
    skillThree: "品牌網站",
    skillFour: "原生 JavaScript"
  },
  en: {
    languageButton: "中文",
    eyebrow: "Personal Digital Card",
    name: "William",
    role: "Frontend Developer / Digital Creator",
    bio: "I build clear, fast, and easy-to-use web experiences, turning ideas into polished products that feel stable and useful.",
    email: "Email Me",
    phone: "Call Me",
    locationLabel: "Location",
    locationValue: "Taipei, Taiwan",
    workLabel: "Focus",
    workValue: "HTML / CSS / JavaScript",
    statusLabel: "Status",
    statusValue: "Open to Collaborate",
    aboutTitle: "About",
    aboutText: "I care about detail, speed, and how people feel when using a page. For personal sites, campaign pages, or small tools, I aim for clean interfaces, clear information, and comfortable reading on every device.",
    skillsTitle: "Skills",
    skillOne: "Responsive Design",
    skillTwo: "Interactive UI",
    skillThree: "Brand Websites",
    skillFour: "Vanilla JavaScript"
  }
};

let currentLanguage = "zh";

const languageButton = document.querySelector("[data-lang-toggle]");
const translatableElements = document.querySelectorAll("[data-i18n]");
const themeButtons = document.querySelectorAll("[data-theme-choice]");

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";

  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;

  themeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.themeChoice === theme);
  });
}

languageButton.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeChoice);
  });
});

applyLanguage(currentLanguage);
