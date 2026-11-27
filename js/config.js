/**
 * =====================================================================
 * HER BIRTHDAY STORY — CONFIGURATION
 * Personalize your memories, quiz questions, and secret date here.
 * =====================================================================
 */
window.HER_CONFIG = {
  // Entrance password required before landing page
  ENTRY_PASSWORD: "NOACCESS",

  // Page 2: Our Story timeline chapters
  CHAPTERS: [
    {
      label: "CHAPTER 01",
      title: "The Beginning",
      icon: "🌸",
      image: "images/chapter-1.jpeg",
      date: "15/08/2023",
      note: "This is where our story quietly began.",
      body: "namma kovil fest lae , Queue lae laam Ninnom..."
    },
    {
      label: "CHAPTER 02",
      title: "The First Memory",
      icon: "🎏",
      image: "images/chapter-2.jpeg",
      date: "01/08/2024",
      note: "First Proposal",
      body: "Prank lae start aagi, kadhal ah maaridichu"
    },
    {
      label: "CHAPTER 03",
      title: "That One Day",
      icon: "🕊️",
      image: "images/chapter-3.jpeg",
      date: "22/02/2025",
      note: "Antha Frame ah Paaru dii , pah !",
      body: "First Biggest Risk, First Biggest Reveal"
    },
    {
      label: "CHAPTER 04",
      title: "Somehow, You Became Home",
      icon: "🌙",
      image: "images/chapter-4.jpeg",
      date: "06/03/2026",
      note: "En Rendu AZhagies",
      body: "Kanndi Kaata vanthu , Athai ah Correct pannita eva"
    },
    {
      label: "FINAL CHAPTER",
      title: "And we're still writing it...",
      icon: "🎐",
      image: "images/final-chapter.jpeg",
      date: "23/08/2026",
      note: "To be continued.",
      body: "3 hours late illa, 3 hours Gift from God"
    }
  ],

  // Page 3: Love Quiz questions
  QUIZ: [
    {
      q: "Yaaru First Love pannanga?",
      options: ["Me", "You", "Both"],
      replies: [
        "Apdi sollu thangoo",
        "Poi poi ah soldra madam eva",
        "Yaa solla maata"
      ]
    },
    {
      q: "yaaru over react pandrathu?",
      options: ["Me", "You", "Both"],
      replies: [
        "Correct baby",
        "Sometimes thaan",
        "Time sari illatha appo than"
      ]
    },
    {
      q: "Unexpected ah Oru Family function lae, Nee enna paatha, Unakku first enna thonum?",
      options: [
        "Appadiye hug pannikalam nu thonum",
        "Namma dress color match aguthu nu paapan",
        "Enga poonalum En koodavae iruppen"
      ],
      replies: [
        "Pudichikoh...",
        "Same Pinch eh !",
        "Vaah Vaah chellamae"
      ]
    },
    {
      q: "Namba next official meet ku enga polam?",
      options: ["Yercaud", "Movie", "Home"],
      replies: [
        "Summa Thoongalaam ah",
        "Horror ah , Romantic ah",
        "Hoi Hoi ..."
      ]
    },
    {
      q: "When G ku, B ah Pudichathu?",
      options: ["Azhagu", "Personality", "Theriyalai eh"],
      replies: [
        "Summar moonji",
        "Moolai eh mutti lae irukku",
        "Theriyala nah thaan da Love eh"
      ]
    },
    {
      q: "yaaru summa summa Sandai poodurathu?",
      options: ["Me", "You", "Both"],
      replies: [
        "Apdi othukoh",
        "Sollu sollu",
        "Fighers lae"
      ]
    }
  ],

  correctFeedback: [
    "You know us too well. 🌸",
    "That's exactly right.",
    "Yes — you get it."
  ],

  wrongFeedback: [
    "Hmm... I'll allow it. 😂",
    "Close enough, honestly.",
    "We'll pretend that's right."
  ],

  // Page 6: Secret password(s) — case-insensitive, ignores spaces
  SECRET_ANSWERS: [
    "Enna ennanu Koopduva",
    "mama"
  ]
};
