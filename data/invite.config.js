/**
 * ============================================================================
 * DHARANI & VIJAY — DIGITAL WEDDING INVITATION (BRIDE'S SIDE)
 * Single Source of Truth (window.INVITE)
 * ============================================================================
 * Edit ONLY this file to update names, dates, times, venues, map URLs,
 * quotes, audio, or Tamil/English copy. Zero copy is hardcoded elsewhere.
 */
window.INVITE = {
  meta: {
    siteUrl: "https://dharani-vijay-wedding.vercel.app/",
    ogImage: "https://dharani-vijay-wedding.vercel.app/preview.jpg",
    themeColor: "#FCE2E7",
    defaultLang: "en",
    title: {
      cover: {
        en: "Elakkiyadharani & Vijay Krishna — Wedding Invitation",
        ta: "இலக்கியதாரணி & விஜய் கிருஷ்ணா — திருமண அழைப்பிதழ்",
      },
      invitation: {
        en: "Elakkiyadharani weds Vijay Krishna — 20 January 2027",
        ta: "இலக்கியதாரணி — விஜய் கிருஷ்ணா திருமணம் | 20 ஜனவரி 2027",
      },
    },
    description: {
      en: "You are invited to our wedding on 20 January 2027, Kalayarkovil",
      ta: "20 ஜனவரி 2027 அன்று காளையார்கோவிலில் நடைபெறும் திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்",
    },
  },

  theme: {
    colors: {
      primary: "#7B3443",
      deepBg: "#FBE3E7",
      nightBg: "#FDECE3",
      primarySoft: "#944455",
      accent: "#D48A78",
      accentLight: "#E8B09E",
      accentDeep: "#9C5442",
      blush: "#FADCE2",
      blushSoft: "#FFF1EE",
      ivory: "#FFFDFB",
      ivoryWarm: "#FFF6F0",
      inkLight: "#42282B",
      inkMuted: "#6C494E",
      inkDark: "#42282B",
    },
  },

  /* Optional top blessing / invocation. Empty string hides the badge cleanly. */
  invocation: {
    en: "",
    ta: "",
  },

  monogram: {
    text: "E ∞ V",
    left: "E",
    symbol: "∞",
    right: "V",
    ariaLabel: {
      en: "Celebrate Elakkiyadharani and Vijay Krishna",
      ta: "இலக்கியதாரணி மற்றும் விஜய் கிருஷ்ணா திருமணத்தைக் கொண்டாடுங்கள்",
    },
  },

  hashtag: "#DharaniWedsVijay",

  couple: {
    bride: {
      fullName: {
        en: "E. Elakkiyadharani",
        ta: "இ. இலக்கியதாரணி",
      },
      displayName: {
        en: "Elakkiyadharani",
        ta: "இலக்கியதாரணி",
      },
      qualification: {
        en: "B.Com., MBA.,",
        ta: "B.Com., MBA.,",
      },
    },
    groom: {
      fullName: {
        en: "V. Vijay Krishna",
        ta: "வீ. விஜய் கிருஷ்ணா",
      },
      displayName: {
        en: "Vijay Krishna",
        ta: "விஜய் கிருஷ்ணா",
      },
      qualification: {
        en: "B.Tech.",
        ta: "B.Tech.",
      },
    },
    connector: {
      en: "weds",
      ta: "திருமணம்",
    },
  },

  parents: {
    bride: {
      heading: {
        en: "Bride's Parents",
        ta: "மணமகள் பெற்றோர்",
      },
      relation: {
        en: "D/o.",
        ta: "மகள்",
      },
      /* Split per person so each name stays unbroken across breakpoints */
      person1: {
        en: "Mr. P. Elango",
        ta: "திரு. பி. இளங்கோ",
      },
      person2: {
        en: "Mrs. E. Latha",
        ta: "திருமதி. ஈ. லதா",
      },
      amp: "&",
    },
    groom: {
      heading: {
        en: "Groom's Parents",
        ta: "மணமகன் பெற்றோர்",
      },
      relation: {
        en: "S/o.",
        ta: "மகன்",
      },
      person1: {
        en: "Mr. K. Veeramoorthy",
        ta: "திரு. கே. வீரமூர்த்தி",
      },
      person2: {
        en: "Mrs. V. Nanammal",
        ta: "திருமதி. வீ. நானம்மாள்",
      },
      amp: "&",
    },
  },

  copy: {
    coverKicker: {
      en: "Wedding Invitation",
      ta: "திருமண அழைப்பிதழ்",
    },
    guestGreetingPrefix: {
      en: "Dear",
      ta: "அன்புள்ள",
    },
    guestGreetingSuffix: {
      en: "",
      ta: "அவர்களுக்கு",
    },
    coverRibbon: {
      en: "20 January 2027 · Kalayarkovil",
      ta: "20 ஜனவரி 2027 · காளையார்கோவில்",
    },
    openCta: {
      en: "Open Invitation",
      ta: "அழைப்பிதழைத் திறக்க",
    },
    skipLoader: {
      en: "Tap to skip",
      ta: "தொடர தட்டவும்",
    },
    backToCover: {
      en: "Cover",
      ta: "முகப்பு",
    },
    langLabelEn: "EN",
    langLabelTa: "தமிழ்",
    musicPlayLabel: {
      en: "Play Music",
      ta: "இசை",
    },
    musicPauseLabel: {
      en: "Mute Music",
      ta: "நிறுத்து",
    },
    headlineInvite: {
      en: "Cordially invite your esteemed presence and blessings with family and friends on the auspicious occasion of the marriage of our daughter",
      ta: "எங்கள் அன்பு மகளின் திருமண நன்னாளில் குடும்பத்தினர் மற்றும் நண்பர்களுடன் தாங்கள் நேரில் வந்து மணமக்களை வாழ்த்துமாறு அன்புடன் அழைக்கிறோம்",
    },
    countdownHeading: {
      en: "Counting Down to Forever",
      ta: "இனிய தருணத்திற்கான காத்திருப்பு",
    },
    countdownSub: {
      en: "Wednesday, 20 January 2027 · 9:00 AM IST",
      ta: "புதன், 20 ஜனவரி 2027 · காலை 9:00 மணி",
    },
    countdownUnits: {
      days: { en: "Days", ta: "நாட்கள்" },
      hours: { en: "Hours", ta: "மணி" },
      minutes: { en: "Minutes", ta: "நிமிடங்கள்" },
      seconds: { en: "Seconds", ta: "விநாடிகள்" },
    },
    countdownStates: {
      todayTitle: {
        en: "Celebrating Today",
        ta: "இன்று திருமண நன்னாள்",
      },
      todayBody: {
        en: "Today our hearts unite in joy. We warmly await your presence and blessings at Kalayarkovil.",
        ta: "இன்று நடைபெறும் இந்த இனிய திருமண விழாவில் உங்கள் அன்பான வருகையையும் ஆசீர்வாதங்களையும் எதிர்நோக்குகிறோம்.",
      },
      afterTitle: {
        en: "Thank You",
        ta: "மனமார்ந்த நன்றி",
      },
      afterBody: {
        en: "With grateful hearts, we thank every loved one who blessed Elakkiyadharani and Vijay Krishna on their special day.",
        ta: "இலக்கியதாரணி மற்றும் விஜய் கிருஷ்ணாவின் திருமணத்தில் கலந்துகொண்டு வாழ்த்திய அனைவருக்கும் எங்கள் மனமார்ந்த நன்றி.",
      },
    },
    countdownQuote: {
      en: "Two gardens bloom as one when watered with blessings and love.",
      ta: "ஆசீர்வாதமும் அன்பும் இணையும்போது இரு இல்லங்கள் ஒரே நந்தவனமாக மலரும்.",
    },
    whenWhereHeading: {
      en: "When & Where",
      ta: "நாள் & இடம்",
    },
    whenWhereEyebrow: {
      en: "Wedding Schedule",
      ta: "நிகழ்வு நிரல்",
    },
    cards: {
      date: {
        label: { en: "The Date", ta: "திருமண நாள்" },
        primary: { en: "Wednesday", ta: "புதன்கிழமை" },
        highlight: { en: "20 January 2027", ta: "20 ஜனவரி 2027" },
        detail: {
          en: "Kalayarkovil, Sivaganga",
          ta: "காளையார்கோவில், சிவகங்கை",
        },
      },
      muhurtham: {
        label: { en: "Muhurtham", ta: "முகூர்த்தம்" },
        time: { en: "9:00 AM – 10:30 AM", ta: "காலை 9:00 – 10:30" },
        note: { en: "Morning Ceremony (IST)", ta: "காலை சுப முகூர்த்தம்" },
      },
      reception: {
        label: { en: "Reception", ta: "வரவேற்பு" },
        time: { en: "11:00 AM onwards", ta: "காலை 11:00 மணி முதல்" },
        lunch: { en: "Lunch: 12:00 Noon onwards", ta: "விருந்து: நண்பகல் 12:00 மணி முதல்" },
      },
    },
    pullQuote: {
      en: "May their days be braided with jasmine, gentle laughter, and a devotion that grows sweeter with every dawn.",
      ta: "மல்லிகை மணமும், இனிய சிரிப்பும், ஒவ்வொரு விடியலிலும் வளரும் அன்பும் இவர்களின் வாழ்வில் என்றும் நிறையட்டும்.",
    },
    pullQuoteAttr: {
      en: "With blessings for a lifetime",
      ta: "வாழ்த்துக்களுடன்",
    },
    locationHeading: {
      en: "Location & Maps",
      ta: "இடமும் வழிகாட்டியும்",
    },
    locationEyebrow: {
      en: "Two Cherished Venues",
      ta: "விழா நடைபெறும் இடங்கள்",
    },
    getDirections: {
      en: "Get Directions",
      ta: "வழி காட்டுக",
    },
    openInMaps: {
      en: "Open in Google Maps",
      ta: "கூகுள் மேப்ஸில் திறக்க",
    },
    mapLoadingHint: {
      en: "Interactive map loads as you view this venue",
      ta: "வரைபடம் இங்கே காண்பிக்கப்படும்",
    },
    actionsHeading: {
      en: "Join Our Celebration",
      ta: "விழாவில் பங்கேற்க",
    },
    actionsSub: {
      en: "Find your way effortlessly or share this invitation with family and friends.",
      ta: "வழியை எளிதாக அறிந்துகொள்ளவும், இந்த அழைப்பிதழை உறவினர்கள் மற்றும் நண்பர்களுடன் பகிரவும்.",
    },
    shareInvite: {
      en: "Share Invitation",
      ta: "அழைப்பிதழைப் பகிர்க",
    },
    shareTitle: {
      en: "Elakkiyadharani & Vijay Krishna — Wedding Invitation",
      ta: "இலக்கியதாரணி & விஜய் கிருஷ்ணா — திருமண அழைப்பிதழ்",
    },
    shareText: {
      en: "You are warmly invited to the wedding of E. Elakkiyadharani & V. Vijay Krishna on Wednesday, 20 January 2027 at Kalayarkovil.",
      ta: "20 ஜனவரி 2027 புதன் அன்று காளையார்கோவிலில் நடைபெறும் இ. இலக்கியதாரணி & வீ. விஜய் கிருஷ்ணா திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்.",
    },
    copiedToast: {
      en: "Invitation link copied to clipboard",
      ta: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது",
    },
    copyFailToast: {
      en: "Copy the link from your browser address bar",
      ta: "உலாவி முகவரிப் பட்டியில் இருந்து இணைப்பை நகலெடுக்கவும்",
    },
    complimentsHeading: {
      en: "With best compliments from",
      ta: "நல்வாழ்த்துக்களுடன்",
    },
    complimentsLine: {
      en: "Friends & Relatives",
      ta: "நண்பர்கள் & உறவினர்கள்",
    },
    closingLine: {
      en: "Your presence and blessings are our greatest gift.",
      ta: "உங்கள் வருகையும் ஆசீர்வாதங்களுமே எங்கள் மிகப்பெரிய பரிசு.",
    },
    printBanner: {
      en: "Wedding Invitation · 20 January 2027 · Kalayarkovil",
      ta: "திருமண அழைப்பிதழ் · 20 ஜனவரி 2027 · காளையார்கோவில்",
    },
  },

  schedule: {
    timezone: "Asia/Kolkata",
    muhurthamStartIso: "2027-01-20T09:00:00+05:30",
    muhurthamEndIso: "2027-01-20T10:30:00+05:30",
    celebrationEndIso: "2027-01-20T16:30:00+05:30",
  },

  /* Two venues. Leave mapsUrl empty to automatically fall back to a
     Google Maps search query using "<venue name> Kalayarkovil". */
  venues: [
    {
      id: "temple",
      role: { en: "Muhurtham", ta: "முகூர்த்தம்" },
      tabLabel: { en: "Muhurtham · Temple", ta: "முகூர்த்தம் · கோவில்" },
      time: { en: "9:00 AM – 10:30 AM", ta: "காலை 9:00 – 10:30" },
      name: {
        en: "Arulmigu Sri Vaalmel Nadantha Amman Temple",
        ta: "அருள்மிகு ஸ்ரீ வால்மேல் நடந்த அம்மன் திருக்கோவில்",
      },
      addressLine: {
        en: "Kalayarkovil, Sivaganga – 630 551",
        ta: "காளையார்கோவில், சிவகங்கை – 630 551",
      },
      landmark: { en: "", ta: "" },
      queryName: "Arulmigu Sri Vaalmel Nadantha Amman Temple Kalayarkovil",
      mapsUrl: "",
      embedUrl: "",
    },
    {
      id: "mahal",
      role: { en: "Reception & Lunch", ta: "வரவேற்பு & விருந்து" },
      tabLabel: { en: "Reception · Senthil Mahal", ta: "வரவேற்பு · செந்தில் மஹால்" },
      time: {
        en: "11:00 AM onwards · Lunch 12:00 Noon onwards",
        ta: "காலை 11:00 மணி முதல் · விருந்து நண்பகல் 12:00 முதல்",
      },
      name: {
        en: "Senthil Mahal",
        ta: "செந்தில் மஹால்",
      },
      addressLine: {
        en: "Near Dhandapani Hospital, Kalayarkovil, Sivaganga – 630 551",
        ta: "தண்டபாணி மருத்துவமனை அருகில், காளையார்கோவில், சிவகங்கை – 630 551",
      },
      landmark: {
        en: "Near Dhandapani Hospital",
        ta: "தண்டபாணி மருத்துவமனை அருகில்",
      },
      queryName: "Senthil Mahal Near Dhandapani Hospital Kalayarkovil",
      mapsUrl: "",
      embedUrl: "",
    },
  ],

  /* Optional background audio.
     Place assets/audio/theme.mp3 and set enabled: true to activate.
     Even when enabled: true, audio.js verifies availability and auto-hides
     the player button if the file is absent. Playback never starts before tap. */
  audio: {
    enabled: false,
    src: "assets/audio/theme.mp3",
    volume: 0.42,
  },
};
