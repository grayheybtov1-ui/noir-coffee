import { SignatureCoffee, CultureStep, MenuItem, SpaceGalleryItem, InstagramPost } from '@/types';

export const content = {
  az: {
    nav: {
      home: "Ana səhifə",
      signatures: "İmza Qəhvələrimiz",
      menu: "Menyu",
      culture: "Qəhvə Sənəti",
      space: "Məkanımız",
      today: "Günün Fincanı",
      visit: "Bizi Ziyarət Et",
      visitButton: "Bizi ziyarət et",
      menuButton: "Menyuya bax",
      tagline: "Specialty Coffee · Bakı",
    },
    hero: {
      kicker: "SPECIALTY COFFEE · BAKU",
      headlinePrimary: "Qəhvədən",
      headlineSecondary: "daha artığı.",
      subtext: "Hər fincanda diqqətlə seçilmiş qəhvə dənələri, ustalıqla hazırlanmış dad və gündəlik həyatın kiçik zövqü.",
      exploreMenu: "MENYUMUZLA TANIŞ OL",
      discoverSpace: "MƏKANIMIZI KƏŞF ET",
      slogan: "Coffee is an art of everyday life.",
      stats: {
        altitude: "1850m Hündürlük",
        singleOrigin: "100% Single Origin",
        roast: "Həftəlik Təzə Qovurma",
      }
    },
    signatures: {
      kicker: "ÖZƏL SEÇİMLƏR",
      title: "Bizim imzamız olan dadlar.",
      subtitle: "Baku specialty qəhvə mədəniyyətini yenidən təyin edən 4 xarakterik resept.",
      viewMenu: "Bütün menyuya keçid et",
    },
    culture: {
      kicker: "USTALIQ VƏ FƏLSƏFƏ",
      title: "Yaxşı qəhvənin arxasında bir sənət var.",
      subtitle: "Qəhvə dənəsindən son qurtuma qədər hər addım riyazi dəqiqlik və sənətkarlıq tələb edir.",
    },
    story: {
      kicker: "İNTERAKTİV HEKAYƏ",
      title: "Qəhvənin yaranış anı.",
      subtitle: "Scroll edərək və ya mərhələləri seçərək qəhvənin dənədən fincana qədər olan axınını izləyin.",
      steps: [
        {
          num: "01",
          title: "Seçilmiş Qəhvə Dənələri",
          desc: "Efiopiya Yirgacheffe yüksək dağ yamaclarından toplanmış təbii aromalı dənələr.",
          badge: "Təbii Yığım"
        },
        {
          num: "02",
          title: "Dəqiq Mikron Üyüdülmə",
          desc: "92 dərəcə ekstraksiya üçün mikron səviyyəsində balanslaşdırılmış üyüdülmə.",
          badge: "Mikron Kalibrlənməsi"
        },
        {
          num: "03",
          title: "9 Bar Təzyiqlə Ekstraksiya",
          desc: "İtalyan texnologiyalı La Marzocco aparatında qızılı yağların qovuşması.",
          badge: "9 Bar Təzyiq"
        },
        {
          num: "04",
          title: "Fincana İpək Kimi Süzülmə",
          desc: "Qatı kəhrəba axını, təbii krema təbəqəsi və fincanın mərhələli dolması.",
          badge: "Real Maye Axını"
        },
        {
          num: "05",
          title: "Krem Balanslı Latte Art",
          desc: "65°C ipək mikroköpük və zərif barista toxunuşu ilə tamamlanan kompozisiya.",
          badge: "Usta Toxunuşu"
        }
      ]
    },
    today: {
      kicker: "GÜNÜN FİNCANI",
      title: "Bu gün hansı qəhvə?",
      name: "ETHIOPIA GUJI HIGHLAND",
      process: "Anaerobic Natural",
      altitude: "2,100 m",
      roastProfile: "Light-Medium Roast",
      tastingNotes: ["Yasəmən çiçəyi", "Qara qarağat", "Bergamot", "Qonur şəkər"],
      price: "6.50 AZN",
      description: "Guji bölgəsinin zəngin vulkanik torpaqlarında yetişdirilmiş, 72 saatlıq anaerobik fermentasiyadan keçmiş bu partiya həm zərif meyvə turşuluğu, həm də uzunmüddətli karamel sonluğu ilə fərqlənir.",
      brewMethod: "V60 Drip & Aeropress",
      orderToday: "BARİSTADAN İSTƏ",
    },
    menu: {
      kicker: "NOIR MENYU",
      title: "Hər an üçün xüsusi ləzzət.",
      subtitle: "Yalnız ən yüksək dərəcəli dənələr, premium süd məhsulları və yerində təzə bişən şirniyyatlar.",
      categories: {
        all: "Bütün menyu",
        espresso: "Espresso əsaslı",
        signature: "İmza qəhvələr",
        cold: "Soyuq qəhvələr",
        tea: "Çaylar",
        desserts: "Desertlər",
        bakery: "Təzə bişmişlər",
      },
      currency: "AZN",
      allergens: "* Qida allergiyası olan qonaqlarımızdan baristaya öncədən məlumat vermələri xahiş olunur.",
    },
    space: {
      kicker: "ATMOSFER",
      title: "Şəhərin içində kiçik bir fasilə.",
      subtitle: "Qara palıd, isti kəhrəba işıqlar və jazz sədaları altında Bakının səs-küyündən uzaqlaşın.",
      addressBrief: "Nizami küçəsi 48, Bakı",
    },
    instagram: {
      kicker: "NOIR İCMASI",
      title: "NOIR dünyasından anlar.",
      subtitle: "Qəhvəmiz, məkanımız və gündəlik kiçik zövqlər.",
      handle: "@noircoffee.baku",
      followButton: "INSTAGRAMDA BİZİ İZLƏYİN",
    },
    visit: {
      kicker: "ƏLAQƏ VƏ ÜNVAN",
      title: "Qəhvəmiz səni gözləyir.",
      subtitle: "Gəl, əyləş, sevimli qəhvəni seç və gününə zövqlü bir başlanğıc bəxş et.",
      addressLabel: "Ünvan",
      addressValue: "Tərlan Əliyarbəyov küç. 12 (Fəvvarələr Meydanı yaxınlığı), Bakı, Azərbaycan",
      hoursLabel: "İş Saatları",
      hoursWeekday: "Bazar ertəsi — Cümə: 08:00 – 23:00",
      hoursWeekend: "Şənbə — Bazar: 09:00 – 00:00",
      phoneLabel: "Əlaqə Nömrəsi",
      phoneValue: "+994 12 493 20 26",
      instagramLabel: "Instagram",
      instagramValue: "@noircoffee.baku",
      mapButton: "GOOGLE MAPS-DƏ AÇ",
      callButton: "ZƏNG EDİN",
      directionsButton: "MARŞRUT QUR",
    },
    footer: {
      brandDesc: "Bakı şəhərində specialty qəhvə sənətini minimalist zövq və dürüst xammalla birləşdirən müasir qəhvə məkanı.",
      quickLinks: "Sürətli Keçidlər",
      workingHours: "İş Saatları",
      contact: "Əlaqə",
      rights: "Bütün hüquqlar qorunur. VDS (Vision Digital Solutions) tərəfindən hazırlanmışdır.",
      squareNotice: "Kvadrat dizayn fəlsəfəsi · 90° Estetika",
    }
  },
  en: {
    nav: {
      home: "Home",
      signatures: "Signatures",
      menu: "Menu",
      culture: "Coffee Craft",
      space: "Our Space",
      today: "Cup of the Day",
      visit: "Visit Us",
      visitButton: "Visit us",
      menuButton: "View menu",
      tagline: "Specialty Coffee · Baku",
    },
    hero: {
      kicker: "SPECIALTY COFFEE · BAKU",
      headlinePrimary: "More than",
      headlineSecondary: "just coffee.",
      subtext: "Carefully sourced beans in every cup, masterfully extracted flavor, and the refined pleasure of everyday life.",
      exploreMenu: "EXPLORE OUR MENU",
      discoverSpace: "DISCOVER OUR SPACE",
      slogan: "Coffee is an art of everyday life.",
      stats: {
        altitude: "1850m Altitude",
        singleOrigin: "100% Single Origin",
        roast: "Weekly Fresh Roast",
      }
    },
    signatures: {
      kicker: "CURATED SELECTION",
      title: "Our signature creations.",
      subtitle: "Four distinctive recipes redefining specialty coffee culture in Baku.",
      viewMenu: "View complete menu",
    },
    culture: {
      kicker: "CRAFT & PHILOSOPHY",
      title: "Behind great coffee lies true art.",
      subtitle: "From single origin green beans to the final sip, every step demands mathematical precision and devotion.",
    },
    story: {
      kicker: "INTERACTIVE STORY",
      title: "The emergence of coffee.",
      subtitle: "Scroll down or select steps to follow the uninterrupted journey from whole bean to finished cup.",
      steps: [
        {
          num: "01",
          title: "Selected Single-Origin Beans",
          desc: "Hand-picked high-altitude lots from the steep slopes of Yirgacheffe, Ethiopia.",
          badge: "Hand Harvested"
        },
        {
          num: "02",
          title: "Micron Precision Grind",
          desc: "Precisely calibrated particle distribution tailored for balanced 92°C extraction.",
          badge: "Micron Calibrated"
        },
        {
          num: "03",
          title: "9-Bar Pressure Extraction",
          desc: "Brewed on custom La Marzocco machines uniting golden crema and complex aromatics.",
          badge: "9 Bar Pressure"
        },
        {
          num: "04",
          title: "Silky Stream Pouring into Cup",
          desc: "Rich amber liquid flows progressively, building crema depth and natural surface tension.",
          badge: "Fluid Dynamics"
        },
        {
          num: "05",
          title: "Velvety Latte Art Finish",
          desc: "65°C textured microfoam poured with deft barista precision to crown the cup.",
          badge: "Barista Touch"
        }
      ]
    },
    today: {
      kicker: "CUP OF THE DAY",
      title: "Which coffee today?",
      name: "ETHIOPIA GUJI HIGHLAND",
      process: "Anaerobic Natural",
      altitude: "2,100 m",
      roastProfile: "Light-Medium Roast",
      tastingNotes: ["Jasmine Floral", "Blackcurrant", "Bergamot", "Brown Sugar"],
      price: "6.50 AZN",
      description: "Grown in the mineral-rich volcanic soils of Guji and fermented anaerobically for 72 hours, this micro-lot delivers exquisite floral brightness with an enduring sweet caramel finish.",
      brewMethod: "V60 Drip & Aeropress",
      orderToday: "ASK YOUR BARISTA",
    },
    menu: {
      kicker: "NOIR MENU",
      title: "Distinct flavors for every moment.",
      subtitle: "Only the highest grade specialty coffee, premium organic dairy, and daily house-baked goods.",
      categories: {
        all: "All items",
        espresso: "Espresso based",
        signature: "Signature coffees",
        cold: "Cold brews & iced",
        tea: "Fine teas",
        desserts: "Desserts",
        bakery: "Fresh bakery",
      },
      currency: "AZN",
      allergens: "* Guests with food allergies are kindly asked to inform our barista before ordering.",
    },
    space: {
      kicker: "ATMOSPHERE",
      title: "A calm sanctuary inside the city.",
      subtitle: "Smoked oak, warm amber glow, and acoustic jazz notes—step away from the rush of Baku.",
      addressBrief: "48 Nizami Street, Baku",
    },
    instagram: {
      kicker: "NOIR COMMUNITY",
      title: "Moments from the NOIR world.",
      subtitle: "Our coffee, our space, and the quiet daily rituals we cherish.",
      handle: "@noircoffee.baku",
      followButton: "FOLLOW US ON INSTAGRAM",
    },
    visit: {
      kicker: "LOCATION & CONTACT",
      title: "Your coffee awaits.",
      subtitle: "Step in, take a seat, select your favorite brew, and give your day an inspiring beginning.",
      addressLabel: "Address",
      addressValue: "12 Tarlan Aliyarbeyov St. (near Fountain Square), Baku, Azerbaijan",
      hoursLabel: "Opening Hours",
      hoursWeekday: "Monday — Friday: 08:00 – 23:00",
      hoursWeekend: "Saturday — Sunday: 09:00 – 00:00",
      phoneLabel: "Phone Number",
      phoneValue: "+994 12 493 20 26",
      instagramLabel: "Instagram",
      instagramValue: "@noircoffee.baku",
      mapButton: "OPEN IN GOOGLE MAPS",
      callButton: "CALL US",
      directionsButton: "GET DIRECTIONS",
    },
    footer: {
      brandDesc: "A modern specialty coffee house in Baku combining minimalist aesthetics with honest sourcing and artisanal craftsmanship.",
      quickLinks: "Quick Navigation",
      workingHours: "Hours",
      contact: "Contact",
      rights: "All rights reserved. Designed for VDS (Vision Digital Solutions).",
      squareNotice: "Square Corner Philosophy · 90° Aesthetics",
    }
  },
  ru: {
    nav: {
      home: "Главная",
      signatures: "Авторский кофе",
      menu: "Меню",
      culture: "Искусство кофе",
      space: "Наше пространство",
      today: "Чашка дня",
      visit: "Посетить нас",
      visitButton: "Посетить нас",
      menuButton: "Смотреть меню",
      tagline: "Specialty Coffee · Баку",
    },
    hero: {
      kicker: "SPECIALTY COFFEE · БАКУ",
      headlinePrimary: "Больше, чем",
      headlineSecondary: "просто кофе.",
      subtext: "Тщательно отобранные зёрна в каждой чашке, мастерски раскрытый вкус и изысканное удовольствие повседневной жизни.",
      exploreMenu: "ОЗНАКОМИТЬСЯ С МЕНЮ",
      discoverSpace: "ОТКРЫТЬ ПРОСТРАНСТВО",
      slogan: "Coffee is an art of everyday life.",
      stats: {
        altitude: "Высота 1850м",
        singleOrigin: "100% Single Origin",
        roast: "Еженедельная свежая обжарка",
      }
    },
    signatures: {
      kicker: "ОСОБЫЙ ВЫБОР",
      title: "Наши фирменные вкусы.",
      subtitle: "Четыре характерных рецепта, задающих новый стандарт specialty-культуры в Баку.",
      viewMenu: "Перейти ко всему меню",
    },
    culture: {
      kicker: "МАСТЕРСТВО И ФИЛОСОФИЯ",
      title: "За хорошим кофе стоит настоящее искусство.",
      subtitle: "От отбора зелёного зерна до последнего глотка — каждый этап требует математической точности и преданности делу.",
    },
    story: {
      kicker: "ИНТЕРАКТИВНАЯ ИСТОРИЯ",
      title: "Момент рождения кофе.",
      subtitle: "Прокручивайте или выбирайте этапы, чтобы проследить путь кофе от цельного зерна до готовой чашки.",
      steps: [
        {
          num: "01",
          title: "Отборные зёрна Single-Origin",
          desc: "Собранные вручную высокогорные лоты со склонов Иргачеффе, Эфиопия.",
          badge: "Ручной сбор"
        },
        {
          num: "02",
          title: "Точный микронный помол",
          desc: "Калибровка частиц на микронном уровне для сбалансированной экстракции при 92°C.",
          badge: "Микронная калибровка"
        },
        {
          num: "03",
          title: "Экстракция под давлением 9 бар",
          desc: "Приготовление на кофемашинах La Marzocco, объединяющее золотистую крема и глубокий аромат.",
          badge: "Давление 9 бар"
        },
        {
          num: "04",
          title: "Шелковистое вливание в чашку",
          desc: "Насыщенный янтарный поток плавно наполняет чашку, формируя плотную текстуру и естественную крема.",
          badge: "Динамика потока"
        },
        {
          num: "05",
          title: "Бархатистый латте-арт",
          desc: "Микропена текстурой 65°C и выверенное движение бариста, завершающее композицию.",
          badge: "Штрих мастера"
        }
      ]
    },
    today: {
      kicker: "ЧАШКА ДНЯ",
      title: "Какой кофе сегодня?",
      name: "ETHIOPIA GUJI HIGHLAND",
      process: "Anaerobic Natural",
      altitude: "2 100 м",
      roastProfile: "Светло-средняя обжарка",
      tastingNotes: ["Цветы жасмина", "Чёрная смородина", "Бергамот", "Тростниковый сахар"],
      price: "6.50 AZN",
      description: "Выращенный на богатых вулканических почвах региона Гуджи и прошедший 72-часовую анаэробную ферментацию, этот лот отличается яркой цветочной кислотностью и долгим карамельным послевкусием.",
      brewMethod: "V60 Воронка и Aeropress",
      orderToday: "ЗАКАЗАТЬ У БАРИСТА",
    },
    menu: {
      kicker: "МЕНЮ NOIR",
      title: "Особый вкус для каждого мгновения.",
      subtitle: "Только зёрна высшего грейда specialty, фермерское молоко и свежая выпечка собственного производства.",
      categories: {
        all: "Всё меню",
        espresso: "На основе эспрессо",
        signature: "Авторский кофе",
        cold: "Холодный кофе",
        tea: "Чай",
        desserts: "Десерты",
        bakery: "Свежая выпечка",
      },
      currency: "AZN",
      allergens: "* Гостей с пищевой аллергией просим заранее предупредить бариста перед заказом.",
    },
    space: {
      kicker: "АТМОСФЕРА",
      title: "Тихая пауза в самом центре города.",
      subtitle: "Тёмный дуб, тёплый янтарный свет и звуки джаза — отвлекитесь от суеты Баку.",
      addressBrief: "ул. Низами, 48, Баку",
    },
    instagram: {
      kicker: "СООБЩЕСТВО NOIR",
      title: "Мгновения из мира NOIR.",
      subtitle: "Наш кофе, наше пространство и тихие ежедневные ритуалы.",
      handle: "@noircoffee.baku",
      followButton: "ПОДПИСАТЬСЯ В INSTAGRAM",
    },
    visit: {
      kicker: "КОНТАКТЫ И АДРЕС",
      title: "Ваш кофе уже ждёт вас.",
      subtitle: "Заходите, присаживайтесь, выберите любимый напиток и подарите своему дню вдохновляющее начало.",
      addressLabel: "Адрес",
      addressValue: "ул. Тарлана Алиярбекова, 12 (рядом с Площадью Фонтанов), Баку, Азербайджан",
      hoursLabel: "Часы работы",
      hoursWeekday: "Понедельник — Пятница: 08:00 – 23:00",
      hoursWeekend: "Суббота — Воскресенье: 09:00 – 00:00",
      phoneLabel: "Телефон",
      phoneValue: "+994 12 493 20 26",
      instagramLabel: "Instagram",
      instagramValue: "@noircoffee.baku",
      mapButton: "ОТКРЫТЬ В GOOGLE MAPS",
      callButton: "ПОЗВОНИТЬ",
      directionsButton: "ПОСТРОИТЬ МАРШРУТ",
    },
    footer: {
      brandDesc: "Современная specialty-кофейня в Баку, объединяющая минималистичную эстетику, честный отбор зерна и авторское мастерство.",
      quickLinks: "Быстрая навигация",
      workingHours: "Часы работы",
      contact: "Контакты",
      rights: "Все права защищены. Создано VDS (Vision Digital Solutions).",
      squareNotice: "Философия прямых углов · Эстетика 90°",
    }
  }
};

