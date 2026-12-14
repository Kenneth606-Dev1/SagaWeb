import {
  chapters,
  instrumentClues,
  instrumentFamilies,
  instruments,
  milestones,
  quizQuestions,
  stationClues,
  stations,
  type Chapter,
  type Instrument,
  type QuizQuestion,
  type Station,
} from "@/data/heritageData";
import type { Locale } from "@/lib/i18n";

type LocalizedData = {
  chapters: Record<string, Pick<Chapter, "label" | "titleLines" | "intro">>;
  stations: Record<string, Pick<Station, "name" | "feature">>;
  instrumentFamilies: Record<string, string>;
  instruments: Record<string, Pick<Instrument, "name" | "feature">>;
  milestones: Record<string, string>;
  instrumentClues: Record<string, { build: string; tone: string }>;
  stationClues: Record<string, string>;
  quizQuestions: Record<string, Pick<QuizQuestion, "topic" | "question" | "options" | "explain">>;
};

const EN_DATA: LocalizedData = {
  chapters: {
    "bac-bo": {
      label: "Northern Vietnam",
      titleLines: ["Northern Delta", "& Ancestral Land"],
      intro:
        "From Kinh Bắc Quan họ duets to village Chèo courtyards, communal halls, and the Hùng Kings Temple — where Vietnam's oldest melodies meet electronic beats.",
    },
    "mien-trung": {
      label: "Central Vietnam",
      titleLines: ["Central Vietnam", "& Imperial Court"],
      intro:
        "The solemn refinement of Huế court music and the witty calls of Bài chòi festivals step together into contemporary arrangements.",
    },
    "nam-bo": {
      label: "Southern Vietnam",
      titleLines: ["Southern", "Mekong Delta"],
      intro:
        "Alluvial orchards, heartfelt Vọng cổ cadences, and free-spirited Đờn ca tài tử ensembles reimagined over modern grooves.",
    },
    "tay-nguyen": {
      label: "Highlands & Northern Mountains",
      titleLines: ["Central Highlands", "& Northern", "Mountains"],
      intro:
        "Resonant highland gongs and mountain Đàn tính lutes ignite into electrifying festival energy.",
    },
  },
  stations: {
    "quan-ho": {
      name: "Quan họ Bắc Ninh Folk Singing",
      feature:
        "Draws on Kinh Bắc's signature antiphonal courtship singing and crisp vocal ornaments; revives tứ thân robes, quai thao hats, betel-offering customs, and festive community spirit.",
    },
    "ca-tru": {
      name: "Ca trù Chamber Singing",
      feature:
        "Inherits refined vocal techniques (rounded diction, breath control, vibrato, and crisp ornamentation) grounded in traditional Ca trù clapper rhythms amid aristocratic elegance and modern electronica.",
    },
    "hat-xoan": {
      name: "Phú Thọ Xoan Singing",
      feature:
        'Blends authentic ceremonial and festival Xoan verses from the Ancestral Land (with its signature "í a" vocalization) with drums, electronica, and Rap at the Hùng Kings Temple and Long Cốc tea hills.',
    },
    cheo: {
      name: "Chèo Folk Theatre",
      feature:
        "Channels the bold, flirtatious yet freedom-seeking persona of Thị Mầu alongside Northern Chèo's witty satire and agile vocal phrasing over a hard-hitting electronic arrangement.",
    },
    tuong: {
      name: "Tuồng (Classical Opera)",
      feature:
        "Recreats Tuồng's stylized symbolism, elaborate costumes, dramatic makeup, regal movement, and spiritual depth within a contemporary musical soundscape.",
    },
    "nha-nhac": {
      name: "Huế Royal Court Music (Nhã nhạc)",
      feature:
        "Preserves the dignity, discipline, and classical court repertoire of imperial Huế through a traditional instrumental ensemble in a fresh modern arrangement.",
    },
    "bai-choi": {
      name: "Bài chòi Folk Art",
      feature:
        "Brings the charming, earthy, and witty card-calling chants of Central Vietnam's festival callers (anh hiệu, chị hiệu) and interactive fairground spirit onto an upbeat track.",
    },
    "don-ca-tai-tu": {
      name: "Southern Amateur Music (Đờn ca tài tử)",
      feature:
        "Captures the unhurried, open-hearted warmth of Southern orchard gatherings through graceful vocal inflections woven with lyrical traditional strings.",
    },
    "cai-luong": {
      name: "Cải lương Reformed Theatre",
      feature:
        "Weaves the soulful Vọng cổ cadence, narrative phrasing, and high drama of Southern Cải lương theatre into contemporary rhythms.",
    },
    "cong-chieng-tay-nguyen": {
      name: "Central Highlands Gong Culture",
      feature:
        "Transforms the driving rhythms, resonant bronze overtones, and fiery communal festival spirit of the Central Highlands into explosive electronic dance energy.",
    },
    then: {
      name: "Then Ritual Practice (Tày, Nùng, Thái)",
      feature:
        "Pairs the rustic timbre of the Đàn tính lute, rhythmic storytelling vocals, and courtship charm of northern mountain villages with Trap and Hip-hop.",
    },
  },
  instrumentFamilies: {
    day: "Strings",
    hoi: "Winds",
    go: "Percussion",
  },
  instruments: {
    "dan-bau": {
      name: "Đàn bầu (Monochord)",
      feature:
        'A single-string zither whose supple pitch-bending stem produces lingering, deeply expressive vibrato — like the voice of the heart.',
    },
    "dan-tranh": {
      name: "Đàn tranh (16-String Zither)",
      feature:
        "Limpid plucked notes, shimmering tremolos, bends, and rapid glissandos evoke nostalgia over a Pop Ballad foundation.",
    },
    "dan-nguyet": {
      name: "Đàn nguyệt (Moon Lute)",
      feature:
        "Bright, resonant, and crisp tones lead folk melodies seamlessly into modern electronic rhythms.",
    },
    "dan-nhi": {
      name: "Đàn nhị (Two-String Fiddle)",
      feature:
        "Long, poignant bowed phrases echo the human singing voice when set alongside driving Rap and EDM beats.",
    },
    "dan-day": {
      name: "Đàn đáy (Long-Necked Lute)",
      feature:
        "Warm, earthy low tones rooted in Ca trù and Chầu văn accompaniment lend an ancient, sacred depth.",
    },
    "sao-truc": {
      name: "Sáo trúc (Bamboo Flute)",
      feature:
        "Pure, soaring flute melodies weave a romantic, period-drama atmosphere in striking contrast to electronic drums.",
    },
    khen: {
      name: "Khèn (Free-Reed Mouth Organ)",
      feature:
        "Vibrant, driving multi-pipe harmonies brimming with Northwestern mountain festival vitality in a Pop/Dance setting.",
    },
    "ken-bau": {
      name: "Kèn bầu (Vietnamese Oboe)",
      feature:
        "Powerful, ringing, ceremonial timbre cuts cleanly through the mix and elevates electronic climaxes.",
    },
    trong: {
      name: "Trống (Traditional Drum)",
      feature:
        "Commanding percussion holds the pulse and injects raw theatrical momentum into contemporary arrangements.",
    },
    "cong-chieng": {
      name: "Cồng, chiêng (Bronze Gongs)",
      feature:
        "Solemn, far-carrying bronze resonance awakens a sense of gathering and shared community pride.",
    },
    phach: {
      name: "Phách (Bamboo Clappers)",
      feature:
        "Crisp, sharp bamboo-and-wood strikes define the rhythmic framework and transform into inventive percussion layers.",
    },
  },
  milestones: {
    "khai-mac": "Opening",
    "bac-bo": "North",
    "mien-trung": "Central",
    "nam-bo": "South",
    "tay-nguyen": "Highlands & North Mts",
    "nhac-cu": "11 Instruments",
    "the-di-san": "Heritage Pass",
  },
  instrumentClues: {
    "dan-bau": {
      build: "A single string stretched over a long soundbox, tipped with a flexible bamboo rod and gourd resonator.",
      tone: "Lingering, soulful vibrato shaped by gently flexing and releasing the rod.",
    },
    "dan-tranh": {
      build: "An elongated arched soundbox with many strings resting across a row of A-shaped movable bridges.",
      tone: "Clear and graceful, rich in shimmering tremolos, bends, and swift ornaments.",
    },
    "dan-nguyet": {
      build: "A full-moon circular soundbox, long fretted neck, and two strings.",
      tone: "Resonant, bright, and decisive — ideal for leading folk melodies.",
    },
    "dan-nhi": {
      build: "Two strings, a small snakeskin-covered resonator, played with a horsehair bow threaded between the strings.",
      tone: "Sustained, poignant, and remarkably close to the human singing voice.",
    },
    "dan-day": {
      build: "A trapezoidal open-backed soundbox, an unusually long neck, and three strings.",
      tone: "Deep, warm, rustic, archaic, and ceremonial.",
    },
    "sao-truc": {
      build: "A hollow bamboo tube pierced with finger holes and played transversely.",
      tone: "Crystal-clear and soaring, evoking poetic, timeless landscapes.",
    },
    khen: {
      build: "Multiple bamboo pipes of varying lengths passing through a wooden windchest; sounds on both inhale and exhale.",
      tone: "Lively, pulsing, and brimming with Northwestern highland festival energy.",
    },
    "ken-bau": {
      build: "A conical wooden tube with finger holes, a double reed, and a gourd-shaped bell.",
      tone: "Loud, piercing, bold, and steeped in ritual majesty.",
    },
    trong: {
      build: "A round wooden shell topped with taut animal hide, struck with drumsticks or bare hands.",
      tone: "Driving and powerful, propelling the entire ensemble forward.",
    },
    "cong-chieng": {
      build: "A cast bronze circular disc, bossed or flat, suspended and struck with a mallet.",
      tone: "Far-reaching, sustained, and solemn, summoning the community together.",
    },
    phach: {
      build: "A strip of bamboo or hardwood resting on a small table, struck with two slender beaters.",
      tone: "Crisp, incisive, and dry, anchoring the rhythmic cycle for the singer.",
    },
  },
  stationClues: {
    "quan-ho":
      "Male and female singers (liền anh, liền chị) trade poetic courtship duets in Kinh Bắc, wearing tứ thân robes and quai thao hats while offering betel leaves.",
    "ca-tru":
      "A female vocalist sings while striking bamboo clappers, accompanied by a three-string long-necked lute and a praise-drum referee in a refined salon.",
    "hat-xoan":
      'Early-spring communal-house singing in the Ancestral Land, tied to Hùng Kings worship and its hallmark "í a" vocalization.',
    cheo: "Northern village-courtyard folk theatre brimming with witty satire, famed for spirited heroines longing for freedom such as Thị Mầu.",
    tuong:
      "Highly stylized classical theatre featuring bold painted masks, commanding body language, and heroic grandeur.",
    "nha-nhac":
      "Scholarly, solemn, and strictly codified court music performed during imperial ceremonies beside the Perfume River.",
    "bai-choi":
      "A springtime Central Vietnamese folk game: players sit in bamboo huts listening to witty callers chant riddles before announcing each card.",
    "don-ca-tai-tu":
      "Informal, open-hearted chamber singing and string playing enjoyed by Southern Mekong orchard communities during leisure hours.",
    "cai-luong":
      "Expressive Southern musical theatre renowned for narrative emotion, dramatic flair, and the iconic Vọng cổ song form.",
    "cong-chieng-tay-nguyen":
      "A communal mountain festival where circles of dancers move around a crackling fire to surging waves of bronze resonance.",
    then: "Ritual narrative singing accompanied by the Đàn tính lute in ethnic villages of Vietnam's northern highlands.",
  },
  quizQuestions: {
    "q-bac-bling": {
      topic: "Fusion Works",
      question: 'Which heritage art form inspires Hòa Minzy\'s MV "Bắc Bling (Bắc Ninh)"?',
      options: [
        "Phú Thọ Xoan Singing",
        "Quan họ Bắc Ninh Folk Singing",
        "Ca trù Chamber Singing",
        "Chèo Folk Theatre",
      ],
      explain:
        '"Bắc Bling" brings Kinh Bắc courtship duets, tứ thân robes, quai thao hats, and Quan họ\'s betel-offering tradition into a modern arrangement.',
    },
    "q-unesco-2003": {
      topic: "History",
      question:
        "Which was Vietnam's first Intangible Cultural Heritage inscribed by UNESCO, in 2003?",
      options: [
        "Central Highlands Gong Culture",
        "Ca trù Chamber Singing",
        "Huế Royal Court Music (Nhã nhạc)",
        "Southern Amateur Music (Đờn ca tài tử)",
      ],
      explain:
        "Huế Royal Court Music (Nhã nhạc) was recognized by UNESCO in 2003, inaugurating Vietnam's intangible heritage list; Central Highlands Gong Culture followed in 2005.",
    },
    "q-mot-day": {
      topic: "Instruments",
      question:
        "Which instrument has only one string and creates expressive vibrato by flexing its rod?",
      options: [
        "Đàn nhị (Two-String Fiddle)",
        "Đàn nguyệt (Moon Lute)",
        "Đàn đáy (Long-Necked Lute)",
        "Đàn bầu (Monochord)",
      ],
      explain:
        'The Đàn bầu is a single-string monochord; its haunting vibrato shines in "Sóng Gió" by K-ICM x Jack.',
    },
    "q-i-a": {
      topic: "Cultural Signatures",
      question:
        'The signature "í a" vocalization and ceremonial/festival verses belong to which art form?',
      options: [
        "Phú Thọ Xoan Singing",
        "Quan họ Bắc Ninh Folk Singing",
        "Chèo Folk Theatre",
        "Tuồng (Classical Opera)",
      ],
      explain:
        'Xoan singing hails from Phú Thọ. "Trò Chơi í a Trời Cho" by Hà Myo x Thế Phương VBK blends authentic "í a" lines with EDM and Rap at the Hùng Kings Temple.',
    },
    "q-sao-truc": {
      topic: "Fusion Works",
      question:
        "Soaring bamboo flute melodies weave a period-drama mood in which Sơn Tùng M-TP music video?",
      options: ["Sóng Gió", "Lạc Trôi", "Mời Trầu", "Trống Cơm"],
      explain:
        'In "Lạc Trôi", the pure bamboo flute contrasts sharply with electronic drums to evoke a romantic historical fantasy.',
    },
    "q-anh-hieu": {
      topic: "Cultural Signatures",
      question:
        "Witty callers (anh hiệu, chị hiệu) chanting verses to draw cards are the soul of which folk art?",
      options: [
        "Huế Royal Court Music (Nhã nhạc)",
        "Cải lương Reformed Theatre",
        "Bài chòi Folk Art",
        "Then Ritual Practice",
      ],
      explain:
        'Bài chòi is a beloved Central Vietnamese festival game; Tố My\'s "Ngẫu Hứng Bài Chòi" sets its playful chants to an energetic beat.',
    },
    "q-bo-hoi": {
      topic: "Instruments",
      question: "Which of the following instruments belongs to the Winds family?",
      options: [
        "Đàn tranh (16-String Zither)",
        "Phách (Bamboo Clappers)",
        "Cồng, chiêng (Bronze Gongs)",
        "Khèn (Free-Reed Mouth Organ)",
      ],
      explain:
        "Khèn belongs to the Winds family alongside Sáo trúc and Kèn bầu. Đàn tranh is a String instrument; Phách and Cồng, chiêng are Percussion.",
    },
    "q-dan-tinh": {
      topic: "Cultural Signatures",
      question:
        "The rustic timbre of the Đàn tính lute is closely tied to which northern mountain heritage?",
      options: [
        "Then Ritual Practice (Tày, Nùng, Thái)",
        "Central Highlands Gong Culture",
        "Southern Amateur Music (Đờn ca tài tử)",
        "Ca trù Chamber Singing",
      ],
      explain:
        'Then is the storytelling ritual accompanied by the Đàn tính lute of the Tày, Nùng, and Thái peoples; Double2T x Masew\'s "À Lôi" fuses it with Trap/Hip-hop.',
    },
    "q-vong-co": {
      topic: "Fusion Works",
      question:
        '"Mashup Túy Âm x Lục Hải Vi Vương" by Phương Mỹ Chi x DTAP draws on Vọng cổ vocals from which theatre?',
      options: [
        "Chèo Folk Theatre",
        "Tuồng (Classical Opera)",
        "Cải lương Reformed Theatre",
        "Bài chòi Folk Art",
      ],
      explain:
        "The mashup harnesses the Vọng cổ phrasing, expressive storytelling, and theatrical drama of Southern Cải lương.",
    },
    "q-dan-day": {
      topic: "Instruments",
      question:
        "The deep, archaic Đàn đáy lute is the signature accompanying instrument of which tradition?",
      options: [
        "Quan họ Bắc Ninh Folk Singing",
        "Ca trù Chamber Singing",
        "Phú Thọ Xoan Singing",
        "Huế Royal Court Music (Nhã nhạc)",
      ],
      explain:
        'Đàn đáy accompaniment is integral to Ca trù and Chầu văn; in "Hầu Quạt" by Hoàng Thùy Linh and Đen, it adds an ancient, sacred resonance.',
    },
  },
};

