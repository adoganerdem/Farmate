import type { Crop } from "@/lib/types";

// ---------------------------------------------------------------------------
// Pilot crop: Iowa corn (roadmap §2). Fully detailed, English + Turkish.
// All figures cite official sources; financial numbers are ranges, not promises.
// ---------------------------------------------------------------------------
const cornIowa: Crop = {
  id: "corn-iowa",
  name: { en: "Corn", tr: "Mısır" },
  emoji: "🌽",
  region: { id: "iowa-us", name: "Iowa", country: { en: "USA", tr: "ABD" } },
  available: true,
  sponsorship: "organic",
  detail: {
    guide: {
      facts: [
        {
          emoji: "📅",
          label: { en: "Plant when", tr: "Ne zaman ekilir" },
          value: { en: "Mid Apr – Mid May", tr: "Nisan ortası – Mayıs ortası" },
        },
        {
          emoji: "🌡️",
          label: { en: "Soil temp", tr: "Toprak sıcaklığı" },
          value: { en: "Above 50°F", tr: "10°C / 50°F üzeri" },
        },
        {
          emoji: "⏳",
          label: { en: "Grows in", tr: "Yetişme süresi" },
          value: { en: "100–120 days", tr: "100–120 gün" },
        },
        {
          emoji: "🌾",
          label: { en: "Harvest", tr: "Hasat" },
          value: { en: "Late Sep – Oct", tr: "Eylül sonu – Ekim" },
        },
      ],
      tip: {
        emoji: "🧑‍🌾",
        text: {
          en: "*Farmer tip:* Don't go by the calendar alone — stick your hand (or a thermometer) in the soil. Once it's steady above 50°F, it's go time. Planting a little early beats planting late.",
          tr: "*Çiftçi ipucu:* Sadece takvime bakma — elini (ya da bir termometreyi) toprağa daldır. Sıcaklık istikrarlı biçimde 10°C'nin (50°F) üstüne çıkınca vakit gelmiştir. Biraz erken ekmek, geç ekmekten iyidir.",
        },
      },
      source: {
        label: {
          en: "USDA & Iowa State University Extension guidance",
          tr: "USDA ve Iowa State University Extension rehberliği",
        },
        url: "https://crops.extension.iastate.edu/",
      },
    },
    alerts: [
      {
        id: "spring-frost",
        months: [3, 4],
        emoji: "🌡️",
        title: { en: "Watch for a late frost", tr: "Geç dona dikkat" },
        body: {
          en: "Planting season is near. Make sure the danger of a late frost has passed and soil holds steadily above 50°F before you plant.",
          tr: "Ekim mevsimi yaklaşıyor. Ekmeden önce geç don tehlikesinin geçtiğinden ve toprağın istikrarlı biçimde 10°C üstünde olduğundan emin ol.",
        },
        source: {
          label: { en: "National Weather Service — local forecast", tr: "Ulusal Hava Servisi — yerel tahmin" },
          url: "https://www.weather.gov/",
        },
      },
      {
        id: "early-pests",
        months: [5, 6],
        emoji: "🐛",
        title: { en: "Scout for weeds & early pests", tr: "Yabancı ot ve erken zararlı taraması" },
        body: {
          en: "Young corn is vulnerable now. Walk your field weekly for weeds and early insects like cutworm, and act early.",
          tr: "Genç mısır şu an savunmasız. Tarlanı haftalık dolaş; yabancı otlar ve kesik kurdu gibi erken böcekler için erken önlem al.",
        },
        source: {
          label: { en: "Iowa State University — crop pest resources", tr: "Iowa State University — ürün zararlıları kaynakları" },
          url: "https://crops.extension.iastate.edu/",
        },
      },
      {
        id: "pollination-heat",
        months: [7],
        emoji: "☀️",
        title: { en: "Heat & drought at pollination", tr: "Döllenmede sıcak ve kuraklık" },
        body: {
          en: "Pollination is the most water-sensitive stage. Watch heat and drought stress closely and check the latest outlooks.",
          tr: "Döllenme suya en duyarlı dönemdir. Sıcak ve kuraklık stresini yakından izle ve güncel tahminleri kontrol et.",
        },
        source: {
          label: { en: "National Weather Service — heat & drought outlook", tr: "Ulusal Hava Servisi — sıcaklık ve kuraklık tahmini" },
          url: "https://www.weather.gov/",
        },
      },
      {
        id: "disease-drydown",
        months: [8, 9],
        emoji: "🍂",
        title: { en: "Disease scouting & dry-down", tr: "Hastalık taraması ve kuruma" },
        body: {
          en: "Scout for late-season disease and track grain moisture as it dries down. Watch for an early frost as harvest nears.",
          tr: "Geç sezon hastalıkları için tara ve kuruma sürecinde dane nemini takip et. Hasat yaklaşırken erken dona dikkat et.",
        },
        source: {
          label: { en: "National Weather Service — local forecast", tr: "Ulusal Hava Servisi — yerel tahmin" },
          url: "https://www.weather.gov/",
        },
      },
      {
        id: "harvest-weather",
        months: [10],
        emoji: "🚜",
        title: { en: "Harvest-weather watch", tr: "Hasat havası takibi" },
        body: {
          en: "It's harvest time. Watch for rain or an early snow that can delay you, and time your days around the forecast.",
          tr: "Hasat zamanı. Seni geciktirebilecek yağmur ya da erken kara dikkat et ve günlerini tahmine göre ayarla.",
        },
        source: {
          label: { en: "National Weather Service — local forecast", tr: "Ulusal Hava Servisi — yerel tahmin" },
          url: "https://www.weather.gov/",
        },
      },
      {
        id: "offseason-planning",
        months: [11, 12, 1, 2],
        emoji: "🗓️",
        title: { en: "Off-season: plan ahead", tr: "Sezon dışı: ileriyi planla" },
        body: {
          en: "Quiet months. Line up seed and financing, review your budget, and get your plan ready for spring.",
          tr: "Sakin aylar. Tohum ve finansmanı ayarla, bütçeni gözden geçir ve planını bahara hazırla.",
        },
        source: {
          label: { en: "USDA farmers.gov — plan & fund", tr: "USDA farmers.gov — planla ve finanse et" },
          url: "https://www.farmers.gov/",
        },
      },
    ],
    calendar: {
      stages: [
        {
          id: "soil-prep",
          emoji: "🧪",
          kind: "prep",
          title: { en: "Prepare & test the soil", tr: "Toprağı hazırla ve test et" },
          window: { en: "March – early April", tr: "Mart – Nisan başı" },
          months: [3],
          tasks: [
            { en: "Take soil samples and send for a test", tr: "Toprak örneği al ve teste gönder" },
            { en: "Plan lime & fertilizer from the results", tr: "Sonuca göre kireç ve gübreyi planla" },
            { en: "Prepare the field / seedbed", tr: "Tarlayı / tohum yatağını hazırla" },
          ],
        },
        {
          id: "planting",
          emoji: "🌱",
          kind: "plant",
          title: { en: "Planting", tr: "Ekim" },
          window: { en: "Mid April – mid May", tr: "Nisan ortası – Mayıs ortası" },
          months: [4],
          tasks: [
            { en: "Wait until soil is steadily above 50°F", tr: "Toprak istikrarlı biçimde 10°C üstüne çıksın" },
            { en: "Plant at the right depth and spacing", tr: "Doğru derinlik ve sıklıkta ek" },
            { en: "Aim for your target plant population", tr: "Hedef bitki sıklığını tuttur" },
          ],
        },
        {
          id: "emergence",
          emoji: "🌿",
          kind: "grow",
          title: { en: "Emergence & early growth", tr: "Çıkış ve erken büyüme" },
          window: { en: "May – June", tr: "Mayıs – Haziran" },
          months: [5, 6],
          tasks: [
            { en: "Scout weekly for weeds and pests", tr: "Haftalık yabancı ot ve zararlı taraması yap" },
            { en: "Control weeds early", tr: "Yabancı otları erken kontrol et" },
            { en: "Side-dress nitrogen if your plan calls for it", tr: "Planın gerektiriyorsa üst gübre (azot) ver" },
          ],
        },
        {
          id: "pollination",
          emoji: "☀️",
          kind: "protect",
          title: { en: "Pollination (tassel & silk)", tr: "Döllenme (püskül ve ipek)" },
          window: { en: "July", tr: "Temmuz" },
          months: [7],
          tasks: [
            { en: "This is the most water-sensitive stage", tr: "Suya en duyarlı dönem burasıdır" },
            { en: "Watch for heat and drought stress", tr: "Sıcak ve kuraklık stresine dikkat et" },
            { en: "Scout for disease and insects", tr: "Hastalık ve böcek taraması yap" },
          ],
        },
        {
          id: "grain-fill",
          emoji: "🌽",
          kind: "grow",
          title: { en: "Grain fill & maturity", tr: "Dane dolumu ve olgunlaşma" },
          window: { en: "August – September", tr: "Ağustos – Eylül" },
          months: [8, 9],
          tasks: [
            { en: "Keep scouting for late-season disease", tr: "Geç sezon hastalıkları için taramayı sürdür" },
            { en: "Track grain moisture as it dries down", tr: "Kuruma sürecinde dane nemini takip et" },
            { en: "Line up storage or a buyer", tr: "Depolama ya da alıcı ayarla" },
          ],
        },
        {
          id: "harvest",
          emoji: "🚜",
          kind: "harvest",
          title: { en: "Harvest", tr: "Hasat" },
          window: { en: "Late September – October", tr: "Eylül sonu – Ekim" },
          months: [10],
          tasks: [
            { en: "Harvest around 20–25% grain moisture", tr: "Yaklaşık %20–25 dane neminde hasat et" },
            { en: "Dry grain to ~15% for safe storage", tr: "Güvenli depolama için ~%15'e kadar kurut" },
            { en: "Record your yield for next year", tr: "Gelecek yıl için verimini kaydet" },
          ],
        },
      ],
      source: {
        label: {
          en: "Iowa State University Extension — corn growth & management",
          tr: "Iowa State University Extension — mısır gelişimi ve yönetimi",
        },
        url: "https://crops.extension.iastate.edu/encyclopedia/corn-growth-stages",
      },
    },
    soil: {
      facts: [
        {
          emoji: "🟤",
          label: { en: "Soil type", tr: "Toprak tipi" },
          value: { en: "Deep, well-drained loam", tr: "Derin, iyi drenajlı tın" },
        },
        {
          emoji: "⚗️",
          label: { en: "Ideal pH", tr: "İdeal pH" },
          value: { en: "6.0 – 6.8", tr: "6,0 – 6,8" },
        },
        {
          emoji: "💧",
          label: { en: "Drainage", tr: "Drenaj" },
          value: { en: "Tile if wet", tr: "Islaksa drenaj" },
        },
        {
          emoji: "📐",
          label: { en: "Slope", tr: "Eğim" },
          value: { en: "Gentle is best", tr: "Hafif eğim ideal" },
        },
      ],
      note: {
        en: "Corn does best on deep, well-drained soils; wet fields may need tile drainage. To see the soil type, drainage, and productivity of a specific piece of land, look it up free on the USDA NRCS Web Soil Survey.",
        tr: "Mısır derin ve iyi drenajlı topraklarda en iyi verir; ıslak tarlalar drenaj (tile) gerektirebilir. Belirli bir arazinin toprak tipini, drenajını ve verimliliğini görmek için USDA NRCS Web Soil Survey üzerinden ücretsiz sorgulayabilirsin.",
      },
      source: {
        label: {
          en: "USDA NRCS — Web Soil Survey",
          tr: "USDA NRCS — Web Soil Survey",
        },
        url: "https://websoilsurvey.nrcs.usda.gov/",
      },
    },
    land: {
      note: {
        en: "You don't need to buy land to start — most beginners rent or lease first. Here's how to find your first acres with little cash:",
        tr: "Başlamak için arazi satın alman gerekmez — çoğu acemi önce kiralar. İşte az parayla ilk araziini nasıl bulursun:",
      },
      tips: [
        {
          en: "Rent or lease before you buy — it needs far less capital.",
          tr: "Satın almadan önce kirala — çok daha az sermaye ister.",
        },
        {
          en: "Ask local landowners and co-ops directly; a lot of ground changes hands by word of mouth.",
          tr: "Yerel arazi sahipleriyle ve kooperatiflerle doğrudan konuş; arazilerin çoğu kulaktan kulağa el değiştirir.",
        },
        {
          en: "Check any parcel's soil and drainage first on the NRCS Web Soil Survey before you commit.",
          tr: "Bağlanmadan önce her parselin toprağını ve drenajını NRCS Web Soil Survey'de kontrol et.",
        },
        {
          en: "Look into your state's beginning-farmer land-link and loan programs.",
          tr: "Eyaletinin başlangıç çiftçisi arazi-eşleştirme ve kredi programlarına bak.",
        },
      ],
      source: {
        label: {
          en: "Opportunity Iowa — Beginning Farmer programs",
          tr: "Opportunity Iowa — Başlangıç Çiftçisi programları",
        },
        url: "https://opportunityiowa.gov/business/small-business-entrepreneurs/beginning-farmers",
      },
    },
    plan: {
      currency: "$",
      unit: { en: "acre", tr: "akr" },
      yieldUnit: "bu",
      // ISU Extension "Estimated Costs of Crop Production in Iowa – 2026",
      // corn following soybeans, statewide average (excludes land).
      costPerUnit: 679,
      // ISU 2025 Cash Rental Rates Survey — Iowa average (medium-quality) $271/acre.
      landRentPerUnit: 271,
      landRentSource: {
        label: {
          en: "Iowa State University Extension — Cash Rental Rates for Iowa Survey (2025)",
          tr: "Iowa State University Extension — Iowa Nakit Kira Oranları Anketi (2025)",
        },
        url: "https://www.extension.iastate.edu/agdm/wholefarm/html/c2-10.html",
      },
      // Editable starting estimates — NOT official per-category figures. The
      // farmer replaces these with real quotes. Non-rent lines sum to ~$679 so
      // the default total matches the ISU reference; land rent starts at 0.
      budgetLines: [
        { id: "seed", label: { en: "Seed", tr: "Tohum" }, amount: 125 },
        { id: "fertilizer", label: { en: "Fertilizer & lime", tr: "Gübre ve kireç" }, amount: 175 },
        { id: "chemicals", label: { en: "Chemicals (herbicide/insecticide)", tr: "İlaç (herbisit/insektisit)" }, amount: 80 },
        { id: "insurance", label: { en: "Crop insurance", tr: "Ürün sigortası" }, amount: 30 },
        { id: "machinery", label: { en: "Machinery & fuel", tr: "Makine ve yakıt" }, amount: 130 },
        { id: "repairs", label: { en: "Repairs", tr: "Bakım-onarım" }, amount: 45 },
        { id: "labor", label: { en: "Labor", tr: "İşçilik" }, amount: 40 },
        { id: "misc", label: { en: "Misc. & interest", tr: "Diğer ve faiz" }, amount: 54 },
        { id: "rent", label: { en: "Land rent (if renting)", tr: "Arazi kirası (kiralıyorsan)" }, amount: 0 },
      ],
      // bu/acre — Iowa trend-yield ballpark.
      yield: { low: 170, mid: 200, high: 225 },
      price: { min: 3.0, max: 5.5, default: 4.2, step: 0.1 },
      priceSpread: 0.4,
      priceFloor: 3.0,
      source: {
        label: {
          en: "Iowa State University Extension — Estimated Costs of Crop Production in Iowa, 2026 (~$679/acre) with a ~200 bu/acre trend yield",
          tr: "Iowa State University Extension — Iowa'da Tahmini Üretim Maliyetleri, 2026 (~$679/akr) ve ~200 bu/akr eğilim verimi",
        },
        url: "https://www.extension.iastate.edu/agdm/crops/html/a1-20.html",
      },
      disclaimer: {
        en: "Not financial advice — a starting point for your own planning. Real results depend on your soil, weather, and management.",
        tr: "Finansal tavsiye değildir — kendi planlaman için bir başlangıç noktası. Gerçek sonuçlar toprağına, havaya ve yönetimine bağlıdır.",
      },
    },
    checklist: [
      { id: "soil-test", label: { en: "Get a soil test done", tr: "Toprak testi yaptır" } },
      { id: "soil-temp", label: { en: "Check my soil temperature", tr: "Toprak sıcaklığımı ölç" } },
      { id: "pick-seed", label: { en: "Pick my seed", tr: "Tohumumu seç" } },
      { id: "plant", label: { en: "Plant when soil is ready", tr: "Toprak hazır olunca ek" } },
      { id: "scout", label: { en: "Check my field every week", tr: "Tarlamı her hafta kontrol et" } },
    ],
    growthStages: [
      { emoji: "🌱", caption: { en: "Just getting started!", tr: "Daha yeni başlıyoruz!" } },
      { emoji: "🌿", caption: { en: "Nice, roots are going down.", tr: "Güzel, kökler tutuyor." } },
      { emoji: "🌾", caption: { en: "Halfway there — keep going!", tr: "Yarı yoldayız — devam et!" } },
      { emoji: "🌽", caption: { en: "Almost ready to plant!", tr: "Ekime az kaldı!" } },
      { emoji: "🌽", caption: { en: "You did it — ready to grow! 🎉", tr: "Başardın — yetiştirmeye hazır! 🎉" } },
    ],
    // Curated funding for an Iowa beginner. Facts verified against official
    // program pages (Aug 2026); we link out rather than quote changing terms.
    incentives: [
      {
        id: "fsa-microloan",
        name: { en: "FSA Microloan", tr: "FSA Mikrokredi" },
        provider: {
          en: "USDA Farm Service Agency",
          tr: "USDA Çiftlik Hizmetleri Ajansı (FSA)",
        },
        emoji: "🌱",
        kind: "loan",
        summary: {
          en: "A small, beginner-friendly government loan for operating costs like seed, fertilizer, tools, and rent — with lighter experience requirements than a bank.",
          tr: "Tohum, gübre, alet ve kira gibi işletme masrafları için küçük, yeni başlayana uygun bir devlet kredisi — bankadan daha az deneyim şartıyla.",
        },
        goodFor: {
          en: "Often the very first credit a new farmer can actually get. Interest is capped at 5% for beginning farmers.",
          tr: "Çoğu zaman yeni bir çiftçinin gerçekten alabileceği ilk kredidir. Başlangıç çiftçilerinde faiz %5 ile sınırlıdır.",
        },
        amountLabel: { en: "Up to $50,000", tr: "50.000 $'a kadar" },
        capAmount: 50000,
        source: {
          label: {
            en: "USDA FSA — Microloan Programs",
            tr: "USDA FSA — Mikrokredi Programları",
          },
          url: "https://www.fsa.usda.gov/resources/farm-loan-programs/microloans",
        },
        sponsorship: "organic",
      },
      {
        id: "fsa-beginning-ownership",
        name: {
          en: "Beginning Farmer Farm Ownership Loan",
          tr: "Başlangıç Çiftçisi Arazi Kredisi",
        },
        provider: {
          en: "USDA Farm Service Agency",
          tr: "USDA Çiftlik Hizmetleri Ajansı (FSA)",
        },
        emoji: "🏡",
        kind: "loan",
        summary: {
          en: "Direct government financing to buy your first farmland or make a down payment when a commercial bank turns you down.",
          tr: "İlk tarım arazini almak ya da peşinat ödemek için, ticari banka seni reddettiğinde doğrudan devlet finansmanı.",
        },
        goodFor: {
          en: "Built specifically for people with no land yet — your exact situation. Can pair with a Down Payment loan.",
          tr: "Tam da senin gibi henüz arazisi olmayanlar için tasarlandı. Peşinat kredisiyle birleştirilebilir.",
        },
        source: {
          label: {
            en: "USDA FSA — Beginning Farmers and Ranchers Loans",
            tr: "USDA FSA — Başlangıç Çiftçisi ve Yetiştiricisi Kredileri",
          },
          url: "https://www.fsa.usda.gov/resources/beginning-farmers-and-ranchers-loans",
        },
        sponsorship: "organic",
      },
      {
        id: "sare-farmer-grant",
        name: { en: "SARE Farmer/Rancher Grant", tr: "SARE Çiftçi/Yetiştirici Hibesi" },
        provider: {
          en: "USDA SARE — North Central Region",
          tr: "USDA SARE — Kuzey-Orta Bölge",
        },
        emoji: "🔬",
        kind: "grant",
        summary: {
          en: "Grant money (not a loan — you don't pay it back) to try a new practice on your own farm and share what you learn.",
          tr: "Kendi çiftliğinde yeni bir uygulamayı denemen ve öğrendiklerini paylaşman için hibe (kredi değil — geri ödemezsin).",
        },
        goodFor: {
          en: "A low-risk way to fund a small experiment on your corn ground, e.g. testing cover crops or a planting date.",
          tr: "Mısır tarlanda küçük bir denemeyi (örneğin örtü bitkisi veya ekim tarihi) fonlamanın düşük riskli yolu.",
        },
        amountLabel: { en: "Grants for on-farm trials", tr: "Çiftlikte deneme hibeleri" },
        source: {
          label: { en: "USDA SARE — North Central Region", tr: "USDA SARE — Kuzey-Orta Bölge" },
          url: "https://northcentral.sare.org/grants/",
        },
        sponsorship: "organic",
      },
      {
        id: "nrcs-eqip",
        name: {
          en: "EQIP Conservation Cost-Share",
          tr: "EQIP Koruma Maliyet Paylaşımı",
        },
        provider: {
          en: "USDA Natural Resources Conservation Service",
          tr: "USDA Doğal Kaynakları Koruma Servisi (NRCS)",
        },
        emoji: "🌾",
        kind: "cost-share",
        summary: {
          en: "The government pays part of the cost when you adopt conservation practices like cover crops or nutrient management.",
          tr: "Örtü bitkisi veya besin yönetimi gibi koruma uygulamalarını hayata geçirdiğinde devlet masrafın bir kısmını karşılar.",
        },
        goodFor: {
          en: "Turns 'good for the soil' into 'good for the budget' — helps offset improvements on your corn acres.",
          tr: "'Toprak için iyi' olanı 'bütçe için iyi'ye çevirir — mısır arazindeki iyileştirmelerin masrafını azaltır.",
        },
        source: {
          label: {
            en: "USDA — Conservation programs (NRCS EQIP)",
            tr: "USDA — Koruma programları (NRCS EQIP)",
          },
          url: "https://www.farmers.gov/conservation",
        },
        sponsorship: "organic",
      },
      {
        id: "iowa-beginning-loan",
        name: {
          en: "Iowa Beginning Farmer Loan Program",
          tr: "Iowa Başlangıç Çiftçisi Kredi Programı",
        },
        provider: {
          en: "Iowa Economic Development & Finance Authority",
          tr: "Iowa Ekonomik Kalkınma ve Finans Kurumu",
        },
        emoji: "🚜",
        kind: "loan",
        summary: {
          en: "State-backed, reduced-rate financing to buy farmland, machinery, or breeding livestock in Iowa.",
          tr: "Iowa'da tarım arazisi, makine ya da damızlık hayvan almak için devlet destekli, indirimli faizli finansman.",
        },
        goodFor: {
          en: "Iowa-specific rates run well below market (about 3.5% in 2026) — stacks on top of the federal options above.",
          tr: "Iowa'ya özel faizler piyasanın epey altında (2026'da yaklaşık %3,5) — yukarıdaki federal seçeneklerin üstüne eklenir.",
        },
        amountLabel: {
          en: "Reduced-rate (~3.5%, 2026)",
          tr: "İndirimli faiz (~%3,5, 2026)",
        },
        source: {
          label: {
            en: "Opportunity Iowa — Beginning Farmer Loan Program",
            tr: "Opportunity Iowa — Başlangıç Çiftçisi Kredi Programı",
          },
          url: "https://opportunityiowa.gov/business/small-business-entrepreneurs/beginning-farmers/beginning-farmer-loan-program",
        },
        sponsorship: "organic",
      },
      {
        id: "iowa-beginning-tax-credit",
        name: {
          en: "Iowa Beginning Farmer Tax Credit",
          tr: "Iowa Başlangıç Çiftçisi Vergi Kredisi",
        },
        provider: {
          en: "Iowa Economic Development & Finance Authority",
          tr: "Iowa Ekonomik Kalkınma ve Finans Kurumu",
        },
        emoji: "🧾",
        kind: "tax-credit",
        summary: {
          en: "Gives the landowner a state tax credit for leasing their land or equipment to a beginning farmer — so it's an incentive that helps you rent.",
          tr: "Arazisini veya ekipmanını bir başlangıç çiftçisine kiralayan mülk sahibine eyalet vergi kredisi verir — yani kiralamana yardımcı olan bir teşvik.",
        },
        goodFor: {
          en: "A negotiating tool: it makes landowners more willing to lease to a newcomer with no land of their own.",
          tr: "Bir pazarlık aracı: arazi sahiplerini, kendi toprağı olmayan bir yeni gelene kiralama konusunda daha istekli yapar.",
        },
        source: {
          label: {
            en: "Opportunity Iowa — Beginning Farmer Tax Credit Program",
            tr: "Opportunity Iowa — Başlangıç Çiftçisi Vergi Kredisi Programı",
          },
          url: "https://opportunityiowa.gov/business/small-business-entrepreneurs/beginning-farmers/beginning-farmer-tax-credit-program",
        },
        sponsorship: "organic",
      },
    ],
    // Illustrative production choices — cost + estimated yield effect ranges.
    // NOT guarantees; framed as estimates in the UI (legal-safety principle).
    decisions: [
      {
        id: "planting-timing",
        emoji: "🎯",
        title: { en: "Planting timing", tr: "Ekim zamanlaması" },
        options: [
          {
            id: "on-time",
            label: { en: "On time (optimal window)", tr: "Zamanında (ideal pencere)" },
            cost: 0,
            yieldEffectPct: { low: 0, high: 0 },
          },
          {
            id: "late",
            label: { en: "Late planting", tr: "Geç ekim" },
            cost: 0,
            yieldEffectPct: { low: -15, high: -5 },
          },
        ],
      },
      {
        id: "spraying",
        emoji: "💧",
        title: { en: "Spraying method", tr: "İlaçlama yöntemi" },
        options: [
          {
            id: "standard-spray",
            label: { en: "Standard sprayer", tr: "Standart pülverizatör" },
            cost: 0,
            yieldEffectPct: { low: 0, high: 0 },
          },
          {
            id: "drone-spray",
            label: { en: "Drone spraying", tr: "Dronla ilaçlama" },
            cost: 25,
            yieldEffectPct: { low: 3, high: 8 },
          },
        ],
      },
      {
        id: "seed-type",
        emoji: "🌱",
        title: { en: "Seed type", tr: "Tohum tipi" },
        options: [
          {
            id: "standard-seed",
            label: { en: "Standard hybrid", tr: "Standart hibrit" },
            cost: 0,
            yieldEffectPct: { low: 0, high: 0 },
          },
          {
            id: "premium-seed",
            label: { en: "Premium / traited", tr: "Islah edilmiş / primli" },
            cost: 30,
            yieldEffectPct: { low: 4, high: 10 },
          },
        ],
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// "Coming soon" crops — data-only placeholders for the Home grid.
// They become fully-featured just by adding a `detail` block (Phase 3).
// ---------------------------------------------------------------------------
const soybeansIowa: Crop = {
  id: "soybeans-iowa",
  name: { en: "Soybeans", tr: "Soya fasulyesi" },
  emoji: "🫘",
  region: { id: "iowa-us", name: "Iowa", country: { en: "USA", tr: "ABD" } },
  available: false,
  sponsorship: "organic",
};

const hogsIowa: Crop = {
  id: "hogs-iowa",
  name: { en: "Hogs", tr: "Domuz" },
  emoji: "🐖",
  region: { id: "iowa-us", name: "Iowa", country: { en: "USA", tr: "ABD" } },
  available: false,
  sponsorship: "organic",
};

const applesIowa: Crop = {
  id: "apples-iowa",
  name: { en: "Apples", tr: "Elma" },
  emoji: "🍎",
  region: { id: "iowa-us", name: "Iowa", country: { en: "USA", tr: "ABD" } },
  available: false,
  sponsorship: "organic",
};

/** The full catalog rendered on Home, in display order. */
export const crops: Crop[] = [cornIowa, soybeansIowa, hogsIowa, applesIowa];

/** The crop the app opens on. First available crop wins. */
export const defaultCrop: Crop = crops.find((c) => c.available) ?? crops[0];

export function getCrop(id: string): Crop | undefined {
  return crops.find((c) => c.id === id);
}