export const signatureCoffees: SignatureCoffee[] = [
  {
    id: "noir-espresso",
    number: "01",
    name: {
      az: "NOIR ESPRESSO",
      en: "NOIR ESPRESSO",
      ru: "NOIR ESPRESSO"
    },
    tagline: {
      az: "Zəngin aromalı, balanslı espresso",
      en: "Rich aroma, perfectly balanced single origin espresso",
      ru: "Насыщенный аромат и сбалансированный single-origin эспрессо"
    },
    description: {
      az: "Tünd şokolad, badam və zərif qara gilas notları ilə 9 bar təzyiqdə ekstraksiya olunmuş sıx krema.",
      en: "Dense amber crema extracted at 9 bars with notes of dark chocolate, toasted almond, and subtle black cherry.",
      ru: "Плотная янтарная крема, приготовленная под давлением 9 бар, с нотами тёмного шоколада, жареного миндаля и чёрной вишни."
    },
    price: 3.50,
    notes: {
      az: ["Tünd şokolad", "Badam", "Qara gilas"],
      en: ["Dark Chocolate", "Almond", "Black Cherry"],
      ru: ["Тёмный шоколад", "Миндаль", "Чёрная вишня"]
    },
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80",
    roastLevel: { az: "Orta-Tünd", en: "Medium-Dark", ru: "Средне-тёмная" },
    origin: "Colombia Huila Supremo"
  },
  {
    id: "signature-latte",
    number: "02",
    name: {
      az: "SIGNATURE LATTE",
      en: "SIGNATURE LATTE",
      ru: "SIGNATURE LATTE"
    },
    tagline: {
      az: "Yumşaq süd teksturası və keyfiyyətli espresso",
      en: "Velvety textured milk paired with specialty espresso",
      ru: "Бархатистая молочная текстура и specialty-эспрессо"
    },
    description: {
      az: "65 dərəcədə buxarlanmış mikroköpük südün zəngin espresso ilə harmoniya yaratdığı imza içkimiz.",
      en: "Micro-steamed organic milk at precisely 65°C folded into rich espresso with delicate rosette art.",
      ru: "Органическое молоко, взбитое до микропены при 65°C, в идеальной гармонии с насыщенным эспрессо и тонким латте-артом."
    },
    price: 5.50,
    notes: {
      az: ["Krem karamel", "Süd şokoladı", "Fındıq"],
      en: ["Caramel Crema", "Milk Chocolate", "Hazelnut"],
      ru: ["Крем-карамель", "Молочный шоколад", "Фундук"]
    },
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80",
    roastLevel: { az: "Orta", en: "Medium", ru: "Средняя" },
    origin: "Brazil Cerrado Mineiro"
  },
  {
    id: "caramel-cloud",
    number: "03",
    name: {
      az: "CARAMEL CLOUD",
      en: "CARAMEL CLOUD",
      ru: "CARAMEL CLOUD"
    },
    tagline: {
      az: "Espresso, süd və yüngül karamel dadı",
      en: "Espresso, aerated milk and artisan sea-salt caramel",
      ru: "Эспрессо, воздушное молоко и авторская солёная карамель"
    },
    description: {
      az: "Ev üsulu dəniz duzlu karamel siropu, soyuq süd köpüyü və üstünə yavaşca süzülən ikiqat ristretto.",
      en: "House-crafted salted caramel glaze, chilled velvet foam, and double ristretto poured slowly over top.",
      ru: "Домашний сироп солёной карамели с морской солью, нежная молочная пена и двойной ристретто."
    },
    price: 6.00,
    notes: {
      az: ["Duzlu karamel", "Vanil", "Kərə yağı"],
      en: ["Salted Caramel", "Bourbon Vanilla", "Buttercream"],
      ru: ["Солёная карамель", "Бурбонская ваниль", "Сливочный крем"]
    },
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
    roastLevel: { az: "Orta-Açıq", en: "Medium-Light", ru: "Средне-светлая" },
    origin: "Guatemala Antigua"
  },
  {
    id: "cold-brew",
    number: "04",
    name: {
      az: "COLD BREW",
      en: "COLD BREW",
      ru: "COLD BREW"
    },
    tagline: {
      az: "Uzun müddət dəmlənmiş soyuq qəhvə",
      en: "Slow 18-hour cold steeped specialty coffee",
      ru: "Холодный кофе 18-часового медленного заваривания"
    },
    description: {
      az: "18 saat ərzində buzlu su ilə damcı-damcı dəmlənmiş, təbii şirinliyi və aşağı turşuluğu ilə seçilən soyuq cövhər.",
      en: "Slowly cold-extracted for 18 hours; remarkably smooth, naturally sweet, with low acidity and refreshing finish.",
      ru: "Медленная холодная экстракция в течение 18 часов: мягкий вкус, природная сладость и освежающее послевкусие."
    },
    price: 5.00,
    notes: {
      az: ["Qara qarağat", "Boran şokolad", "Sitrus"],
      en: ["Blackcurrant", "Cacao Nibs", "Sweet Citrus"],
      ru: ["Чёрная смородина", "Какао-бобы", "Сладкий цитрус"]
    },
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
    roastLevel: { az: "Açıq-Orta", en: "Light-Medium", ru: "Светло-средняя" },
    origin: "Ethiopia Yirgacheffe Washed"
  }
];

