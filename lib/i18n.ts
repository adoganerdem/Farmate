// Internationalization for Farmate.
//
// Every user-facing string is either a `Localized` value (in the crop data) or
// a key in the `UI` dictionary below. Adding a language = adding one more key to
// `Localized` and one more entry to `UI`. Pilot ships English + Turkish.

import type { IncentiveKind } from "./types";

export type Lang = "en" | "tr";
export const LANGS: Lang[] = ["en", "tr"];
export const DEFAULT_LANG: Lang = "tr";

/** A string available in every supported language. */
export type Localized = Record<Lang, string>;

/** Pick the string for the active language (falls back to English). */
export function t(value: Localized, lang: Lang): string {
  return value[lang] ?? value.en;
}

interface UIStrings {
  greetingHi: string;
  greetingGo: string;
  streak: (day: number) => string;
  /** Label on the language button = the language you'd switch TO. */
  langSwitchTo: string;

  nav: Record<"home" | "guide" | "plan" | "grants" | "farm", string>;
  comingSoon: string;

  homePick: string;
  homeBanner: (crop: string, region: string) => string;
  alertBadge: string;
  alertSourceCta: string;
  heroStartTitle: string;
  heroStartBody: string;
  heroStartCta: string;
  heroActiveTitle: string;
  heroActiveGoal: (goal: string, start: string, unit: string) => string;
  heroActiveProgress: (done: number, total: number) => string;
  heroActiveCta: string;

  guideSuffix: string;
  guideCalendarTitle: string;
  guideCalendarYear: (year: number) => string;
  youAreHere: string;
  calendarOffSeason: string;
  guideSoilTitle: string;
  guideSoilCheck: string;
  guideLandTitle: string;
  guideLandCheck: string;
  sourcePrefix: string;

  planTitle: string;
  planTabSetup: string;
  planTabProgram: string;
  planTabBudget: string;
  planTabDecisions: string;
  planNeedCalc: string;
  decisionsIntro: string;
  decIncluded: string;
  decYieldShort: string;
  decSummaryTitle: (unit: string) => string;
  decExtraCost: string;
  decYieldEffect: string;
  decProfitRange: string;
  decDisclaimer: string;
  planIntro: string;
  planIncomeLabel: string;
  planPerMonth: string;
  planPriceLabel: (crop: string) => string;
  planHint: (currency: string, min: string, max: string, yieldUnit: string) => string;
  planCalc: string;
  planResultTitle: string;
  planTough: string;
  planAvg: string;
  planGood: string;
  planToughNote: string;
  planAvgNote: (region: string) => string;
  planGoodNote: string;
  planNotViable: string;
  planUnits: (n: string, unit: string) => string;

  capitalLabel: string;
  programTitle: string;
  programFundable: (own: string, withLoan: string, loan: string, unit: string) => string;
  programRentWarn: (currency: string, rent: string, loss: string, unit: string) => string;
  programRentOk: (currency: string, margin: string, unit: string) => string;
  programLadderTitle: string;
  programPhases: (
    start: string,
    target: string,
    unit: string
  ) => { tag: string; title: string; body: string }[];
  programTimeline: string;
  programFundWith: string;

  budgetTitle: (unit: string) => string;
  budgetIntro: string;
  budgetEstHead: string;
  budgetActHead: string;
  budgetCostLabel: string;
  budgetActualLabel: string;
  budgetRemainingLabel: string;
  budgetRevenueLabel: string;
  budgetProfitLabel: string;
  budgetReference: (currency: string, amount: string, unit: string) => string;
  budgetReset: string;

  fundingTitle: string;
  fundingBody: (loan: string, cap: string, n: string, unit: string) => string;
  fundingHint: string;
  fundingCta: string;

  grantsTitle: string;
  grantsIntro: (crop: string, region: string) => string;
  grantsKind: Record<IncentiveKind, string>;
  grantsSponsored: string;
  grantsLearnMore: string;
  grantsFooter: string;

  farmTitle: string;
  progress: (done: number, total: number) => string;
  farmBadgeTitle: string;
  farmBadgeBody: string;

  obTitle: string;
  obIntro: string;
  obSteps: { icon: string; text: string }[];
  obCta: string;
  obLegal: string;

