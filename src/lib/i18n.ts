import { useSyncExternalStore } from "react";

export const LOCALES = ["vi", "en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, { code: string; name: string }> = {
  vi: { code: "VI", name: "Tiếng Việt" },
  en: { code: "EN", name: "English" },
  fr: { code: "FR", name: "Français" },
};

const STORAGE_KEY = "heritage-locale-v1";
let currentLocale: Locale = "vi";
let initialized = false;
const listeners = new Set<() => void>();

function isLocale(value: unknown): value is Locale {
  return value === "vi" || value === "en" || value === "fr";
}

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "vi";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Ignore storage errors (private mode / blocked storage).
  }
  return "vi";
}

function getSnapshot(): Locale {
  if (!initialized && typeof window !== "undefined") {
    initialized = true;
    currentLocale = readStoredLocale();
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return "vi";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    const next = isLocale(e.newValue) ? e.newValue : "vi";
    if (next !== currentLocale) {
      currentLocale = next;
      if (typeof document !== "undefined") document.documentElement.lang = next;
      for (const l of listeners) l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setLocale(locale: Locale) {
  if (locale === currentLocale && initialized) return;
  initialized = true;
  currentLocale = locale;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage blocked; keep in-memory locale for this session.
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale;
  }
  for (const listener of listeners) listener();
}

/** Reactive locale hook, SSR-safe and synced across tabs. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export type UiCopy = {
  cursor: {
    drag: string;
    explore: string;
    watchMv: string;
    download: string;
    pass3d: string;
    play: string;
  };
  header: {
    navAria: string;
    langAria: string;
    journeyTab: string;
    arenaTab: string;
    scrubberAria: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    cta: string;
    statArtForms: string;
    statInstruments: string;
    statMvs: string;
    drumAlt: string;
    scrollHint: string;
  };
  journey: {
    chapterPrefix: string;
    stationPrefix: string;
    watchMvBtn: string;
    partTwo: string;
    instrumentHallAria: string;
    instrumentHallLines: [string, string, string];
    finaleAria: string;
    finaleKicker: string;
    finaleTitleStart: string;
    finaleTitleAccent: string;
    enterArenaBtn: string;
  };
  modal: {
    invalidUrl: string;
    fallbackHint: string;
    openYoutube: string;
  };
  pass: {
    defaultName: string;
    cardKicker: string;
    holderLabel: string;
    totalScoreLabel: string;
    conqueredLabel: string;
    nameLabel: string;
    rankLabel: string;
    nextRankHint: (missing: number, title: string) => string;
    topRankHint: string;
    downloadBtn: string;
    downloadError: string;
    pngTotalLabel: string;
    pngConqueredLabel: string;
    pngFooter: string;
    ranks: readonly [string, string, string, string];
  };
  arena: {
    pageTitle: string;
    kicker: string;
    titleStart: string;
    titleAccent: string;
    viewPassBtn: string;
    totalScore: string;
    rank: string;
    progress: string;
    gamesSuffix: (minScore: number) => string;
    bestLabel: string;
    conquered: string;
    notConquered: string;
    playAgain: string;
    start: string;
    backToJourney: string;
    lobbyBack: string;
    passShortBtn: string;
    passModalAria: string;
    closePassAria: string;
    passModalKicker: string;
    passModalTitleStart: string;
    passModalTitleAccent: string;
    summaryConquered: string;
    summaryCompleted: string;
    summaryBackLobby: string;
    cards: {
      speed: { title: string; subtitle: string };
      genre: { title: string; subtitle: string };
      match: { title: string; subtitle: string };
      quiz: { title: string; subtitle: string };
    };
    speed: {
      questionLabel: (current: number, total: number) => string;
      scoreLabel: (score: number) => string;
      heading: string;
      buildLabel: string;
      toneLabel: string;
      mvLabel: string;
      compareHeading: string;
      nextBtn: string;
      finishBtn: string;
      summaryDetail: (correct: number, total: number, bestCombo: number) => string;
    };
    genre: {
      stationLabel: (current: number, total: number) => string;
      correctLabel: (count: number) => string;
      heading: string;
      clueLabel: string;
      mvLabel: string;
      nextBtn: string;
      finishBtn: string;
      summaryDetail: (correct: number, total: number) => string;
    };
    match: {
      modeInstruments: string;
      modeStations: string;
      matchedLabel: string;
      movesLabel: (moves: number) => string;
      leftInstruments: string;
      leftStations: string;
      rightInstruments: string;
      rightStations: string;
      summaryDetail: (pairs: number, seconds: number, moves: number, mistakes: number) => string;
    };
    quiz: {
      questionLabel: (current: number, total: number) => string;
      correctLabel: (count: number) => string;
      heading: string;
      nextBtn: string;
      finishBtn: string;
      summaryDetail: (correct: number, total: number) => string;
    };
  };
  errors: {
    notFoundTitle: string;
    notFoundBody: string;
    errorTitle: string;
    errorBody: string;
    tryAgain: string;
    goHome: string;
  };
};

export const UI_COPY: Record<Locale, UiCopy> = {
  vi: {
    cursor: {
      drag: "KÉO",
      explore: "KHÁM PHÁ",
      watchMv: "XEM MV",
      download: "TẢI THẺ",
      pass3d: "THẺ 3D",
      play: "CHƠI",
    },
    header: {
      navAria: "Chuyển tab",
      langAria: "Chọn ngôn ngữ",
      journeyTab: "Hành Trình Di Sản",
      arenaTab: "Đấu Trường Di Sản",
      scrubberAria: "Thanh trường quyển",
    },
    hero: {
      kicker: "Cuộn tranh di sản số",
      subtitle: "Giao thoa âm nhạc truyền thống và hiện đại.",
      cta: "Bắt đầu cuộn tranh",
      statArtForms: "loại hình nghệ thuật",
      statInstruments: "nhạc cụ dân tộc",
      statMvs: "MV giao thoa",
      drumAlt: "Mặt trống đồng Đông Sơn",
      scrollHint: "Cuộn chuột hoặc kéo ngang để khám phá",
    },
    journey: {
      chapterPrefix: "Chương",
      stationPrefix: "Trạm",
      watchMvBtn: "Xem MV giao thoa",
      partTwo: "Phần II",
      instrumentHallAria: "Hành lang nhạc cụ dân tộc",
      instrumentHallLines: ["Hành lang", "Nhạc cụ", "Dân tộc"],
      finaleAria: "Thẻ Di Sản",
      finaleKicker: "Khép lại cuộn tranh",
      finaleTitleStart: "Thẻ Di Sản",
      finaleTitleAccent: "Số",
      enterArenaBtn: "Vào Đấu Trường Di Sản",
    },
    modal: {
      invalidUrl: "Không đọc được video từ đường dẫn này.",
      fallbackHint: "Video không phát được? Mở thẳng trên YouTube.",
      openYoutube: "Mở trực tiếp trên YouTube",
    },
    pass: {
      defaultName: "Lữ Khách Di Sản",
      cardKicker: "Thẻ Di Sản Số",
      holderLabel: "Người giữ thẻ",
      totalScoreLabel: "Tổng điểm",
      conqueredLabel: "Chinh phục",
      nameLabel: "Tên của bạn",
      rankLabel: "Danh hiệu",
      nextRankHint: (missing, title) => `Còn ${missing} điểm nữa để trở thành ${title}.`,
      topRankHint: "Bạn đã đạt danh hiệu cao nhất.",
      downloadBtn: "Tải Thẻ Di Sản (.PNG)",
      downloadError: "Chưa tạo được ảnh thẻ. Bạn thử bấm lại nhé.",
      pngTotalLabel: "TỔNG ĐIỂM TÍCH LŨY",
      pngConqueredLabel: "MINI-GAME CHINH PHỤC",
      pngFooter: "11 loại hình · 11 nhạc cụ · 22 MV giao thoa",
      ranks: [
        "Tân Binh Di Sản",
        "Nghệ Nhân Tập Sự",
        "Sứ Giả Giao Thoa",
        "Bậc Thầy Cổ Kim",
      ],
    },
    arena: {
      pageTitle: "Đấu Trường Di Sản — Traditions Meets Modernity",
      kicker: "Sảnh Đấu Trường",
      titleStart: "Đấu Trường",
      titleAccent: "Di Sản",
      viewPassBtn: "Xem Thẻ Di Sản 3D",
      totalScore: "Tổng điểm",
      rank: "Danh hiệu",
      progress: "Tiến độ chinh phục",
      gamesSuffix: (min) => `trò (≥ ${min}đ)`,
      bestLabel: "Cao nhất:",
      conquered: "Đã chinh phục",
      notConquered: "Chưa chinh phục",
      playAgain: "Chơi lại",
      start: "Bắt đầu",
      backToJourney: "Về Hành Trình Di Sản",
      lobbyBack: "Sảnh Đấu Trường",
      passShortBtn: "Thẻ Di Sản 3D",
      passModalAria: "Thẻ Di Sản Số 3D",
      closePassAria: "Đóng Thẻ Di Sản",
      passModalKicker: "Thẻ Di Sản Số 3D",
      passModalTitleStart: "Dấu ấn",
      passModalTitleAccent: "của bạn",
      summaryConquered: "Đã chinh phục thử thách",
      summaryCompleted: "Hoàn thành thử thách",
      summaryBackLobby: "Về Sảnh Đấu Trường",
      cards: {
        speed: {
          title: "Nhận diện nhạc cụ",
          subtitle: "Đọc gợi ý cấu tạo & bộ nhạc cụ, chọn nhanh trong 15 giây để giữ chuỗi Combo.",
        },
        genre: {
          title: "Đoán loại hình âm nhạc",
          subtitle: "Từ nét diễn xướng và vùng miền, gọi tên đúng 1 trong 11 di sản cổ truyền.",
        },
        match: {
          title: "Ghép đôi di sản",
          subtitle: "Hai chế độ nối cặp: Nhạc cụ ↔ Hình & Bộ hoặc Loại hình ↔ Vùng miền.",
        },
        quiz: {
          title: "Thử thách kiến thức",
          subtitle: "10 câu trắc nghiệm về lịch sử, nhạc khí và những MV giao thoa đương đại.",
        },
      },
      speed: {
        questionLabel: (c, t) => `Câu ${c}/${t}`,
        scoreLabel: (s) => `Điểm: ${s}`,
        heading: "Nhận diện nhạc cụ truyền thống",
        buildLabel: "Cấu tạo: ",
        toneLabel: "Sắc thái: ",
        mvLabel: "MV giao thoa tiêu biểu:",
        compareHeading: "Phân biệt 4 nhạc cụ trong câu hỏi:",
        nextBtn: "Câu tiếp theo",
        finishBtn: "Xem kết quả",
        summaryDetail: (c, t, b) =>
          `Trả lời đúng ${c}/${t} nhạc cụ · Chuỗi Combo cao nhất: ${b}.`,
      },
      genre: {
        stationLabel: (c, t) => `Trạm ${c}/${t}`,
        correctLabel: (n) => `Đúng: ${n}`,
        heading: "Đoán loại hình âm nhạc cổ truyền",
        clueLabel: "Gợi ý diễn xướng: ",
        mvLabel: "MV tiêu biểu:",
        nextBtn: "Câu tiếp theo",
        finishBtn: "Xem kết quả",
        summaryDetail: (c, t) => `Đoán đúng ${c}/${t} loại hình nghệ thuật truyền thống.`,
      },
      match: {
        modeInstruments: "(A) Nhạc cụ ↔ Hình & Bộ",
        modeStations: "(B) Loại hình ↔ Vùng miền",
        matchedLabel: "Đã nối:",
        movesLabel: (m) => `Lượt: ${m}`,
        leftInstruments: "Tên nhạc cụ",
        leftStations: "Loại hình nghệ thuật",
        rightInstruments: "Hình minh họa & Nhóm bộ",
        rightStations: "Vùng miền & Tác phẩm",
        summaryDetail: (p, s, m, e) =>
          `Hoàn thành ${p} cặp trong ${s} giây · ${m} lượt chọn (${e} lần ghép nhầm).`,
      },
      quiz: {
        questionLabel: (c, t) => `Câu ${c}/${t}`,
        correctLabel: (n) => `Đúng: ${n}`,
        heading: "Thử thách kiến thức",
        nextBtn: "Câu tiếp theo",
        finishBtn: "Xem kết quả",
        summaryDetail: (c, t) =>
          `Trả lời đúng ${c}/${t} câu hỏi di sản & giao thoa đương đại.`,
      },
    },
    errors: {
      notFoundTitle: "Không tìm thấy trang",
      notFoundBody: "Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.",
      errorTitle: "Không thể tải trang này",
      errorBody: "Đã xảy ra sự cố ngoài ý muốn. Bạn có thể thử tải lại hoặc quay về trang chủ.",
      tryAgain: "Thử lại",
      goHome: "Về trang chủ",
    },
  },

  en: {
    cursor: {
      drag: "DRAG",
      explore: "EXPLORE",
      watchMv: "WATCH",
      download: "SAVE",
      pass3d: "3D PASS",
      play: "PLAY",
    },
    header: {
      navAria: "Navigation",
      langAria: "Select language",
      journeyTab: "Heritage Journey",
      arenaTab: "Heritage Arena",
      scrubberAria: "Scroll timeline",
    },
    hero: {
      kicker: "Digital Heritage Scroll",
      subtitle: "Where Vietnamese traditional music meets contemporary sound.",
      cta: "Begin the Scroll",
      statArtForms: "traditional art forms",
      statInstruments: "folk instruments",
      statMvs: "fusion music videos",
      drumAlt: "Dong Son Bronze Drum Face",
      scrollHint: "Scroll or drag horizontally to explore",
    },
    journey: {
      chapterPrefix: "Chapter",
      stationPrefix: "Station",
      watchMvBtn: "Watch Fusion MV",
      partTwo: "Part II",
      instrumentHallAria: "Gallery of Traditional Instruments",
      instrumentHallLines: ["Gallery of", "Traditional", "Instruments"],
      finaleAria: "Digital Heritage Pass",
      finaleKicker: "Closing the Scroll",
      finaleTitleStart: "Digital Heritage",
      finaleTitleAccent: "Pass",
      enterArenaBtn: "Enter Heritage Arena",
    },
    modal: {
      invalidUrl: "Unable to load video from this link.",
      fallbackHint: "Video won't play? Open it directly on YouTube.",
      openYoutube: "Open directly on YouTube",
    },
    pass: {
      defaultName: "Heritage Traveler",
      cardKicker: "Digital Heritage Pass",
      holderLabel: "Cardholder",
      totalScoreLabel: "Total Score",
      conqueredLabel: "Conquered",
      nameLabel: "Your Name",
      rankLabel: "Title",
      nextRankHint: (missing, title) => `${missing} more points to become ${title}.`,
      topRankHint: "You have achieved the highest title.",
      downloadBtn: "Download Heritage Pass (.PNG)",
      downloadError: "Could not generate the pass image. Please try again.",
      pngTotalLabel: "TOTAL SCORE",
      pngConqueredLabel: "CHALLENGES CONQUERED",
      pngFooter: "11 art forms · 11 instruments · 22 fusion MVs",
      ranks: [
        "Heritage Initiate",
        "Apprentice Artisan",
        "Fusion Ambassador",
        "Master of Past & Present",
      ],
    },
    arena: {
      pageTitle: "Heritage Arena — Traditions Meets Modernity",
      kicker: "Arena Lobby",
      titleStart: "Heritage",
      titleAccent: "Arena",
      viewPassBtn: "View 3D Heritage Pass",
      totalScore: "Total Score",
      rank: "Title",
      progress: "Conquest Progress",
      gamesSuffix: (min) => `games (≥ ${min} pts)`,
      bestLabel: "Best:",
      conquered: "Conquered",
      notConquered: "Not conquered",
      playAgain: "Play Again",
      start: "Start",
      backToJourney: "Back to Heritage Journey",
      lobbyBack: "Arena Lobby",
      passShortBtn: "3D Heritage Pass",
      passModalAria: "3D Digital Heritage Pass",
      closePassAria: "Close Heritage Pass",
      passModalKicker: "3D Digital Heritage Pass",
      passModalTitleStart: "Your",
      passModalTitleAccent: "Legacy",
      summaryConquered: "Challenge Conquered",
      summaryCompleted: "Challenge Completed",
      summaryBackLobby: "Back to Arena Lobby",
      cards: {
        speed: {
          title: "Instrument Sprint",
          subtitle: "Read structural & family clues and pick within 15 seconds to build a Combo streak.",
        },
        genre: {
          title: "Guess the Art Form",
          subtitle: "From performance style and region, identify 1 of 11 traditional Vietnamese heritages.",
        },
        match: {
          title: "Heritage Matching",
          subtitle: "Two pairing modes: Instrument ↔ Visual & Family, or Art Form ↔ Region.",
        },
        quiz: {
          title: "Knowledge Challenge",
          subtitle: "10 multiple-choice questions on history, instruments, and contemporary fusion MVs.",
        },
      },
      speed: {
        questionLabel: (c, t) => `Question ${c}/${t}`,
        scoreLabel: (s) => `Score: ${s}`,
        heading: "Identify the Traditional Instrument",
        buildLabel: "Structure: ",
        toneLabel: "Timbre: ",
        mvLabel: "Featured fusion MV:",
        compareHeading: "Compare the 4 instruments in this question:",
        nextBtn: "Next Question",
        finishBtn: "View Results",
        summaryDetail: (c, t, b) =>
          `Identified ${c}/${t} instruments correctly · Highest Combo: ${b}.`,
      },
      genre: {
        stationLabel: (c, t) => `Station ${c}/${t}`,
        correctLabel: (n) => `Correct: ${n}`,
        heading: "Guess the Traditional Art Form",
        clueLabel: "Performance clue: ",
        mvLabel: "Featured MV:",
        nextBtn: "Next Question",
        finishBtn: "View Results",
        summaryDetail: (c, t) => `Guessed ${c}/${t} traditional art forms correctly.`,
      },
      match: {
        modeInstruments: "(A) Instrument ↔ Visual & Family",
        modeStations: "(B) Art Form ↔ Region",
        matchedLabel: "Matched:",
        movesLabel: (m) => `Moves: ${m}`,
        leftInstruments: "Instrument Name",
        leftStations: "Art Form",
        rightInstruments: "Illustration & Family",
        rightStations: "Region & Featured Work",
        summaryDetail: (p, s, m, e) =>
          `Matched ${p} pairs in ${s}s · ${m} attempts (${e} mismatches).`,
      },
      quiz: {
        questionLabel: (c, t) => `Question ${c}/${t}`,
        correctLabel: (n) => `Correct: ${n}`,
        heading: "Knowledge Challenge",
        nextBtn: "Next Question",
        finishBtn: "View Results",
        summaryDetail: (c, t) =>
          `Answered ${c}/${t} heritage & contemporary fusion questions correctly.`,
      },
    },
    errors: {
      notFoundTitle: "Page not found",
      notFoundBody: "The page you're looking for doesn't exist or has been moved.",
      errorTitle: "This page didn't load",
      errorBody: "Something went wrong on our end. You can try refreshing or head back home.",
      tryAgain: "Try again",
      goHome: "Go home",
    },
  },

  fr: {
    cursor: {
      drag: "GLISSER",
      explore: "VOIR",
      watchMv: "VOIR MV",
      download: "CARTE",
      pass3d: "CARTE 3D",
      play: "JOUER",
    },
    header: {
      navAria: "Navigation",
      langAria: "Choisir la langue",
      journeyTab: "Parcours du Patrimoine",
      arenaTab: "Arène du Patrimoine",
      scrubberAria: "Frise du parcours",
    },
    hero: {
      kicker: "Rouleau Numérique du Patrimoine",
      subtitle: "La rencontre entre musique traditionnelle vietnamienne et modernité.",
      cta: "Dérouler le parchemin",
      statArtForms: "arts traditionnels",
      statInstruments: "instruments folkloriques",
      statMvs: "clips fusion",
      drumAlt: "Face du tambour de bronze de Đông Sơn",
      scrollHint: "Faites défiler ou glissez pour explorer",
    },
    journey: {
      chapterPrefix: "Chapitre",
      stationPrefix: "Étape",
      watchMvBtn: "Voir le clip fusion",
      partTwo: "Partie II",
      instrumentHallAria: "Galerie des instruments traditionnels",
      instrumentHallLines: ["Galerie des", "Instruments", "Traditionnels"],
      finaleAria: "Carte du Patrimoine Numérique",
      finaleKicker: "Clôture du parchemin",
      finaleTitleStart: "Carte du Patrimoine",
      finaleTitleAccent: "Numérique",
      enterArenaBtn: "Entrer dans l'Arène",
    },
    modal: {
      invalidUrl: "Impossible de charger la vidéo depuis ce lien.",
      fallbackHint: "La vidéo ne se lance pas ? Ouvrez-la directement sur YouTube.",
      openYoutube: "Ouvrir sur YouTube",
    },
    pass: {
      defaultName: "Voyageur du Patrimoine",
      cardKicker: "Carte du Patrimoine",
      holderLabel: "Titulaire",
      totalScoreLabel: "Score total",
      conqueredLabel: "Défis réussis",
      nameLabel: "Votre nom",
      rankLabel: "Titre",
      nextRankHint: (missing, title) => `Encore ${missing} points pour devenir ${title}.`,
      topRankHint: "Vous avez atteint le titre suprême.",
      downloadBtn: "Télécharger la Carte (.PNG)",
      downloadError: "Impossible de générer l'image. Veuillez réessayer.",
      pngTotalLabel: "SCORE TOTAL",
      pngConqueredLabel: "DÉFIS CONQUIS",
      pngFooter: "11 arts · 11 instruments · 22 clips fusion",
      ranks: [
        "Novice du Patrimoine",
        "Artisan Apprenti",
        "Ambassadeur Fusion",
        "Maître Ancien & Moderne",
      ],
    },
    arena: {
      pageTitle: "Arène du Patrimoine — Traditions Meets Modernity",
      kicker: "Hall de l'Arène",
      titleStart: "Arène du",
      titleAccent: "Patrimoine",
      viewPassBtn: "Voir la Carte 3D",
      totalScore: "Score total",
      rank: "Titre",
      progress: "Progression",
      gamesSuffix: (min) => `jeux (≥ ${min} pts)`,
      bestLabel: "Record :",
      conquered: "Conquis",
      notConquered: "À conquérir",
      playAgain: "Rejouer",
      start: "Commencer",
      backToJourney: "Retour au Parcours",
      lobbyBack: "Hall de l'Arène",
      passShortBtn: "Carte 3D",
      passModalAria: "Carte du Patrimoine 3D",
      closePassAria: "Fermer la carte",
      passModalKicker: "Carte du Patrimoine 3D",
      passModalTitleStart: "Votre",
      passModalTitleAccent: "Empreinte",
      summaryConquered: "Défi conquis",
      summaryCompleted: "Défi terminé",
      summaryBackLobby: "Retour au Hall",
      cards: {
        speed: {
          title: "Reconnaître l'instrument",
          subtitle: "Lisez les indices de facture et de famille, répondez en 15 s pour enchaîner les Combos.",
        },
        genre: {
          title: "Deviner l'art musical",
          subtitle: "À partir du style scénique et de la région, identifiez 1 des 11 patrimoines vietnamiens.",
        },
        match: {
          title: "Paires du patrimoine",
          subtitle: "Deux modes d'association : Instrument ↔ Visuel & Famille, ou Art ↔ Région.",
        },
        quiz: {
          title: "Défi de connaissances",
          subtitle: "10 questions sur l'histoire, les instruments et les clips fusion contemporains.",
        },
      },
      speed: {
        questionLabel: (c, t) => `Question ${c}/${t}`,
        scoreLabel: (s) => `Score : ${s}`,
        heading: "Identifier l'instrument traditionnel",
        buildLabel: "Facture : ",
        toneLabel: "Timbre : ",
        mvLabel: "Clip fusion emblématique :",
        compareHeading: "Comparer les 4 instruments de la question :",
        nextBtn: "Question suivante",
        finishBtn: "Voir les résultats",
        summaryDetail: (c, t, b) =>
          `${c}/${t} instruments reconnus · Meilleur Combo : ${b}.`,
      },
      genre: {
        stationLabel: (c, t) => `Étape ${c}/${t}`,
        correctLabel: (n) => `Bonnes réponses : ${n}`,
        heading: "Deviner l'art musical traditionnel",
        clueLabel: "Indice scénique : ",
        mvLabel: "Clip emblématique :",
        nextBtn: "Question suivante",
        finishBtn: "Voir les résultats",
        summaryDetail: (c, t) => `${c}/${t} arts traditionnels devinés correctement.`,
      },
      match: {
        modeInstruments: "(A) Instrument ↔ Visuel & Famille",
        modeStations: "(B) Art ↔ Région",
        matchedLabel: "Associés :",
        movesLabel: (m) => `Coups : ${m}`,
        leftInstruments: "Nom de l'instrument",
        leftStations: "Art traditionnel",
        rightInstruments: "Illustration & Famille",
        rightStations: "Région & Œuvre",
        summaryDetail: (p, s, m, e) =>
          `${p} paires associées en ${s} s · ${m} essais (${e} erreurs).`,
      },
      quiz: {
        questionLabel: (c, t) => `Question ${c}/${t}`,
        correctLabel: (n) => `Bonnes réponses : ${n}`,
        heading: "Défi de connaissances",
        nextBtn: "Question suivante",
        finishBtn: "Voir les résultats",
        summaryDetail: (c, t) =>
          `${c}/${t} bonnes réponses sur le patrimoine et la fusion contemporaine.`,
      },
    },
    errors: {
      notFoundTitle: "Page introuvable",
      notFoundBody: "La page que vous cherchez n'existe pas ou a été déplacée.",
      errorTitle: "Impossible de charger cette page",
      errorBody: "Une erreur est survenue. Vous pouvez réessayer ou retourner à l'accueil.",
      tryAgain: "Réessayer",
      goHome: "Retour à l'accueil",
    },
  },
};

export function useUi(): UiCopy {
  const locale = useLocale();
  return UI_COPY[locale];
}