export const cultureSteps: CultureStep[] = [
  {
    step: "01",
    title: {
      az: "SEÇİM",
      en: "SELECTION",
      ru: "ОТБОР"
    },
    subtitle: {
      az: "Keyfiyyətli qəhvə dənələrinin seçilməsi",
      en: "Rigorous single-origin sourcing",
      ru: "Тщательный отбор зёрен single-origin"
    },
    description: {
      az: "Dünyanın ən nüfuzlu qəhvə fermaları ilə birbaşa əlaqə qururuq. Yalnız 85+ SCA xalına malik, yüksək dağ yamaclarında təbii üsulla yetişdirilmiş 100% Arabica dənələrini seçirik.",
      en: "We partner directly with family estates across Ethiopia, Colombia, and Guatemala, exclusively selecting 100% specialty Arabica cupping at 85+ SCA points.",
      ru: "Мы напрямую сотрудничаем с фермерскими хозяйствами Эфиопии, Колумбии и Гватемалы, отбирая исключительно 100% specialty-арабику с оценкой 85+ баллов SCA."
    },
    detail: {
      az: "85+ SCA Qiymətləndirməsi · Birbaşa Ticarət",
      en: "85+ SCA Cupping · Direct Trade Transparency",
      ru: "Оценка 85+ SCA · Прямые поставки"
    },
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    step: "02",
    title: {
      az: "QOVURMA",
      en: "ROASTING",
      ru: "ОБЖАРКА"
    },
    subtitle: {
      az: "Dənələrin xarakterini üzə çıxaran qovurma prosesi",
      en: "Profile roasting revealing inherent terroir",
      ru: "Профильная обжарка, раскрывающая терруар"
    },
    description: {
      az: "Hər mənşənin özünəməxsus qovurma əyrisi var. Dənələri heç vaxt kömürləşdirmir, hər partiyanın meyvə, çiçək və şokolad notlarını ön plana çıxarırıq.",
      en: "Each micro-lot follows a tailored thermodynamic profile. We roast in micro-batches to unveil the bean's authentic sweetness, floral notes, and natural body.",
      ru: "Каждый микролот обжаривается по индивидуальному термодинамическому профилю малыми партиями, раскрывая природную сладость, цветочные и шоколадные ноты."
    },
    detail: {
      az: "Kiçik Partiyalar · Həftəlik Təzəlik",
      en: "Small Batch Craft · Weekly Fresh Roasts",
      ru: "Малые партии · Еженедельная свежесть"
    },
    image: "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=1000&q=80"
  },
  {
    step: "03",
    title: {
      az: "DƏMLƏMƏ",
      en: "BREWING",
      ru: "ЗАВАРИВАНИЕ"
    },
    subtitle: {
      az: "Düzgün temperatur, ölçü və hazırlanma texnikası",
      en: "Precision extraction and thermodynamics",
      ru: "Точная температура, пропорции и техника экстракции"
    },
    description: {
      az: "Su minerallığı, 92°C stabil istilik, 1:16 dəqiq nisbət və 9 bar tənzimlənən təzyiq. Hər bir qram qəhvə qramın onda biri dəqiqliklə tərəzidə ölçülür.",
      en: "Custom mineral water profiles, 92°C constant temperature, 1:16 brew ratios, and calibrated 9-bar pressure for flawless extraction balance.",
      ru: "Специальная минерализация воды, стабильные 92°C, точное соотношение 1:16 и калиброванное давление 9 бар — каждый грамм взвешивается с точностью до десятых."
    },
    detail: {
      az: "0.1g Dəqiqlik · Filtrlənmiş Xüsusi Su",
      en: "0.1g Precision Scales · Remineralized Water",
      ru: "Точность 0.1г · Реминерализованная вода"
    },
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
  },
  {
    step: "04",
    title: {
      az: "TƏQDİMAT",
      en: "PRESENTATION",
      ru: "ПОДАЧА"
    },
    subtitle: {
      az: "Hər fincanda eyni keyfiyyət və diqqət",
      en: "Uncompromising aesthetic and consistency",
      ru: "Неизменное качество и внимание в каждой чашке"
    },
    description: {
      az: "İstər sürətli bir səhər espressosu, istərsə də dərin bir V60 ritualı olsun; xüsusi keramika fincanlarımızda qəhvə həm vizual, həm də dad baxımından bütöv bir təcrübəyə çevrilir.",
      en: "Whether an energetic morning espresso or an unhurried V60 ritual, served in custom ceramic vessels where aroma, temperature, and visual grace harmonize.",
      ru: "Будь то утренний эспрессо или неспешный ритуал V60, авторская керамика сохраняет температуру и превращает кофе в целостный сенсорный опыт."
    },
    detail: {
      az: "Xüsusi Keramika · Estetik Dəqiqlik",
      en: "Custom Ceramic Ware · Pure Sensory Ritual",
      ru: "Авторская керамика · Эстетика ритуала"
    },
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80"
  }
];

