import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English
const en = {
  translation: {
    nav: {
      action: "Action",
      strategy: "Strategy",
      puzzle: "Puzzle",
      search: "Search games..."
    },
    hero: {
      badge: "The Next Generation Gaming Portal",
      title_1: "Discover ",
      title_epic: "Epic",
      title_2: "Worlds & Adventures",
      subtitle: "Welcome to Koluman Games. Experience an exclusive collection of mind-bending puzzles, action-packed adventures, and strategic battles on one platform.",
      playNow: "Play Now",
      exploreCatalog: "Explore Catalog"
    },
    featured: {
      title: "Trending ",
      title_highlight: "Games",
      subtitle: "The most played games on Koluman Games this week.",
      viewAll: "View All",
      active: "Active",
      playNow: "Play Now",
      comingSoon: "Coming Soon",
      newRelease: "Featured release"
    },
    games: {
      rushiqo: "Rushiqo",
      rushiqo_description: "Fifteen puzzles, a daily challenge and practice with Rushy. Play offline at your own pace.",
      rushiqo_details: "About Rushiqo",
      space_war: "Space War",
      space_war_description: "Developed by my 14-year-old brother! Battle enemy fleets in deep space, dodge asteroid storms, and defend the galaxy.",
      valendor: "Valendor",
      valendor_description: "Medieval real-time strategy: build your castle, choose one of nine civilizations and lead your army.",
      online_football: "Online Football",
      online_football_description: "Showcase your football skills against online opponents and rise to the championship.",
      cyber_escape: "Cyber Escape",
      cyber_escape_description: "Navigate high-speed neon highways, dodge security barriers, and escape the grid.",
      categories: {
        action: "Action",
        strategy: "Strategy",
        puzzle: "Puzzle",
        sports: "Sports"
      }
    },
    footer: {
      copyright: "© {{year}} Koluman Games. All rights reserved."
    }
  }
};

// Turkish
const tr = {
  translation: {
    nav: {
      action: "Aksiyon",
      strategy: "Strateji",
      puzzle: "Bulmaca",
      search: "Oyun ara..."
    },
    hero: {
      badge: "Yeni Nesil Oyun Portalı",
      title_1: "Keşfedin: ",
      title_epic: "Epik",
      title_2: "Dünyalar ve Maceralar",
      subtitle: "Koluman Games'e hoş geldiniz. Zihin bükücü bulmacalar, aksiyon dolu maceralar ve stratejik savaşların özel koleksiyonunu tek bir platformda deneyimleyin.",
      playNow: "Hemen Oyna",
      exploreCatalog: "Kataloğu Keşfet"
    },
    featured: {
      title: "Popüler ",
      title_highlight: "Oyunlar",
      subtitle: "Koluman Games'te bu hafta en çok oynanan oyunlar.",
      viewAll: "Tümünü Gör",
      active: "Aktif",
      playNow: "Hemen Oyna",
      comingSoon: "Yakında",
      newRelease: "Öne çıkan sürüm"
    },
    games: {
      rushiqo: "Rushiqo",
      rushiqo_description: "Rushy ile 15 bulmaca, günlük görev ve antrenman. Kendi hızında, çevrimdışı oyna.",
      rushiqo_details: "Rushiqo hakkında",
      space_war: "Uzay Savaşı",
      space_war_description: "14 yaşındaki kardeşim tarafından geliştirildi! Derin uzayda düşman filolarıyla savaşın, asteroitleri aşın ve galaksiyi savunun.",
      valendor: "Valendor",
      valendor_description: "Ortaçağda gerçek zamanlı strateji: kaleni kur, dokuz medeniyetten birini seç ve ordunu yönet.",
      online_football: "Online Futbol",
      online_football_description: "Çevrimiçi rakiplere karşı futbol yeteneklerinizi sergileyin ve şampiyonluğa ulaşın.",
      cyber_escape: "Cyber Escape",
      cyber_escape_description: "Yüksek hızlı neon otoyolda güvenlik bariyerlerini aş, çekirdekleri topla ve kaç!",
      categories: {
        action: "Aksiyon",
        strategy: "Strateji",
        puzzle: "Bulmaca",
        sports: "Spor"
      }
    },
    footer: {
      copyright: "© {{year}} Koluman Games. Tüm hakları saklıdır."
    }
  }
};

