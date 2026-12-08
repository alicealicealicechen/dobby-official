/**
 * i18n core.
 *
 * Locale lives in the URL as the first segment (`/zh/...`, `/en/...`) so every
 * page stays statically generated — no middleware, no cookie sniffing.
 *
 * This dictionary holds interface chrome only. Everything a marketer edits
 * (page copy, posts, plans, FAQs) is content and comes from `content.ts` /
 * `pages.ts`, which is where Sanity's document-level translation will plug in.
 */

export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

/** BCP-47 tags for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = {
  zh: "zh-Hant",
  en: "en",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Next types route params as plain strings. `dynamicParams = false` already
 * guarantees only real locales reach a page, so this narrows without a cast.
 */
export function toLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** Prefixes a locale-less path: `path("en", "/product")` → `/en/product`. */
export function path(locale: Locale, to = "/"): string {
  return to === "/" ? `/${locale}` : `/${locale}${to}`;
}

const dictionaries = {
  zh: {
    nav: { home: "首頁", product: "產品", blog: "產品指南", careers: "人才招募", contact: "聯絡我們" },
    breadcrumb: {
      home: "首頁",
      product: "產品 / 服務",
      blog: "產品指南",
      careers: "人才招募",
      contact: "聯絡我們",
    },
    footer: {
      sitemap: "關於 Dobby AI",
      contact: "聯絡資訊",
      legal: "法律",
      privacy: "隱私權政策",
      terms: "服務條款",
    },
    blog: {
      eyebrow: "Product Guide",
      title: "產品指南",
      lede: "企業建置與導入 AI 的實用指南",
      searchPlaceholder: "搜尋文章…",
      searchLabel: "搜尋文章",
      featured: "精選文章",
      noResults: (q: string) => `找不到符合「${q}」的文章。`,
      empty: "目前還沒有文章。",
      emptyCategory: "這個分類目前還沒有文章。",
      pagination: "分頁",
      toc: "目錄",
      copyLink: "複製連結",
      copied: "已複製連結",
      shareLinkedIn: "分享至 LinkedIn",
      related: "相關文章",
      category: "分類",
      author: "作者",
      postCount: (n: number) => `共 ${n} 篇文章`,
      allPosts: "← 查看所有文章",
    },
    careers: {
      eyebrow: "我們正在徵才",
      title: "加入我們的團隊",
      lede: "隨著 Dobby AI 持續成長，我們正在尋找能一起打造品牌、壯大團隊並支援日常營運的夥伴。",
      viewMore: "查看更多",
      empty: "目前沒有開放中的職缺。",
      apply: "立即應徵",
      all: "← 查看所有職缺",
    },
    contact: {
      title: "聯絡我們",
      lede: "一起探討 Dobby 如何在您的環境中運作",
      body: "請告訴我們您的 AI 應用情境、現有基礎架構與需求。我們將協助評估技術可行性，並討論在您的環境中可以如何部署。",
      formTitle: "告訴我們您的需求",
      name: "姓名",
      namePlaceholder: "您的姓名",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "公司",
      companyPlaceholder: "您的公司名稱",
      message: "您想打造什麼？",
      environment: "請簡述您目前的環境或需求",
      submit: "送出",
      sending: "傳送中…",
      successTitle: "已收到您的訊息",
      successBody: "我們會在 1-2 個工作天內與您聯繫。",
      errorTitle: "送出失敗",
      errorBody:
        "請稍後再試,或直接寄信到 {email}。您填寫的內容已保留,可直接複製。",
      address: "地址",
    },
    notFound: {
      title: "找不到這個頁面",
      body: "您要找的頁面可能已經移動或不存在，請確認網址，或回到首頁重新開始。",
      cta: "返回首頁",
    },
    localeSwitcher: { label: "切換語言" },
  },

  en: {
    nav: { home: "Home", product: "Product", blog: "Product Guide", careers: "Careers", contact: "Contact" },
    breadcrumb: {
      home: "Home",
      product: "Product",
      blog: "Product Guide",
      careers: "Careers",
      contact: "Contact",
    },
    footer: {
      sitemap: "About Dobby AI",
      contact: "Contact",
      legal: "Legal",
      privacy: "Privacy policy",
      terms: "Terms of service",
    },
    blog: {
      eyebrow: "Dobby AI",
      title: "Product Guide",
      lede: "Practical guides to building and deploying enterprise AI",
      searchPlaceholder: "Search articles…",
      searchLabel: "Search articles",
      featured: "Featured",
      noResults: (q: string) => `No articles match “${q}”.`,
      empty: "No articles published yet.",
      emptyCategory: "No articles in this category yet.",
      pagination: "Pagination",
      toc: "Contents",
      copyLink: "Copy link",
      copied: "Link copied",
      shareLinkedIn: "Share on LinkedIn",
      related: "Related articles",
      category: "Category",
      author: "Author",
      postCount: (n: number) => `${n} article${n === 1 ? "" : "s"}`,
      allPosts: "← All articles",
    },
    careers: {
      eyebrow: "We Are Hiring",
      title: "Join Our Team",
      lede: "As Dobby AI continues to grow, we're looking for people who can help us build our brand, strengthen our team, and support our day-to-day operations.",
      viewMore: "View more",
      empty: "There are no open positions right now.",
      apply: "Apply now",
      all: "← All open positions",
    },
    contact: {
      title: "Contact us",
      lede: "Let's explore how Dobby can work in your environment.",
      body: "Tell us about your AI use case, current infrastructure, and requirements. We'll help assess the technical fit and discuss what deployment could look like in your environment.",
      formTitle: "Tell us what you need",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Your company",
      message: "What are you looking to build?",
      environment: "Tell us about your current environment or requirements",
      submit: "Send",
      sending: "Sending…",
      successTitle: "Message received",
      successBody: "We'll be in touch within 1–2 business days.",
      errorTitle: "Couldn't send",
      errorBody:
        "Please try again, or email us directly at {email}. What you wrote is still here — feel free to copy it.",
      address: "Address",
    },
    notFound: {
      title: "Page not found",
      body: "The page you're looking for may have moved or no longer exists. Check the URL, or head back to the homepage.",
      cta: "Back to home",
    },
    localeSwitcher: { label: "Switch language" },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type NavItem = { key: string; label: string; href: string };

/** Main navigation, already locale-prefixed. */
export function getNav(locale: Locale): NavItem[] {
  const { nav } = dictionaries[locale];
  return [
    { key: "home", label: nav.home, href: path(locale) },
    { key: "product", label: nav.product, href: path(locale, "/product") },
    { key: "blog", label: nav.blog, href: path(locale, "/product-guide") },
    { key: "careers", label: nav.careers, href: path(locale, "/careers") },
    { key: "contact", label: nav.contact, href: path(locale, "/contact") },
  ];
}