export const fullMenuItems: MenuItem[] = [
  // Espresso əsaslı
  {
    id: "esp-1",
    category: "espresso",
    name: { az: "Espresso Single / Double", en: "Espresso Single / Double", ru: "Эспрессо Single / Double" },
    price: 3.50,
    description: {
      az: "Klassik 9 bar təzyiqlə hazırlanmış sıx krema və balanslı dada malik espresso.",
      en: "Classic double shot specialty extraction with deep amber crema.",
      ru: "Классическая экстракция под давлением 9 бар с плотной янтарной крема."
    },
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "esp-2",
    category: "espresso",
    name: { az: "Americano", en: "Americano", ru: "Американо" },
    price: 4.00,
    description: {
      az: "Qaynar su və ikiqat espresso şotu ilə zərif qəhvə təcrübəsi.",
      en: "Hot purified water layered with double specialty espresso shot.",
      ru: "Очищенная горячая вода с двойной порцией specialty-эспрессо."
    },
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "esp-3",
    category: "espresso",
    name: { az: "Cortado", en: "Cortado", ru: "Кортадо" },
    price: 4.50,
    description: {
      az: "Bərabər nisbətdə espresso və buxarlanmış ipək kimi süd.",
      en: "Equal parts intense espresso and warm textured milk in glass tumbler.",
      ru: "Равные пропорции насыщенного эспрессо и тёплого текстурированного молока."
    },
    image: "https://images.unsplash.com/photo-1585494156145-1c60a4fe9d2b?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "esp-4",
    category: "espresso",
    name: { az: "Flat White", en: "Flat White", ru: "Флэт Уайт" },
    price: 5.00,
    description: {
      az: "İkiqat ristretto və incə mikroköpüklü isti süd ilə güclü dad.",
      en: "Double ristretto poured with a delicate velvety layer of microfoam.",
      ru: "Двойной ристретто с тонким слоем бархатистой молочной микропены."
    },
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "esp-5",
    category: "espresso",
    name: { az: "Cappuccino", en: "Cappuccino", ru: "Капучино" },
    price: 5.00,
    description: {
      az: "Klassik proporsiyada espresso, isti süd və zəngin hava köpüyü.",
      en: "Traditional three-layer balance of bold espresso, milk and rich foam.",
      ru: "Классический баланс насыщенного эспрессо, молока и густой воздушной пены."
    },
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
  },

  // İmza qəhvələr
  {
    id: "sig-1",
    category: "signature",
    name: { az: "NOIR Signature Latte", en: "NOIR Signature Latte", ru: "NOIR Фирменный Латте" },
    price: 5.50,
    description: {
      az: "Fındıq notalı tək mənşəli espresso və xüsusi dərəcədə buxarlanmış süd.",
      en: "Single-origin espresso with hazelnut undertones and velvety steamed milk.",
      ru: "Single-origin эспрессо с ореховыми нотами и нежным взбитым молоком."
    },
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "sig-2",
    category: "signature",
    name: { az: "Caramel Cloud", en: "Caramel Cloud", ru: "Карамельное Облако" },
    price: 6.00,
    description: {
      az: "Ev üsulu dəniz duzlu karamel, qaymaqlı köpük və ikiqat ristretto.",
      en: "House-crafted salted caramel, aerated sweet cloud foam, and ristretto.",
      ru: "Домашняя солёная карамель, воздушная сливочная пена и двойной ристретто."
    },
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "sig-3",
    category: "signature",
    name: { az: "Smoked Vanilla Macchiato", en: "Smoked Vanilla Macchiato", ru: "Копчёный Ванильный Маккиато" },
    price: 6.00,
    description: {
      az: "Təbii Madaqaskar vanili, qovrulmuş palıd tüstüsü notu və espresso.",
      en: "Pure Madagascar vanilla pod infusion, hint of smoked oak, and espresso.",
      ru: "Натуральная мадагаскарская ваниль, лёгкий оттенок дубового дымка и эспрессо."
    },
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "sig-4",
    category: "signature",
    name: { az: "Spanish Honey Cortado", en: "Spanish Honey Cortado", ru: "Испанский Медовый Кортадо" },
    price: 5.50,
    description: {
      az: "Təbii dağ balı, darçın tozu və qatı espresso harmoniyası.",
      en: "Raw wildflower honey, dusting of Ceylon cinnamon, and velvety espresso.",
      ru: "Натуральный горный мёд, щепотка цейлонской корицы и бархатистый эспрессо."
    },
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80",
  },

  // Soyuq qəhvələr
  {
    id: "cld-1",
    category: "cold",
    name: { az: "Classic Cold Brew", en: "Classic Cold Brew", ru: "Классический Колд Брю" },
    price: 5.00,
    description: {
      az: "18 saat soyuq ekstraksiya ilə hazırlanmış şokolad və giləmeyvə notları.",
      en: "18-hour cold steeped single origin with vibrant fruit and cacao notes.",
      ru: "18-часовая холодная экстракция с яркими нотами ягод и какао."
    },
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "cld-2",
    category: "cold",
    name: { az: "Nitro Cold Brew", en: "Nitro Cold Brew", ru: "Нитро Колд Брю" },
    price: 6.00,
    description: {
      az: "Azot qazı ilə doydurulmuş, pivə köpüyü kimi məxməri və qaymaqsız kremli soyuq qəhvə.",
      en: "Infused with nitrogen for a velvety micro-cascade head and smooth texture.",
      ru: "Насыщенный азотом холодный кофе с бархатистой текстурой и нежной кремовой пенкой."
    },
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cld-3",
    category: "cold",
    name: { az: "Iced Caramel Macchiato", en: "Iced Caramel Macchiato", ru: "Айс Карамель Маккиато" },
    price: 5.50,
    description: {
      az: "Buzlu təbii süd, karamel qatı və üstünə tökülən təzə espresso.",
      en: "Iced whole milk, artisan vanilla, and espresso float with caramel.",
      ru: "Холодное цельное молоко, ваниль, свежий эспрессо и карамель."
    },
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "cld-4",
    category: "cold",
    name: { az: "Espresso Tonic", en: "Espresso Tonic", ru: "Эспрессо-Тоник" },
    price: 6.00,
    description: {
      az: "Premium botanik tonik, buz, rozmarin budağı və ikiqat espresso.",
      en: "Chilled premium tonic, botanical citrus oils, sprig of rosemary and espresso.",
      ru: "Охлаждённый ботанический тоник, цитрусовые ноты, веточка розмарина и двойной эспрессо."
    },
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
  },

  // Çaylar
  {
    id: "tea-1",
    category: "tea",
    name: { az: "Lənkəran Xüsusi Qara Çay", en: "Lankaran Reserve Black Tea", ru: "Лянкяранский Отборный Чёрный Чай" },
    price: 4.50,
    description: {
      az: "Lənkəranın dağ kollarından əllə yığılmış kəklikotulu və mixəkli xüsusi dəmləmə.",
      en: "Hand-picked leaves from Lankaran tea gardens infused with wild mountain thyme.",
      ru: "Собранные вручную листья с чайных плантаций Лянкярана с горным чабрецом и гвоздикой."
    },
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "tea-2",
    category: "tea",
    name: { az: "Matcha Ceremonial Latte", en: "Matcha Ceremonial Latte", ru: "Церемониальный Матча Латте" },
    price: 6.50,
    description: {
      az: "Yaponiyanın Uji bölgəsindən gətirilmiş ən yüksək dərəcəli yaşıl çay tozu və badam südü.",
      en: "First harvest ceremonial matcha from Uji whisked with creamy oat milk.",
      ru: "Церемониальный матча первого урожая из Удзи, взбитый с нежным овсяным молоком."
    },
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "tea-3",
    category: "tea",
    name: { az: "Jasmine Blossom Green Tea", en: "Jasmine Blossom Green Tea", ru: "Зелёный Чай с Цветами Жасмина" },
    price: 5.00,
    description: {
      az: "Təbii yasəmən ləçəkləri ilə ətirləndirilmiş zərif yaşıl çay.",
      en: "Delicate spring green tea scented with fresh nocturnal jasmine blossoms.",
      ru: "Нежный весенний зелёный чай, ароматизированный свежими лепестками жасмина."
    },
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80",
  },

  // Desertlər
  {
    id: "dst-1",
    category: "desserts",
    name: { az: "San Sebastian Cheesecake", en: "San Sebastian Cheesecake", ru: "Чизкейк Сан-Себастьян" },
    price: 7.00,
    description: {
      az: "Üzü yüngül yanmış, içi krem kimi axıcı Bask klassikası.",
      en: "Caramelized Basque exterior with an unctuous molten cheese center.",
      ru: "Баскская классика с карамелизированной корочкой и нежной кремовой серединкой."
    },
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "dst-2",
    category: "desserts",
    name: { az: "Klassik New York Cheesecake", en: "Classic New York Cheesecake", ru: "Классический Чизкейк Нью-Йорк" },
    price: 6.50,
    description: {
      az: "Qum peçenye əsası, zəngin krem pendir və giləmeyvə coulis.",
      en: "Rich dense cream cheese cake on butter biscuit base with forest coulis.",
      ru: "Насыщенный сливочный чизкейк на песочной основе с ягодным кули."
    },
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "dst-3",
    category: "desserts",
    name: { az: "Fudge Dark Chocolate Brownie", en: "Fudge Dark Chocolate Brownie", ru: "Брауни из Тёмного Шоколада" },
    price: 5.50,
    description: {
      az: "70% Belçika şokoladı və qoz ləpəsi ilə hazırlanmış isti şokolad zövqü.",
      en: "Intense 70% dark Belgian chocolate brownie with roasted walnut chunks.",
      ru: "Насыщенный брауни из 70% бельгийского тёмного шоколада с грецким орехом."
    },
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "dst-4",
    category: "desserts",
    name: { az: "Tiramisu Tradizionale", en: "Tiramisu Tradizionale", ru: "Классический Тирамису" },
    price: 6.50,
    description: {
      az: "Savoiardi peçenyeləri NOIR espressosuna batırılmış, zərif maskarpone kremi.",
      en: "Ladyfingers dipped in freshly pulled NOIR espresso with light mascarpone.",
      ru: "Печенье савоярди, пропитанное свежим эспрессо NOIR, с воздушным кремом маскарпоне."
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
  },

  // Təzə bişmiş məhsullar
  {
    id: "bky-1",
    category: "bakery",
    name: { az: "Fransız Kərə Yağlı Kruassan", en: "French Butter Croissant", ru: "Французский Круассан на Сливочном Масле" },
    price: 4.00,
    description: {
      az: "Hər səhər təzə bişən, 100% fransız kərə yağı ilə qat-qat xırçıltılı kruassan.",
      en: "Baked fresh daily at dawn with pure French butter and 27 flaky laminations.",
      ru: "Свежая утренняя выпечка из слоёного теста на 100% французском сливочном масле."
    },
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "bky-2",
    category: "bakery",
    name: { az: "Badamlı Kruassan", en: "Almond Frangipane Croissant", ru: "Миндальный Круассан" },
    price: 5.00,
    description: {
      az: "Frangipane badam kremi ilə doldurulmuş və üstü xırda badam dilimləri ilə örtülmüş ləzzət.",
      en: "Twice-baked butter croissant loaded with almond frangipane cream.",
      ru: "Круассан двойной выпечки с миндальным кремом франжипан и хрустящими лепестками миндаля."
    },
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "bky-3",
    category: "bakery",
    name: { az: "Cinnamon Roll (Darçınlı Bulk)", en: "Swedish Cinnamon Roll", ru: "Булочка с Корицей (Cinnamon Roll)" },
    price: 4.50,
    description: {
      az: "İsti darçın kərəsi ilə bükülmüş, üstü vanilli yüngül qlazurlu təzə çörək.",
      en: "Warm Ceylon cinnamon swirl roll drizzled with vanilla glaze.",
      ru: "Тёплая сдобная булочка с цейлонской корицей под нежной ванильной глазурью."
    },
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80",
    popular: true,
  },
  {
    id: "bky-4",
    category: "bakery",
    name: { az: "Şokoladlı Pain au Chocolat", en: "Pain au Chocolat", ru: "Пэн о Шоколя (Pain au Chocolat)" },
    price: 4.50,
    description: {
      az: "İki xətli qara Belçika şokoladı ilə doldurulmuş xırtıldayan qatlama xəmir.",
      en: "Crisp flaky laminated dough encasing two bars of rich dark chocolate.",
      ru: "Хрустящая слоёная выпечка с двумя брусочками тёмного бельгийского шоколада."
    },
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80",
  }
];

export const spaceGallery: SpaceGalleryItem[] = [
  {
    id: "sp-1",
    title: { az: "Barista İncəsənəti və Bar", en: "The Artisan Bar", ru: "Искусство Бариста и Бар" },
    subtitle: { az: "Xüsusi hazırlanmış qara mat La Marzocco və taxta detallar", en: "Custom matte black La Marzocco and solid walnut timber", ru: "Матовая чёрная La Marzocco и детали из массива ореха" },
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    aspect: "col-span-12 md:col-span-8 h-[380px] md:h-[460px]"
  },
  {
    id: "sp-2",
    title: { az: "Sakit Oxu və İş Guşəsi", en: "The Quiet Reading Alcove", ru: "Тихий Уголок для Чтения и Работы" },
    subtitle: { az: "Minimalist işıqlandırma və təbii teksturalar", en: "Warm ambient sconces and linen armchairs", ru: "Тёплый приглушённый свет и натуральные фактуры" },
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    aspect: "col-span-12 md:col-span-4 h-[320px] md:h-[460px]"
  },
  {
    id: "sp-3",
    title: { az: "Təbii İşıq və Oturma Zalı", en: "Sunlit Lounge Hall", ru: "Зал с Естественным Светом" },
    subtitle: { az: "Böyük şüşə vitrinlər və şəhərə açılan mənzərə", en: "Full-height glass facades framing Baku urban flow", ru: "Панорамные витрины с видом на ритм Баку" },
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    aspect: "col-span-12 md:col-span-4 h-[320px] md:h-[380px]"
  },
  {
    id: "sp-4",
    title: { az: "Vitrin və Şirniyyat Təqdimatı", en: "Artisan Pastry Vitrine", ru: "Витрина Авторских Десертов" },
    subtitle: { az: "Gündəlik təzə bişən kulinariya inciləri", en: "Daily morning bakes under tailored warm spotlights", ru: "Ежедневная свежая выпечка в тёплом свете витрины" },
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    aspect: "col-span-12 md:col-span-4 h-[320px] md:h-[380px]"
  },
  {
    id: "sp-5",
    title: { az: "Xüsusi Keramika və Detallar", en: "Custom Ceramics & Tactility", ru: "Авторская Керамика и Детали" },
    subtitle: { az: "Əllə formalaşdırılmış küncsüz fincanlar", en: "Hand-thrown ceramics crafted specifically for NOIR", ru: "Чашки ручной работы, созданные специально для NOIR" },
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    aspect: "col-span-12 md:col-span-4 h-[320px] md:h-[380px]"
  }
];

export const instagramMoments: InstagramPost[] = [
  {
    id: "ig-1",
    tag: "#MorningExtraction",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80",
    likes: 428,
  },
  {
    id: "ig-2",
    tag: "#LatteArtSymmetry",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
    likes: 612,
  },
  {
    id: "ig-3",
    tag: "#BakuMoments",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80",
    likes: 589,
  },
  {
    id: "ig-4",
    tag: "#SlowDripRitual",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
    likes: 394,
  },
  {
    id: "ig-5",
    tag: "#FreshCroissant",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    likes: 521,
  },
  {
    id: "ig-6",
    tag: "#NoirSanctuary",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80",
    likes: 743,
  }
];