  legalLink: string;
  legalTitle: string;
  legalPoints: string[];
  legalNote: string;
  legalClose: string;
}

export const UI: Record<Lang, UIStrings> = {
  en: {
    greetingHi: "Welcome, new farmer!",
    greetingGo: "Let's grow something 🌱",
    streak: (day) => `🔥 Day ${day}`,
    langSwitchTo: "TR",

    nav: { home: "Home", guide: "Guide", plan: "Plan", grants: "Grants", farm: "My Farm" },
    comingSoon: "Coming soon",

    homePick: "🗺️ Pick your crop",
    homeBanner: (crop, region) =>
      `You picked ${crop} in ${region} — one of the best ${crop.toLowerCase()}-growing spots in the world. Tap the Guide tab to learn the basics.`,
    alertBadge: "Heads up",
    alertSourceCta: "Official live updates →",
    heroStartTitle: "🌱 Start your farm project",
    heroStartBody: "Turn an income goal into a realistic, funded, step-by-step plan.",
    heroStartCta: "Build my plan →",
    heroActiveTitle: "🌱 Your farm project",
    heroActiveGoal: (goal, start, unit) =>
      `Goal ${goal}/mo · starting scale ~${start} ${unit}`,
    heroActiveProgress: (done, total) => `First steps: ${done}/${total} done`,
    heroActiveCta: "Continue your project →",

    guideSuffix: "— the basics",
    guideCalendarTitle: "🗓️ Season calendar",
    guideCalendarYear: (year) => `🗓️ Season program — ${year}`,
    youAreHere: "👉 You're here now",
    calendarOffSeason: "Off-season right now — a good time to plan and get funding ready.",
    guideSoilTitle: "🌍 Land & soil",
    guideSoilCheck: "Check your land on Web Soil Survey →",
    guideLandTitle: "🏞️ Finding land",
    guideLandCheck: "Beginning-farmer programs →",
    sourcePrefix: "Based on ",

    planTitle: "💰 My Plan",
    planTabSetup: "🎯 Setup",
    planTabProgram: "📊 Program",
    planTabBudget: "🧾 Budget",
    planTabDecisions: "🧪 Decisions",
    planNeedCalc:
      "Set your goal and capital in Setup, then Calculate to see your program.",
    decisionsIntro:
      "Explore trade-offs: each choice has a cost and an estimated effect on yield.",
    decIncluded: "included",
    decYieldShort: "yield",
    decSummaryTitle: (unit) => `Your choices, per ${unit}`,
    decExtraCost: "Extra cost",
    decYieldEffect: "Yield effect",
    decProfitRange: "Est. profit range",
    decDisclaimer:
      "Illustrative estimates to compare options — not a promise. Real effects depend on your soil, weather, and management.",
    planIntro:
      "🎯 Tell us your goal, we'll estimate how much land you'd need. These are *ballpark ranges*, not a promise — real results depend on your soil, weather, and management.",
    planIncomeLabel: "Target monthly income",
    planPerMonth: "/ mo",
    planPriceLabel: (crop) => `Expected ${crop.toLowerCase()} price`,
    planHint: (currency, min, max, yieldUnit) =>
      `Prices here range ${currency}${min}–${currency}${max}/${yieldUnit}. Slide to test scenarios, and check today's local price before deciding.`,
    planCalc: "Calculate my scope →",
    planResultTitle: "📊 What this could take",
    planTough: "🌧️ Tough season",
    planAvg: "🌤️ Average season",
    planGood: "☀️ Good season",
    planToughNote: "Lower yield, lower price",
    planAvgNote: (region) => `Typical ${region} yield & your price`,
    planGoodNote: "Higher yield, higher price",
    planNotViable: "Not viable at this price",
    planUnits: (n, unit) => `${n} ${unit}`,

    capitalLabel: "Capital I have to start",
    programTitle: "🚜 Your realistic start",
    programFundable: (own, withLoan, loan, unit) =>
      `With this you can fund operating costs for about ${own} ${unit} on land you own or borrow — around ${withLoan} ${unit} if you add a ${loan}.`,
    programRentWarn: (currency, rent, loss, unit) =>
      `⚠️ Careful: cash rent runs about ${currency}${rent}/${unit}. At today's thin margins, cash-renting can LOSE around ${currency}${loss}/${unit} — so start on family/owned land or favorable terms, not full-price rent.`,
    programRentOk: (currency, margin, unit) =>
      `Even cash-renting leaves about ${currency}${margin}/${unit} at these numbers — but keep a cushion.`,
    programLadderTitle: "Your path to the goal",
    programPhases: (start, target, unit) => [
      {
        tag: "Phase 0",
        title: "Foundation (now)",
        body: "Learn the basics, get a soil test, secure a small piece of land you can actually fund, apply for a starter loan, and write your budget. Goal: get one crop in the ground.",
      },
      {
        tag: "Phase 1",
        title: "First harvest (year 1)",
        body: `Grow your first ~${start} ${unit}. Fill in the Actual column as you spend to learn your real costs and yields. Goal: prove you can do it — break even or a small profit.`,
      },
      {
        tag: "Phase 2",
        title: "Build (years 2–4)",
        body: "Reinvest your profit, build a credit history, and move from a starter loan to bigger ownership loans. Expand step by step.",
      },
      {
        tag: "Phase 3",
        title: "Scale to the goal (year 5+)",
        body: `Reach roughly ${target} ${unit} — the scale your income goal needs. Owning land or diversifying can help you hit it with less.`,
      },
    ],
    programTimeline:
      "Realistically a 5–10 year climb, not months — but most people never even see this map. You do.",
    programFundWith: "Fund your first phases with:",

    budgetTitle: (unit) => `🧾 Budget per ${unit}`,
    budgetIntro:
      "Editable starting estimates — fill in Actual as you spend to track against plan. Land rent starts at 0 because it varies a lot.",
    budgetEstHead: "Est.",
    budgetActHead: "Actual",
    budgetCostLabel: "Total estimate",
    budgetActualLabel: "Actual so far",
    budgetRemainingLabel: "Remaining budget",
    budgetRevenueLabel: "Revenue (avg yield × price)",
    budgetProfitLabel: "Profit",
    budgetReference: (currency, amount, unit) =>
      `Iowa State's estimate, for comparison: ~${currency}${amount}/${unit} (excludes land).`,
    budgetReset: "↺ Reset to defaults",

    fundingTitle: "💵 Funding your start",
    fundingBody: (loan, cap, n, unit) =>
      `At your current budget, a ${cap} ${loan} could cover the operating costs for about ${n} ${unit}.`,
    fundingHint:
      "Cost-share and grants can lower that per-acre cost; ownership loans help you buy the land itself.",
    fundingCta: "See all funding →",

    grantsTitle: "🏦 Money & grants",
    grantsIntro: (crop, region) =>
      `Funding you may qualify for as a ${region} ${crop.toLowerCase()} beginner. Loans, grants, and cost-share from official programs — matched to your situation, not a generic list.`,
    grantsKind: {
      loan: "Loan",
      grant: "Grant",
      "cost-share": "Cost-share",
      "tax-credit": "Tax credit",
      insurance: "Insurance",
    },
    grantsSponsored: "Sponsored",
    grantsLearnMore: "Learn more →",
    grantsFooter:
      "Programs, amounts, and eligibility change — always confirm the current terms on the official page. Educational only, not financial advice.",

    farmTitle: "🌱 My Farm",
    progress: (done, total) => `${done} of ${total} steps done`,
    farmBadgeTitle: "🏅 First steps complete!",
    farmBadgeBody: "You finished every starting task. You're ready to get growing — nice work!",
    obTitle: "👋 Welcome to Farmate",
    obIntro:
      "Your friendly guide from zero to your first harvest — no experience needed. Here's the app in 20 seconds:",
    obSteps: [
      { icon: "🏠", text: "Home — pick your crop and see this season's alerts" },
      { icon: "📖", text: "Guide — the basics, a live season program, and soil" },
      { icon: "💰", text: "Plan — turn an income goal into a realistic, funded plan" },
      { icon: "🏦", text: "Grants — real government loans & grants you may qualify for" },
      { icon: "🌾", text: "My Farm — your first-steps checklist" },
    ],
    obCta: "Let's grow 🌱",
    obLegal: "An educational tool — not financial or professional advice.",
    legalLink: "⚖️ Legal & disclaimer",
    legalTitle: "Legal & Disclaimer",
    legalPoints: [
      "Farmate is an educational tool — not financial, investment, legal, tax, or agronomic advice.",
      "All figures are estimates and ranges, never promises. Real results depend on many factors and are not guaranteed.",
      "Verify current information with official sources and licensed professionals before making any decision.",
      "For any pesticide, chemical, or safety step, follow the product label and local regulations — do not rely on the app.",
      "The app is provided “as is”, without warranties. To the fullest extent permitted by law, we are not liable for any losses from its use.",
    ],
    legalNote: "This is general information, not legal advice.",
    legalClose: "Got it",
  },

  tr: {
    greetingHi: "Hoş geldin, yeni çiftçi!",
    greetingGo: "Hadi bir şeyler yetiştirelim 🌱",
    streak: (day) => `🔥 ${day}. Gün`,
    langSwitchTo: "EN",

    nav: { home: "Ana Sayfa", guide: "Rehber", plan: "Plan", grants: "Destekler", farm: "Çiftliğim" },
    comingSoon: "Yakında",

    homePick: "🗺️ Ürününü seç",
    homeBanner: (crop, region) =>
      `${region}'da ${crop.toLowerCase()} seçtin — dünyanın en iyi ${crop.toLowerCase()} yetiştirme bölgelerinden biri. Temelleri öğrenmek için Rehber sekmesine dokun.`,
    alertBadge: "Dikkat",
    alertSourceCta: "Resmî canlı bilgi →",
    heroStartTitle: "🌱 Çiftlik projene başla",
    heroStartBody: "Gelir hedefini gerçekçi, finanse edilmiş, adım adım bir plana çevirelim.",
    heroStartCta: "Planımı oluştur →",
    heroActiveTitle: "🌱 Çiftlik projen",
    heroActiveGoal: (goal, start, unit) =>
      `Hedef ${goal}/ay · başlangıç ölçeği ~${start} ${unit}`,
    heroActiveProgress: (done, total) => `İlk adımlar: ${done}/${total} tamam`,
    heroActiveCta: "Projene devam et →",

    guideSuffix: "— temeller",
    guideCalendarTitle: "🗓️ Sezon takvimi",
    guideCalendarYear: (year) => `🗓️ Sezon programı — ${year}`,
    youAreHere: "👉 Şu an buradasın",
    calendarOffSeason: "Şu an sezon dışı — planlama ve finansman hazırlığı için iyi bir zaman.",
    guideSoilTitle: "🌍 Arazi ve toprak",
    guideSoilCheck: "Arazini Web Soil Survey'de kontrol et →",
    guideLandTitle: "🏞️ Arazi bulmak",
    guideLandCheck: "Başlangıç çiftçisi programları →",
    sourcePrefix: "Kaynak: ",

    planTitle: "💰 Planım",
    planTabSetup: "🎯 Kurulum",
    planTabProgram: "📊 Program",
    planTabBudget: "🧾 Bütçe",
    planTabDecisions: "🧪 Kararlar",
    planNeedCalc:
      "Kurulum'da hedef ve sermayeni gir, sonra Hesapla'ya bas — programın burada çıkacak.",
    decisionsIntro:
      "Ödünleşimleri keşfet: her seçimin bir maliyeti ve verime tahmini bir etkisi var.",
    decIncluded: "dahil",
    decYieldShort: "verim",
    decSummaryTitle: (unit) => `${unit} başına seçimlerin`,
    decExtraCost: "Ek maliyet",
    decYieldEffect: "Verim etkisi",
    decProfitRange: "Tahmini kâr aralığı",
    decDisclaimer:
      "Seçenekleri karşılaştırmak için örnek tahminler — bir vaat değil. Gerçek etkiler toprağına, havaya ve yönetimine bağlıdır.",
    planIntro:
      "🎯 Hedefini söyle, ne kadar araziye ihtiyacın olacağını tahmin edelim. Bunlar *kabaca aralıklardır*, bir söz değil — gerçek sonuç toprağına, havaya ve yönetimine bağlıdır.",
    planIncomeLabel: "Hedef aylık gelir",
    planPerMonth: "/ ay",
    planPriceLabel: (crop) => `Beklenen ${crop.toLowerCase()} fiyatı`,
    planHint: (currency, min, max, yieldUnit) =>
      `Buradaki fiyatlar ${currency}${min}–${currency}${max}/${yieldUnit} aralığında. Senaryoları denemek için kaydır ve karar vermeden önce güncel yerel fiyata bak.`,
    planCalc: "Ölçeğimi hesapla →",
    planResultTitle: "📊 Bu ne kadar tutar",
    planTough: "🌧️ Zor sezon",
    planAvg: "🌤️ Ortalama sezon",
    planGood: "☀️ İyi sezon",
    planToughNote: "Düşük verim, düşük fiyat",
    planAvgNote: (region) => `Tipik ${region} verimi ve senin fiyatın`,
    planGoodNote: "Yüksek verim, yüksek fiyat",
    planNotViable: "Bu fiyatta mümkün değil",
    planUnits: (n, unit) => `${n} ${unit}`,

    capitalLabel: "Başlangıç için elimdeki sermaye",
    programTitle: "🚜 Gerçekçi başlangıç",
    programFundable: (own, withLoan, loan, unit) =>
      `Bununla, kendi ya da ödünç toprakta yaklaşık ${own} ${unit} için işletme masrafını karşılayabilirsin — bir ${loan} eklersen ~${withLoan} ${unit} olur.`,
    programRentWarn: (currency, rent, loss, unit) =>
      `⚠️ Dikkat: nakit kira ~${currency}${rent}/${unit} civarı. Bugünkü ince marjlarda tam kira ödeyip ekmek ${unit} başına ~${currency}${loss} ZARAR ettirebilir — yani aile/kendi arazinle ya da uygun koşullu toprakla başla, tam fiyat kira değil.`,
    programRentOk: (currency, margin, unit) =>
      `Bu rakamlarda tam kira ödesen bile ${unit} başına ~${currency}${margin} kalıyor — yine de yastığını koru.`,
    programLadderTitle: "Hedefe giden yol",
    programPhases: (start, target, unit) => [
      {
        tag: "Faz 0",
        title: "Temel (şimdi)",
        body: "Temelleri öğren, toprak testi yaptır, gerçekten fonlayabileceğin küçük bir arazi ayarla, başlangıç kredisine başvur ve bütçeni yaz. Hedef: tek bir mahsulü toprağa sokmak.",
      },
      {
        tag: "Faz 1",
        title: "İlk hasat (1. yıl)",
        body: `İlk sezon ~${start} ${unit} ek. Harcadıkça 'Gerçek' sütununu doldurup gerçek maliyet ve verimini öğren. Hedef: yapabildiğini kanıtlamak — başabaş ya da küçük kâr.`,
      },
      {
        tag: "Faz 2",
        title: "İnşa (2–4. yıl)",
        body: "Kârı geri yatır, kredi geçmişi oluştur ve başlangıç kredisinden daha büyük arazi kredilerine geç. Adım adım büyü.",
      },
      {
        tag: "Faz 3",
        title: "Hedefe ölçekle (5. yıl+)",
        body: `Yaklaşık ${target} ${unit} seviyesine ulaş — gelir hedefinin gerektirdiği ölçek. Kendi araziine sahip olmak ya da çeşitlendirmek, buna daha azıyla ulaşmanı sağlar.`,
      },
    ],
    programTimeline:
      "Gerçekçi olarak 5–10 yıllık bir tırmanış, birkaç ay değil — ama çoğu insan bu haritayı hiç göremiyor. Sen görüyorsun.",
    programFundWith: "İlk fazları şunlarla finanse et:",

    budgetTitle: (unit) => `🧾 ${unit.charAt(0).toLocaleUpperCase("tr-TR") + unit.slice(1)} başına bütçe`,
    budgetIntro:
      "Düzenlenebilir başlangıç tahminleri — harcadıkça 'Gerçek' sütununu doldurarak planı takip et. Arazi kirası çok değiştiği için 0'dan başlar.",
    budgetEstHead: "Tahmin",
    budgetActHead: "Gerçek",
    budgetCostLabel: "Toplam tahmin",
    budgetActualLabel: "Şu ana kadar (gerçek)",
    budgetRemainingLabel: "Kalan bütçe",
    budgetRevenueLabel: "Gelir (ort. verim × fiyat)",
    budgetProfitLabel: "Kâr",
    budgetReference: (currency, amount, unit) =>
      `Karşılaştırma için Iowa State tahmini: ~${currency}${amount}/${unit} (arazi hariç).`,
    budgetReset: "↺ Varsayılanlara dön",

    fundingTitle: "💵 Başlangıç finansmanı",
    fundingBody: (loan, cap, n, unit) =>
      `Mevcut bütçenle, ${cap} tutarındaki bir ${loan} yaklaşık ${n} ${unit} için işletme masrafını karşılayabilir.`,
    fundingHint:
      "Maliyet paylaşımı ve hibeler akr başına maliyeti düşürebilir; arazi kredileri de toprağı satın almana yardım eder.",
    fundingCta: "Tüm destekleri gör →",

    grantsTitle: "🏦 Para & destekler",
    grantsIntro: (crop, region) =>
      `${region}'da ${crop.toLowerCase()} yetiştiren bir yeni başlayan olarak alabileceğin destekler. Resmî programlardan krediler, hibeler ve maliyet paylaşımı — genel bir liste değil, senin durumuna göre.`,
    grantsKind: {
      loan: "Kredi",
      grant: "Hibe",
      "cost-share": "Katkı payı",
      "tax-credit": "Vergi kredisi",
      insurance: "Sigorta",
    },
    grantsSponsored: "Sponsorlu",
    grantsLearnMore: "Detaylar →",
    grantsFooter:
      "Programlar, tutarlar ve uygunluk koşulları değişebilir — güncel şartları her zaman resmî sayfadan doğrula. Yalnızca bilgilendirme amaçlıdır, finansal tavsiye değildir.",

    farmTitle: "🌱 Çiftliğim",
    progress: (done, total) => `${total} adımdan ${done} tamam`,
    farmBadgeTitle: "🏅 İlk adımlar tamam!",
    farmBadgeBody: "Bütün başlangıç görevlerini bitirdin. Artık yetiştirmeye hazırsın — eline sağlık!",
    obTitle: "👋 Farmate'e hoş geldin",
    obIntro:
      "Sıfırdan ilk hasadına kadar sana yol gösteren dostun — deneyim gerekmez. İşte 20 saniyede uygulama:",
    obSteps: [
      { icon: "🏠", text: "Ana Sayfa — ürününü seç ve bu sezonun uyarılarını gör" },
      { icon: "📖", text: "Rehber — temeller, canlı sezon programı ve toprak" },
      { icon: "💰", text: "Plan — gelir hedefini gerçekçi, finanse edilmiş bir plana çevir" },
      { icon: "🏦", text: "Destekler — alabileceğin gerçek devlet kredileri ve hibeleri" },
      { icon: "🌾", text: "Çiftliğim — ilk adımlar kontrol listen" },
    ],
    obCta: "Hadi başlayalım 🌱",
    obLegal: "Bir eğitim aracıdır — finansal ya da profesyonel tavsiye değildir.",
    legalLink: "⚖️ Yasal & sorumluluk reddi",
    legalTitle: "Yasal & Sorumluluk Reddi",
    legalPoints: [
      "Farmate bir eğitim aracıdır — finansal, yatırım, hukuki, vergi ya da tarımsal tavsiye değildir.",
      "Tüm rakamlar tahmin ve aralıktır, asla vaat değildir. Gerçek sonuçlar birçok etkene bağlıdır ve garanti edilmez.",
      "Herhangi bir karar vermeden önce güncel bilgiyi resmî kaynaklardan ve lisanslı uzmanlardan doğrula.",
      "İlaç, kimyasal veya güvenlik adımlarında ürün etiketine ve yerel mevzuata uy — uygulamaya güvenme.",
      "Uygulama “olduğu gibi” sunulur, garanti verilmez. Yasaların izin verdiği azami ölçüde, kullanımından doğan zararlardan sorumlu değiliz.",
    ],
    legalNote: "Bu genel bilgidir, hukuki tavsiye değildir.",
    legalClose: "Anladım",
  },
};