// Swedish
const sv = {
  translation: {
    nav: {
      action: "Action",
      strategy: "Strategi",
      puzzle: "Pussel",
      search: "Sök spel..."
    },
    hero: {
      badge: "Nästa generations spelportal",
      title_1: "Upptäck ",
      title_epic: "Episka",
      title_2: "Världar & Äventyr",
      subtitle: "Välkommen till Koluman Games. Upplev en exklusiv samling hisnande pussel, actionfyllda äventyr och strategiska strider på en och samma plattform.",
      playNow: "Spela Nu",
      exploreCatalog: "Utforska Katalog"
    },
    featured: {
      title: "Populära ",
      title_highlight: "Spel",
      subtitle: "De mest spelade spelen på Koluman Games denna vecka.",
      viewAll: "Visa Alla",
      active: "Aktiva",
      playNow: "Spela Nu",
      comingSoon: "Kommer Snart",
      newRelease: "Utvald release"
    },
    games: {
      rushiqo: "Rushiqo",
      rushiqo_description: "Femton pussel, en daglig utmaning och träning med Rushy. Spela offline i din egen takt.",
      rushiqo_details: "Om Rushiqo",
      space_war: "Rymdkrig",
      space_war_description: "Utvecklat av min 14-åriga bror! Kämpa mot fientliga flottor i djupa rymden, undvik asteroider och försvara galaxen.",
      valendor: "Valendor",
      valendor_description: "Medeltida strategi i realtid: bygg din borg, välj en av nio civilisationer och led din armé.",
      online_football: "Online Fotboll",
      online_football_description: "Visa dina fotbollskunskaper mot online-motståndare och nå mästerskapet.",
      cyber_escape: "Cyber Escape",
      cyber_escape_description: "Navigera i neonupplysta motorvägar, undvik säkerhetsbarriärer och fly systemet.",
      categories: {
        action: "Action",
        strategy: "Strategi",
        puzzle: "Pussel",
        sports: "Sport"
      }
    },
    footer: {
      copyright: "© {{year}} Koluman Games. Alla rättigheter förbehållna."
    }
  }
};

// German
const de = {
  translation: {
    nav: {
      action: "Action",
      strategy: "Strategie",
      puzzle: "Rätsel",
      search: "Spiele suchen..."
    },
    hero: {
      badge: "Das Gaming-Portal der nächsten Generation",
      title_1: "Entdecke ",
      title_epic: "Epische",
      title_2: "Welten & Abenteuer",
      subtitle: "Willkommen bei Koluman Games. Erlebe eine exklusive Sammlung verrückter Rätsel, actiongeladener Abenteuer und strategischer Schlachten auf einer Plattform.",
      playNow: "Jetzt Spielen",
      exploreCatalog: "Katalog Durchsuchen"
    },
    featured: {
      title: "Angesagte ",
      title_highlight: "Spiele",
      subtitle: "Die meistgespielten Spiele auf Koluman Games diese Woche.",
      viewAll: "Alle Ansehen",
      active: "Aktiv",
      playNow: "Jetzt Spielen",
      comingSoon: "Demnachäst",
      newRelease: "Ausgewählte Veröffentlichung"
    },
    games: {
      rushiqo: "Rushiqo",
      rushiqo_description: "Fünfzehn Rätsel, eine tägliche Herausforderung und Training mit Rushy. Spiele offline in deinem Tempo.",
      rushiqo_details: "Über Rushiqo",
      space_war: "Weltraumkrieg",
      space_war_description: "Entwickelt von meinem 14-jährigen Bruder! Kämpfe gegen feindliche Flotten im All, weiche Asteroiden aus und verteidige die Galaxie.",
      valendor: "Valendor",
      valendor_description: "Mittelalter-Echtzeitstrategie: Baue deine Burg, wähle eine von neun Zivilisationen und führe deine Armee.",
      online_football: "Online-Fussball",
      online_football_description: "Zeige dein fußballerisches Können gegen Online-Gegner und hol dir den Meistertitel.",
      cyber_escape: "Cyber Escape",
      cyber_escape_description: "Rase über Neon-Highways, weiche Sicherheitsbarrieren aus und entkomme dem Raster.",
      categories: {
        action: "Action",
        strategy: "Strategie",
        puzzle: "Rätsel",
        sports: "Sport"
      }
    },
    footer: {
      copyright: "© {{year}} Koluman Games. Alle Rechte vorbehalten."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en,
      tr,
      sv,
      de
    },
    lng: "tr", // Set default to Turkish as user is chatting in TR
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
