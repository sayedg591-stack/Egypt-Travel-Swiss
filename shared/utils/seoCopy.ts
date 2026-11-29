import { SupportedLocale } from "@/features/i18n/i18nConfig";

export type SeoRouteKey =
  | "home"
  | "about"
  | "trips"
  | "destinations"
  | "categories"
  | "trip-types"
  | "accommodation"
  | "diving-courses"
  | "flights"
  | "transfers"
  | "blog"
  | "faq"
  | "contact";

export interface LocalizedSeoEntry {
  title: string;
  description: string;
}

export const ROUTE_SEO_COPY: Record<
  SeoRouteKey,
  Record<SupportedLocale, LocalizedSeoEntry>
> = {
  home: {
    en: {
      title: "Egypt Travel Swiss | Luxury Egypt Tours & Tailor-Made Holidays",
      description:
        "Discover Egypt with Egypt Travel Swiss. Curated Nile cruises, Red Sea diving, private airport transfers, luxury hotels, and tailor-made cultural tours.",
    },
    fr: {
      title: "Egypt Travel Swiss | Circuits de Luxe & Voyages sur Mesure en Egypte",
      description:
        "Decouvrez l'Egypte avec Egypt Travel Swiss. Croisieres sur le Nil, plongee en mer Rouge, transferts prives, hotels de luxe et circuits sur mesure.",
    },
    ru: {
      title: "Egypt Travel Swiss | Индивидуальные туры и отдых в Египте",
      description:
        "Откройте Египет с Egypt Travel Swiss. Круизы по Нилу, дайвинг в Красном море, частные трансферы, лучшие отели и авторские экскурсии.",
    },
    ro: {
      title: "Egypt Travel Swiss | Tururi de Lux si Vacante Personalizate in Egipt",
      description:
        "Descopera Egiptul cu Egypt Travel Swiss. Croaziere pe Nil, scufundari in Marea Rosie, transferuri private, hoteluri de top si circuite personalizate.",
    },
    it: {
      title: "Egypt Travel Swiss | Tour di Lusso e Viaggi su Misura in Egitto",
      description:
        "Scopri l'Egitto con Egypt Travel Swiss. Crociere sul Nilo, immersioni nel Mar Rosso, trasferimenti privati, hotel selezionati e tour su misura.",
    },
  },
  about: {
    en: {
      title: "About Us",
      description:
        "Learn about Egypt Travel Swiss, our Swiss-standard hospitality, local Egyptology experts, and commitment to unforgettable journeys.",
    },
    fr: {
      title: "A Propos",
      description:
        "Decouvrez Egypt Travel Swiss, notre hospitalite aux standards suisses, nos experts egyptologues et notre passion pour des voyages d'exception.",
    },
    ru: {
      title: "О нас",
      description:
        "Узнайте больше об Egypt Travel Swiss, нашем швейцарском стандарте сервиса, опытных гидах-египтологах и индивидуальном подходе.",
    },
    ro: {
      title: "Despre Noi",
      description:
        "Afla mai multe despre Egypt Travel Swiss, standardele noastre elvetiene de ospitalitate si echipa noastra de ghizi locali.",
    },
    it: {
      title: "Chi Siamo",
      description:
        "Scopri Egypt Travel Swiss, la nostra ospitalita di standard svizzero, le guide egittologhe locali e i nostri viaggi curati nei dettagli.",
    },
  },
  trips: {
    en: {
      title: "Egypt Tours & Trips",
      description:
        "Browse curated Egypt tours, Pyramids excursions, Luxor and Aswan Nile cruises, desert safaris, and Red Sea day trips.",
    },
    fr: {
      title: "Circuits & Excursions en Egypte",
      description:
        "Explorez nos circuits en Egypte, visites des Pyramides, croisieres sur le Nil a Louxor et Assouan, safaris dans le desert et excursions en mer Rouge.",
    },
    ru: {
      title: "Туры и экскурсии по Египту",
      description:
        "Выбирайте лучшие туры по Египту: пирамиды Гизы, круизы по Нилу в Луксоре и Асуане, сафари в пустыне и морские прогулки.",
    },
    ro: {
      title: "Tururi si Excursii in Egipt",
      description:
        "Exploreaza tururi organizate in Egipt, excursii la Piramide, croaziere pe Nil la Luxor si Aswan, safari in desert si aventuri la Marea Rosie.",
    },
    it: {
      title: "Tour ed Escursioni in Egitto",
      description:
        "Esplora i nostri tour in Egitto, visite alle Piramidi, crociere sul Nilo a Luxor e Assuan, safari nel deserto ed escursioni sul Mar Rosso.",
    },
  },
  destinations: {
    en: {
      title: "Destinations in Egypt",
      description:
        "Explore Egypt's iconic destinations: Cairo, Giza, Luxor, Aswan, Hurghada, Sharm El Sheikh, Marsa Alam, and Alexandria.",
    },
    fr: {
      title: "Destinations en Egypte",
      description:
        "Explorez les destinations emblematiques d'Egypte : Le Caire, Gizeh, Louxor, Assouan, Hurghada, Charm el-Cheikh et Alexandrie.",
    },
    ru: {
      title: "Направления в Египте",
      description:
        "Откройте главные направления Египта: Каир, Гиза, Луксор, Асуан, Хургада, Шарм-эль-Шейх, Марса-Алам и Александрия.",
    },
    ro: {
      title: "Destinatii din Egipt",
      description:
        "Descopera cele mai frumoase destinatii din Egipt: Cairo, Giza, Luxor, Aswan, Hurghada, Sharm El Sheikh si Alexandria.",
    },
    it: {
      title: "Destinazioni in Egitto",
      description:
        "Scopri le destinazioni iconiche dell'Egitto: Il Cairo, Giza, Luxor, Assuan, Hurghada, Sharm El Sheikh, Marsa Alam e Alessandria.",
    },
  },
  categories: {
    en: {
      title: "Tour Categories",
      description:
        "Find Egypt experiences by category: cultural heritage, sea adventures, desert safaris, family holidays, and private luxury tours.",
    },
    fr: {
      title: "Categories de Voyages",
      description:
        "Trouvez votre experience en Egypte par categorie : patrimoine culturel, aventures en mer, safaris dans le desert et circuits prives.",
    },
    ru: {
      title: "Категории туров",
      description:
        "Подберите отдых в Египте по категориям: культурные экскурсии, морские приключения, сафари, семейные туры и VIP-программы.",
    },
    ro: {
      title: "Categorii de Tururi",
      description:
        "Alege experiente in Egipt dupa categorie: patrimoniu cultural, aventuri marine, safari in desert si tururi private de lux.",
    },
    it: {
      title: "Categorie di Viaggio",
      description:
        "Trova la tua esperienza in Egitto per categoria: patrimonio culturale, avventure in mare, safari nel deserto e tour privati.",
    },
  },
  "trip-types": {
    en: {
      title: "Trip Types & Experiences",
      description:
        "Compare Egypt trip styles from private guided tours and Nile cruises to full-day excursions and multi-day itineraries.",
    },
    fr: {
      title: "Types de Sejours & Experiences",
      description:
        "Comparez nos styles de voyage en Egypte : visites guidees privees, croisieres sur le Nil, excursions a la journee et circuits complets.",
    },
    ru: {
      title: "Типы туров и форматы отдыха",
      description:
        "Выберите формат путешествия по Египту: индивидуальные туры с гидом, круизы по Нилу, однодневные и многодневные маршруты.",
    },
    ro: {
      title: "Tipuri de Excursii",
      description:
        "Compara stilurile de calatorie in Egipt: tururi private cu ghid, croaziere pe Nil, excursii de o zi si itinerarii complete.",
    },
    it: {
      title: "Tipi di Viaggio ed Esperienze",
      description:
        "Confronta gli stili di viaggio in Egitto: tour privati con guida, crociere sul Nilo, escursioni giornaliere e itinerari completi.",
    },
  },
  accommodation: {
    en: {
      title: "Hotels & Resorts in Egypt",
      description:
        "Book handpicked luxury hotels, beachfront Red Sea resorts, and boutique stays across Egypt with transparent rates.",
    },
    fr: {
      title: "Hotels & Resorts en Egypte",
      description:
        "Reservez des hotels de luxe selectionnes, resorts en bord de mer Rouge et sejours boutique partout en Egypte.",
    },
    ru: {
      title: "Отели и курорты Египта",
      description:
        "Бронируйте проверенные отели и пляжные курорты Красного моря в Египте по выгодным тарифам.",
    },
    ro: {
      title: "Hoteluri si Resorturi in Egipt",
      description:
        "Rezerva hoteluri de lux selectate, resorturi pe malul Marii Rosii si cazari boutique in Egipt.",
    },
    it: {
      title: "Hotel e Resort in Egitto",
      description:
        "Prenota hotel di lusso selezionati, resort sul Mar Rosso e soggiorni boutique in tutto l'Egitto.",
    },
  },
  "diving-courses": {
    en: {
      title: "Red Sea Diving Courses",
      description:
        "Train with certified instructors in the Red Sea. Explore beginner, PADI Open Water, Advanced, and specialty diving courses in Egypt.",
    },
    fr: {
      title: "Cours de Plongee en Mer Rouge",
      description:
        "Formez-vous avec des instructeurs certifies en mer Rouge. Cours debutants, PADI Open Water, Advanced et specialites en Egypte.",
    },
    ru: {
      title: "Курсы дайвинга в Красном море",
      description:
        "Обучение дайвингу с сертифицированными инструкторами на Красном море: программы для новичков, PADI Open Water и Advanced.",
    },
    ro: {
      title: "Cursuri de Scufundari la Marea Rosie",
      description:
        "Antreneaza-te cu instructori certificati in Marea Rosie. Cursuri pentru incepatori, PADI Open Water si Advanced in Egipt.",
    },
    it: {
      title: "Corsi di Subacquea nel Mar Rosso",
      description:
        "Impara con istruttori certificati nel Mar Rosso. Corsi per principianti, PADI Open Water, Advanced e specialita in Egitto.",
    },
  },
  flights: {
    en: {
      title: "Domestic & International Flight Inquiries",
      description:
        "Request tailored flight bookings between Cairo, Luxor, Aswan, Hurghada, and Sharm El Sheikh with Egypt Travel Swiss.",
    },
    fr: {
      title: "Demandes de Vols en Egypte",
      description:
        "Demandez vos billets d'avion sur mesure entre Le Caire, Louxor, Assouan, Hurghada et Charm el-Cheikh.",
    },
    ru: {
      title: "Авиабилеты и перелеты по Египту",
      description:
        "Оформите запрос на внутренние и международные перелеты между Каиром, Луксором, Асуаном, Хургадой и Шарм-эль-Шейхом.",
    },
    ro: {
      title: "Rezervari si Cereri de Zboruri",
      description:
        "Solicita oferte personalizate de zboruri intre Cairo, Luxor, Aswan, Hurghada si Sharm El Sheikh.",
    },
    it: {
      title: "Richieste Voli in Egitto",
      description:
        "Richiedi prenotazioni volo su misura tra Il Cairo, Luxor, Assuan, Hurghada e Sharm El Sheikh.",
    },
  },
  transfers: {
    en: {
      title: "Private Airport & City Transfers in Egypt",
      description:
        "Book reliable private airport pickups and intercity transfers across Egypt with modern air-conditioned vehicles and professional drivers.",
    },
    fr: {
      title: "Transferts Prives Aeroport & Villes en Egypte",
      description:
        "Reservez des transferts prives fiables depuis l'aeroport et entre les villes d'Egypte avec chauffeurs professionnels.",
    },
    ru: {
      title: "Частные трансферы в Египте",
      description:
        "Закажите надежный индивидуальный трансфер из аэропорта и между городами Египта на комфортабельных автомобилях.",
    },
    ro: {
      title: "Transferuri Private Aeroport si Orase",
      description:
        "Rezerva transferuri private sigure de la aeroport si intre orasele din Egipt cu soferi profesionisti.",
    },
    it: {
      title: "Trasferimenti Privati Aeroporto e Citta",
      description:
        "Prenota trasferimenti privati affidabili da aeroporto e tra le citta dell'Egitto con autisti professionisti.",
    },
  },
  blog: {
    en: {
      title: "Egypt Travel Blog & Guides",
      description:
        "Read insider Egypt travel guides, cultural insights, packing tips, and Red Sea diving stories from our local experts.",
    },
    fr: {
      title: "Blog & Guides de Voyage en Egypte",
      description:
        "Lisez nos guides pratiques sur l'Egypte, conseils culturels et recits de plongee en mer Rouge rediges par nos experts.",
    },
    ru: {
      title: "Блог и путеводитель по Египту",
      description:
        "Читайте полезные гиды по Египту, советы путешественникам, культурные обзоры и истории о Красном море.",
    },
    ro: {
      title: "Blog si Ghiduri de Calatorie in Egipt",
      description:
        "Descopera ghiduri utile de calatorie in Egipt, sfaturi practice si recomandari de la expertii nostri locali.",
    },
    it: {
      title: "Blog e Guide di Viaggio in Egitto",
      description:
        "Leggi le nostre guide di viaggio in Egitto, consigli culturali e racconti sul Mar Rosso scritti dai nostri esperti locali.",
    },
  },
  faq: {
    en: {
      title: "Frequently Asked Questions",
      description:
        "Find answers to common questions about Egypt visas, tour bookings, payments, airport transfers, and travel safety.",
    },
    fr: {
      title: "Foire Aux Questions",
      description:
        "Trouvez les reponses aux questions frequentes sur les visas pour l'Egypte, les reservations, paiements et transferts.",
    },
    ru: {
      title: "Часто задаваемые вопросы",
      description:
        "Ответы на популярные вопросы о визах в Египет, бронировании туров, оплате, трансферах и безопасности.",
    },
    ro: {
      title: "Intrebari Frecvente",
      description:
        "Gaseste raspunsuri la cele mai frecvente intrebari despre vize, rezervari, plati, transferuri si siguranta in Egipt.",
    },
    it: {
      title: "Domande Frequenti",
      description:
        "Trova risposte alle domande piu comuni su visti per l'Egitto, prenotazioni, pagamenti, trasferimenti e sicurezza.",
    },
  },
  contact: {
    en: {
      title: "Contact Us",
      description:
        "Get in touch with Egypt Travel Swiss for custom Egypt itineraries, group bookings, WhatsApp concierge support, and inquiries.",
    },
    fr: {
      title: "Contactez-Nous",
      description:
        "Contactez Egypt Travel Swiss pour des itineraires sur mesure en Egypte, reservations de groupe et assistance WhatsApp.",
    },
    ru: {
      title: "Контакты",
      description:
        "Свяжитесь с Egypt Travel Swiss для подбора индивидуальных маршрутов по Египту и поддержки через WhatsApp.",
    },
    ro: {
      title: "Contact",
      description:
        "Contacteaza Egypt Travel Swiss pentru itinerarii personalizate in Egipt, rezervari de grup si asistenta rapida.",
    },
    it: {
      title: "Contattaci",
      description:
        "Contatta Egypt Travel Swiss per itinerari personalizzati in Egitto, prenotazioni di gruppo e supporto dedicato.",
    },
  },
};