const FR_DATA: LocalizedData = {
  chapters: {
    "bac-bo": {
      label: "Nord du Vietnam",
      titleLines: ["Delta du Nord", "& Terre Ancestrale"],
      intro:
        "Des chants alternés Quan họ du Kinh Bắc aux scènes de Chèo, maisons communales et temple des Rois Hùng — là où les plus anciennes mélodies rencontrent les rythmes électroniques.",
    },
    "mien-trung": {
      label: "Centre du Vietnam",
      titleLines: ["Centre du Vietnam", "& Cour Impériale"],
      intro:
        "La solennité du Nhã nhạc de Huế et l'esprit malicieux des joutes de Bài chòi entrent ensemble dans la musique contemporaine.",
    },
    "nam-bo": {
      label: "Sud du Vietnam",
      titleLines: ["Sud & Delta", "du Mékong"],
      intro:
        "Vergers alluviaux, cadences de Vọng cổ et liberté du Đờn ca tài tử réinventés sur des pulsations actuelles.",
    },
    "tay-nguyen": {
      label: "Hauts Plateaux & Montagnes",
      titleLines: ["Hauts Plateaux", "& Montagnes", "du Nord"],
      intro:
        "Les gongs des forêts profondes et le luth Đàn tính des villages s'embrasent en une énergie festive électrisante.",
    },
  },
  stations: {
    "quan-ho": {
      name: "Chant populaire Quan họ de Bắc Ninh",
      feature:
        "Puise dans les chants galants alternés du Kinh Bắc et leurs ornements vocaux précis ; fait revivre la tunique tứ thân, le chapeau quai thao, l'offrande du bétel et l'esprit de fête communautaire.",
    },
    "ca-tru": {
      name: "Chant de chambre Ca trù",
      feature:
        "Hérite d'une technique vocale raffinée (diction ronde, maîtrise du souffle, vibrato, ornementation ciselée) ancrée dans les rythmes de claquettes du Ca trù, entre noblesse classique et électro.",
    },
    "hat-xoan": {
      name: "Chant Xoan de Phú Thọ",
      feature:
        'Mêle les vers rituels et festifs authentiques de la Terre ancestrale (avec le célèbre vocalise « í a ») aux tambours, à l\'électro et au Rap au temple des Rois Hùng et sur les collines de thé de Long Cốc.',
    },
    cheo: {
      name: "Théâtre populaire Chèo",
      feature:
        "Incarne la figure audacieuse, espiègle et éprise de liberté de Thị Mầu, portée par la satire savoureuse et les inflexions du Chèo du Nord sur un arrangement électronique percutant.",
    },
    tuong: {
      name: "Opéra classique Tuồng (Hát bội)",
      feature:
        "Recrée la symbolique stylisée, les costumes somptueux, le maquillage codifié, la gestuelle majestueuse et la profondeur spirituelle du Tuồng dans un univers musical contemporain.",
    },
    "nha-nhac": {
      name: "Musique de cour de Huế (Nhã nhạc)",
      feature:
        "Préserve la solennité, la rigueur et le répertoire classique de la cour impériale de Huế grâce à un ensemble d'instruments traditionnels à l'orchestration renouvelée.",
    },
    "bai-choi": {
      name: "Art populaire du Bài chòi",
      feature:
        "Transporte les appels chantés malicieux et populaires des meneurs de jeu (anh hiệu, chị hiệu) du Centre et l'ambiance conviviale des fêtes de printemps sur une rythmique entraînante.",
    },
    "don-ca-tai-tu": {
      name: "Musique d'amateurs du Sud (Đờn ca tài tử)",
      feature:
        "Restitue la simplicité chaleureuse et libre des vergers du Sud à travers des vocalises souples entrelacées aux cordes lyriques traditionnelles.",
    },
    "cai-luong": {
      name: "Théâtre rénové Cải lương",
      feature:
        "Entrelace le souffle du Vọng cổ, le phrasé narratif et l'intensité dramatique du Cải lương méridional avec des rythmes modernes.",
    },
    "cong-chieng-tay-nguyen": {
      name: "Espace culturel des Gongs des Hauts Plateaux",
      feature:
        "Transforme les rythmes impétueux, la résonance du bronze et l'ardeur des fêtes communautaires de la grande forêt en une déferlante électronique.",
    },
    then: {
      name: "Pratique rituelle Then (Tày, Nùng, Thái)",
      feature:
        "Associe le timbre boisé du luth Đàn tính, le chant conté rythmé et le charme des villages montagnards du Nord au Trap et au Hip-hop.",
    },
  },
  instrumentFamilies: {
    day: "Cordes",
    hoi: "Vents",
    go: "Percussions",
  },
  instruments: {
    "dan-bau": {
      name: "Đàn bầu (Monocorde)",
      feature:
        "Cithare à une seule corde dont la tige flexible module des vibratos profonds et émouvants, tel un chant de l'âme.",
    },
    "dan-tranh": {
      name: "Đàn tranh (Cithare à 16 cordes)",
      feature:
        "Notes pincées cristallines, trémolos, glissandos et inflexions rapides tissent une atmosphère nostalgique sur fond de Pop Ballad.",
    },
    "dan-nguyet": {
      name: "Đàn nguyệt (Luth-lune)",
      feature:
        "Sonorité claire, vibrante et franche qui relie naturellement la mélodie folklorique aux pulsations électroniques.",
    },
    "dan-nhi": {
      name: "Đàn nhị (Vièle à deux cordes)",
      feature:
        "Longs traits d'archet poignants, proches de la voix humaine, face à l'énergie des beats Rap et EDM.",
    },
    "dan-day": {
      name: "Đàn đáy (Luth à long manche)",
      feature:
        "Timbre grave, chaud et rustique hérité du Ca trù et du Chầu văn, conférant une profondeur ancienne et sacrée.",
    },
    "sao-truc": {
      name: "Sáo trúc (Flûte de bambou)",
      feature:
        "Souffle pur et aérien qui dessine un univers historique et romantique en contraste avec les percussions électroniques.",
    },
    khen: {
      name: "Khèn (Orgue à bouche)",
      feature:
        "Harmonies foisonnantes et rythmées chargées de l'élan festif des montagnes du Nord-Ouest dans un écrin Pop/Dance.",
    },
    "ken-bau": {
      name: "Kèn bầu (Hautbois traditionnel)",
      feature:
        "Timbre puissant, éclatant et cérémoniel qui tranche dans le mix et porte les montées électroniques.",
    },
    trong: {
      name: "Trống (Tambour traditionnel)",
      feature:
        "Frappe puissante et scénique qui tient la pulsation et propulse les arrangements contemporains.",
    },
    "cong-chieng": {
      name: "Cồng, chiêng (Gongs de bronze)",
      feature:
        "Résonance ample et solennelle du bronze qui rassemble la communauté et éveille une fierté partagée.",
    },
    phach: {
      name: "Phách (Claquettes de bambou)",
      feature:
        "Claquements secs et précis de bambou et de bois qui structurent la mesure en une couche percussive créative.",
    },
  },
  milestones: {
    "khai-mac": "Ouverture",
    "bac-bo": "Nord",
    "mien-trung": "Centre",
    "nam-bo": "Sud",
    "tay-nguyen": "Hauts Plateaux",
    "nhac-cu": "11 Instruments",
    "the-di-san": "Carte Patrimoine",
  },
  instrumentClues: {
    "dan-bau": {
      build: "Une unique corde tendue sur une longue caisse, prolongée d'une tige souple en bambou et d'une calebasse.",
      tone: "Vibrato profond et émouvant obtenu en fléchissant et relâchant la tige.",
    },
    "dan-tranh": {
      build: "Longue caisse bombée dotée de nombreuses cordes reposant sur une rangée de chevalets en forme de A.",
      tone: "Limpide et aérien, riche en trémolos, inflexions et ornements rapides.",
    },
    "dan-nguyet": {
      build: "Caisse ronde comme la pleine lune, long manche fretté et deux cordes.",
      tone: "Vibrant, lumineux et net, idéal pour mener la mélodie populaire.",
    },
    "dan-nhi": {
      build: "Deux cordes, petite caisse tendue de peau, jouée avec un archet passé entre les deux cordes.",
      tone: "Prolongé, poignant et très proche de la voix chantée.",
    },
    "dan-day": {
      build: "Caisse trapézoïdale à fond ouvert, très long manche et trois cordes.",
      tone: "Grave, chaleureux, rustique, archaïque et solennel.",
    },
    "sao-truc": {
      build: "Tube creux en bambou percé de trous de jeu, soufflé latéralement.",
      tone: "Cristallin et aérien, évoquant des paysages poétiques intemporels.",
    },
    khen: {
      build: "Plusieurs tuyaux de bambou de longueurs variées traversant un sommier en bois ; sonne en soufflant comme en aspirant.",
      tone: "Animé, entraînant et empreint de l'énergie des fêtes montagnardes du Nord-Ouest.",
    },
    "ken-bau": {
      build: "Corps conique en bois à trous de jeu, anche double et pavillon en forme de calebasse.",
      tone: "Sonore, perçant, vigoureux et empreint de solennité rituelle.",
    },
    trong: {
      build: "Fût rond en bois tendu de peau, frappé à l'aide de baguettes ou à mains nues.",
      tone: "Impétueux et puissant, donnant l'élan à tout l'ensemble.",
    },
    "cong-chieng": {
      build: "Disque circulaire en bronze fondu, à bosse ou plat, suspendu et frappé au maillet.",
      tone: "Ample, persistant et solennel, appelant au rassemblement communautaire.",
    },
    phach: {
      build: "Lame de bambou ou de bois posée sur un support, frappée avec deux fines baguettes.",
      tone: "Sec, vif et précis, fixant le cadre rythmique du chant.",
    },
  },
  stationClues: {
    "quan-ho":
      "Chanteurs et chanteuses (liền anh, liền chị) échangent des duos galants dans le Kinh Bắc, vêtus de tuniques tứ thân et chapeaux quai thao en offrant le bétel.",
    "ca-tru":
      "Une chanteuse module sa voix en battant les claquettes, accompagnée d'un luth à trois cordes à long manche et d'un tambour de louange dans un cadre raffiné.",
    "hat-xoan":
      "Chant printanier des maisons communales de la Terre ancestrale, lié au culte des Rois Hùng et à son vocalise caractéristique « í a ».",
    cheo: "Théâtre populaire de cour de village du Nord, riche en satire joyeuse et célèbre pour ses héroïnes éprises de liberté comme Thị Mầu.",
    tuong:
      "Théâtre classique codifié aux maquillages expressifs, à la gestuelle majestueuse et au souffle héroïque.",
    "nha-nhac":
      "Musique savante, solennelle et codifiée, exécutée lors des grandes cérémonies impériales au bord de la rivière des Parfums.",
    "bai-choi":
      "Jeu printanier du Centre : les joueurs assis dans des huttes de bambou écoutent les meneurs lancer des vers malicieux avant d'annoncer chaque carte.",
    "don-ca-tai-tu":
      "Rencontres musicales conviviales et libres, mêlant chant et cordes chez les habitants des vergers du Sud.",
    "cai-luong":
      "Théâtre chanté du Sud, riche en narration et en émotion dramatique, célèbre pour l'air du Vọng cổ.",
    "cong-chieng-tay-nguyen":
      "Fête communautaire de la grande forêt : rondes autour du feu rythmées par les vagues vibrantes des gongs de bronze.",
    then: "Chant rituel conté au son du luth Đàn tính dans les villages des montagnes du Nord.",
  },
  quizQuestions: {
    "q-bac-bling": {
      topic: "Œuvres fusion",
      question: "De quel patrimoine s'inspire le clip « Bắc Bling (Bắc Ninh) » de Hòa Minzy ?",
      options: [
        "Chant Xoan de Phú Thọ",
        "Chant populaire Quan họ de Bắc Ninh",
        "Chant de chambre Ca trù",
        "Théâtre populaire Chèo",
      ],
      explain:
        "« Bắc Bling » intègre les chants galants du Kinh Bắc, la tunique tứ thân, le chapeau quai thao et l'offrande du bétel du Quan họ dans un arrangement contemporain.",
    },
    "q-unesco-2003": {
      topic: "Histoire",
      question:
        "Quel a été le premier patrimoine culturel immatériel du Vietnam inscrit par l'UNESCO en 2003 ?",
      options: [
        "Espace culturel des Gongs des Hauts Plateaux",
        "Chant de chambre Ca trù",
        "Musique de cour de Huế (Nhã nhạc)",
        "Musique d'amateurs du Sud (Đờn ca tài tử)",
      ],
      explain:
        "Le Nhã nhạc de Huế a été reconnu par l'UNESCO en 2003, ouvrant la liste du patrimoine immatériel vietnamien ; les Gongs des Hauts Plateaux ont suivi en 2005.",
    },
    "q-mot-day": {
      topic: "Instruments",
      question:
        "Quel instrument ne possède qu'une seule corde et produit son vibrato en fléchissant une tige souple ?",
      options: [
        "Đàn nhị (Vièle à deux cordes)",
        "Đàn nguyệt (Luth-lune)",
        "Đàn đáy (Luth à long manche)",
        "Đàn bầu (Monocorde)",
      ],
      explain:
        "Le Đàn bầu est un monocorde ; son vibrato émouvant brille dans « Sóng Gió » de K-ICM x Jack.",
    },
    "q-i-a": {
      topic: "Signatures culturelles",
      question:
        "Le vocalise « í a » et les chants rituels et festifs caractérisent quel art traditionnel ?",
      options: [
        "Chant Xoan de Phú Thọ",
        "Chant populaire Quan họ de Bắc Ninh",
        "Théâtre populaire Chèo",
        "Opéra classique Tuồng (Hát bội)",
      ],
      explain:
        "Le chant Xoan appartient à Phú Thọ. « Trò Chơi í a Trời Cho » de Hà Myo x Thế Phương VBK mêle le « í a » authentique à l'électro et au Rap au temple des Rois Hùng.",
    },
    "q-sao-truc": {
      topic: "Œuvres fusion",
      question:
        "Dans quel clip de Sơn Tùng M-TP la flûte de bambou crée-t-elle une atmosphère historique et romantique ?",
      options: ["Sóng Gió", "Lạc Trôi", "Mời Trầu", "Trống Cơm"],
      explain:
        "Dans « Lạc Trôi », la flûte limpide contraste avec les percussions électroniques pour évoquer un univers poétique ancien.",
    },
    "q-anh-hieu": {
      topic: "Signatures culturelles",
      question:
        "Les meneurs (anh hiệu, chị hiệu) lançant des vers espiègles pour annoncer les cartes sont l'âme de quel art ?",
      options: [
        "Musique de cour de Huế (Nhã nhạc)",
        "Théâtre rénové Cải lương",
        "Art populaire du Bài chòi",
        "Pratique rituelle Then",
      ],
      explain:
        "Le Bài chòi est un jeu festif du Centre ; « Ngẫu Hứng Bài Chòi » de Tố My porte ses chants malicieux sur un tempo moderne.",
    },
    "q-bo-hoi": {
      topic: "Instruments",
      question: "Lequel de ces instruments appartient à la famille des Vents ?",
      options: [
        "Đàn tranh (Cithare à 16 cordes)",
        "Phách (Claquettes de bambou)",
        "Cồng, chiêng (Gongs de bronze)",
        "Khèn (Orgue à bouche)",
      ],
      explain:
        "Le Khèn appartient aux Vents avec la flûte Sáo trúc et le hautbois Kèn bầu. Le Đàn tranh est un instrument à Cordes ; le Phách et les Gongs sont des Percussions.",
    },
    "q-dan-tinh": {
      topic: "Signatures culturelles",
      question:
        "Le timbre rustique du luth Đàn tính est indissociable de quel patrimoine des montagnes du Nord ?",
      options: [
        "Pratique rituelle Then (Tày, Nùng, Thái)",
        "Espace culturel des Gongs des Hauts Plateaux",
        "Musique d'amateurs du Sud (Đờn ca tài tử)",
        "Chant de chambre Ca trù",
      ],
      explain:
        "Le Then est le chant conté au luth Đàn tính des peuples Tày, Nùng et Thái ; « À Lôi » de Double2T x Masew le marie au Trap/Hip-hop.",
    },
    "q-vong-co": {
      topic: "Œuvres fusion",
      question:
        "« Mashup Túy Âm x Lục Hải Vi Vương » de Phương Mỹ Chi x DTAP reprend le souffle du Vọng cổ de quelle scène ?",
      options: [
        "Théâtre populaire Chèo",
        "Opéra classique Tuồng (Hát bội)",
        "Théâtre rénové Cải lương",
        "Art populaire du Bài chòi",
      ],
      explain:
        "Le mashup s'appuie sur le phrasé Vọng cổ, l'expressivité narrative et la théâtralité du Cải lương du Sud.",
    },
    "q-dan-day": {
      topic: "Instruments",
      question:
        "Le luth grave et ancien Đàn đáy est l'instrument d'accompagnement emblématique de quel art ?",
      options: [
        "Chant populaire Quan họ de Bắc Ninh",
        "Chant de chambre Ca trù",
        "Chant Xoan de Phú Thọ",
        "Musique de cour de Huế (Nhã nhạc)",
      ],
      explain:
        "Le jeu du Đàn đáy accompagne le Ca trù et le Chầu văn ; dans « Hầu Quạt » de Hoàng Thùy Linh et Đen, il apporte une profondeur sacrée et ancienne.",
    },
  },
};

const DATA_BY_LOCALE: Record<Exclude<Locale, "vi">, LocalizedData> = {
  en: EN_DATA,
  fr: FR_DATA,
};

export function getChapters(locale: Locale): Chapter[] {
  if (locale === "vi") return chapters;
  const dict = DATA_BY_LOCALE[locale].chapters;
  return chapters.map((c) => {
    const tr = dict[c.id];
    return tr ? { ...c, ...tr } : c;
  });
}

export function getStations(locale: Locale): Station[] {
  if (locale === "vi") return stations;
  const dict = DATA_BY_LOCALE[locale].stations;
  return stations.map((s) => {
    const tr = dict[s.id];
    return tr ? { ...s, ...tr } : s;
  });
}

export function getInstrumentFamilies(locale: Locale) {
  if (locale === "vi") return instrumentFamilies;
  const dict = DATA_BY_LOCALE[locale].instrumentFamilies;
  return instrumentFamilies.map((f) => ({
    ...f,
    label: dict[f.id] ?? f.label,
  }));
}

export function getInstruments(locale: Locale): Instrument[] {
  if (locale === "vi") return instruments;
  const dict = DATA_BY_LOCALE[locale].instruments;
  return instruments.map((inst) => {
    const tr = dict[inst.id];
    return tr ? { ...inst, ...tr } : inst;
  });
}

export function getMilestones(locale: Locale) {
  if (locale === "vi") return milestones;
  const dict = DATA_BY_LOCALE[locale].milestones;
  return milestones.map((m) => ({
    ...m,
    label: dict[m.id] ?? m.label,
  }));
}

export function getInstrumentClues(locale: Locale): Record<string, { build: string; tone: string }> {
  if (locale === "vi") return instrumentClues;
  return DATA_BY_LOCALE[locale].instrumentClues;
}

export function getStationClues(locale: Locale): Record<string, string> {
  if (locale === "vi") return stationClues;
  return DATA_BY_LOCALE[locale].stationClues;
}

export function getQuizQuestions(locale: Locale): QuizQuestion[] {
  if (locale === "vi") return quizQuestions;
  const dict = DATA_BY_LOCALE[locale].quizQuestions;
  return quizQuestions.map((q) => {
    const tr = dict[q.id];
    return tr ? { ...q, ...tr } : q;
  });
}
