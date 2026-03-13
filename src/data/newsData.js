// ─── CATEGORIES ───────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 1, name: "Latest", slug: "latest", icon: "📰", count: 125, color: "#e63946" },
  { id: 2, name: "Entertainment", slug: "entertainment", icon: "🎭", count: 89, color: "#f4a261" },
  { id: 3, name: "Bollywood", slug: "bollywood", icon: "🎬", count: 156, color: "#e76f51" },
  { id: 4, name: "Hollywood", slug: "hollywood", icon: "🎥", count: 98, color: "#2a9d8f" },
  { id: 5, name: "Tollywood", slug: "tollywood", icon: "🎞️", count: 67, color: "#e9c46a" },
  { id: 6, name: "TV Shows", slug: "tv-shows", icon: "📺", count: 45, color: "#264653" },
  { id: 7, name: "OTT Platform", slug: "ott-platform", icon: "🖥️", count: 78, color: "#6d6875" },
  { id: 8, name: "Web Series", slug: "web-series", icon: "📱", count: 92, color: "#b5838d" },
  { id: 9, name: "Box Office", slug: "box-office", icon: "💰", count: 54, color: "#457b9d" },
  { id: 10, name: "Celebrity", slug: "celebrity", icon: "⭐", count: 112, color: "#c77dff" },
  { id: 11, name: "Interviews", slug: "interviews", icon: "🎤", count: 34, color: "#06d6a0" },
  { id: 12, name: "Reviews", slug: "reviews", icon: "✍️", count: 67, color: "#ef476f" },
];

// ─── ALL NEWS ─────────────────────────────────────────────────────
export const ALL_NEWS = [

  // ── Bollywood (6) ──
  { id: 1, category: "Bollywood", title: "Shah Rukh Khan's Next Film Set to Break Box Office Records", desc: "Insiders reveal the superstar's upcoming action-drama has already secured ₹500 crore in advance booking.", img: "https://picsum.photos/seed/srk/400/250", time: "2h ago", tag: "Exclusive" },
  { id: 2, category: "Bollywood", title: "Deepika Padukone Returns to Sets After Maternity Break", desc: "The actress was spotted at Filmcity studios as she gears up for her much-anticipated comeback film.", img: "https://picsum.photos/seed/deepika/400/250", time: "4h ago", tag: "Trending" },
  { id: 3, category: "Bollywood", title: "Ranveer Singh Signs Three-Film Deal with YRF", desc: "Sources confirm the high-octane deal worth ₹200 crore is the biggest in Bollywood history.", img: "https://picsum.photos/seed/ranveer/400/250", time: "6h ago", tag: "Breaking" },
  { id: 23, category: "Bollywood", title: "Salman Khan's Tiger 4 Release Date Officially Confirmed", desc: "The most awaited franchise installment gets its Eid 2026 release slot with a massive promotional campaign.", img: "https://picsum.photos/seed/salman/400/250", time: "8h ago", tag: "Confirmed" },
  { id: 24, category: "Bollywood", title: "Aamir Khan Wraps Up Sitaare Zameen Par Shoot", desc: "The perfectionist director-actor confirmed the film is in post-production and on track for 2025 release.", img: "https://picsum.photos/seed/aamir/400/250", time: "10h ago", tag: "New" },
  { id: 25, category: "Bollywood", title: "Karan Johar Announces Dharma's Biggest Ever Production Budget", desc: "The filmmaker revealed a ₹400 crore pan-India epic set for a grand theatrical release next summer.", img: "https://picsum.photos/seed/karan/400/250", time: "12h ago", tag: "Exclusive" },

  // ── Hollywood (6) ──
  { id: 4, category: "Hollywood", title: "Marvel Unveils Phase 6 Lineup at San Diego Comic-Con", desc: "Kevin Feige dropped major surprises including a confirmed Avengers 5 release date and new hero announcements.", img: "https://picsum.photos/seed/marvel/400/250", time: "1h ago", tag: "Breaking" },
  { id: 5, category: "Hollywood", title: "Zendaya and Tom Holland Buy Their Dream Home in Malibu", desc: "The celebrity power couple has reportedly paid $12 million for the stunning oceanfront property.", img: "https://picsum.photos/seed/zendaya/400/250", time: "3h ago", tag: "Celebrity" },
  { id: 6, category: "Hollywood", title: "Christopher Nolan's New Sci-Fi Epic Gets Release Date", desc: "The director's most ambitious project yet is set for a Christmas 2025 release in IMAX formats globally.", img: "https://picsum.photos/seed/nolan/400/250", time: "5h ago", tag: "Exclusive" },
  { id: 26, category: "Hollywood", title: "Dune Part 3 Officially Greenlit by Legendary Pictures", desc: "Denis Villeneuve returns to Arrakis for the final chapter of his celebrated sci-fi trilogy.", img: "https://picsum.photos/seed/dune3/400/250", time: "7h ago", tag: "Confirmed" },
  { id: 27, category: "Hollywood", title: "Avatar 3 Final Trailer Breaks YouTube Record in 24 Hours", desc: "James Cameron's third installment has surpassed 200 million views making it the most watched trailer ever.", img: "https://picsum.photos/seed/avatar3/400/250", time: "9h ago", tag: "Record" },
  { id: 28, category: "Hollywood", title: "Scarlett Johansson Returns as Black Widow in Secret Series", desc: "Marvel confirmed the character's return in a limited Disney+ series exploring events after Avengers: Endgame.", img: "https://picsum.photos/seed/blackwidow/400/250", time: "11h ago", tag: "New" },

  // ── Tollywood (6) ──
  { id: 7, category: "Tollywood", title: "Allu Arjun Announces Pan-India Blockbuster with Atlee", desc: "Pushpa 3 is already confirmed but the star's collaboration with the Jawan director has fans going crazy.", img: "https://picsum.photos/seed/allu/400/250", time: "2h ago", tag: "Trending" },
  { id: 8, category: "Tollywood", title: "Jr NTR to Host Global Award Show This Year", desc: "The RRR actor will host a star-studded international film awards ceremony in Hyderabad next month.", img: "https://picsum.photos/seed/ntr/400/250", time: "7h ago", tag: "Exclusive" },
  { id: 29, category: "Tollywood", title: "Prabhas Signs 3 New Films After Kalki 2898 AD Success", desc: "The pan-India superstar is set for the busiest phase of his career with back-to-back big-budget projects.", img: "https://picsum.photos/seed/prabhas/400/250", time: "4h ago", tag: "Breaking" },
  { id: 30, category: "Tollywood", title: "Mahesh Babu's SSMB29 First Look Released", desc: "SS Rajamouli's magnum opus with Mahesh Babu gets its first official reveal to thunderous fan response.", img: "https://picsum.photos/seed/mahesh/400/250", time: "6h ago", tag: "New" },
  { id: 31, category: "Tollywood", title: "Vijay Deverakonda's New Film Gets Massive OTT Deal", desc: "The actor's upcoming romantic thriller sold its streaming rights for a record amount before theatrical release.", img: "https://picsum.photos/seed/vijay/400/250", time: "9h ago", tag: "Record" },
  { id: 32, category: "Tollywood", title: "Ram Charan Wraps Up RC16 in New Zealand", desc: "The Global Star completed his international schedule for his most ambitious film to date.", img: "https://picsum.photos/seed/ramcharan/400/250", time: "11h ago", tag: "Exclusive" },

  // ── TV Shows (6) ──
  { id: 9, category: "TV Shows", title: "Bigg Boss 18 Finale: Shocking Winner Revealed", desc: "After 105 days of drama, fights, and romance, the trophy finally has a name and the internet is divided.", img: "https://picsum.photos/seed/biggboss/400/250", time: "30m ago", tag: "Breaking" },
  { id: 10, category: "TV Shows", title: "KBC Season 17 Gets a New Wild Card Format This Year", desc: "Amitabh Bachchan's iconic quiz show introduces a revolutionary gameplay twist that has producers excited.", img: "https://picsum.photos/seed/kbc/400/250", time: "9h ago", tag: "New" },
  { id: 33, category: "TV Shows", title: "Taarak Mehta Ka Ooltah Chashmah Completes 4000 Episodes", desc: "The longest-running Indian sitcom hit a historic milestone celebrated by cast, crew and millions of fans.", img: "https://picsum.photos/seed/tmkoc/400/250", time: "3h ago", tag: "Milestone" },
  { id: 34, category: "TV Shows", title: "Shark Tank India Season 4 Confirms New Judges Panel", desc: "Three new sharks join the investor lineup bringing fresh perspectives to the hit entrepreneurship show.", img: "https://picsum.photos/seed/sharktank/400/250", time: "6h ago", tag: "New" },
  { id: 35, category: "TV Shows", title: "Indian Idol 16 Auditions Begin in 10 New Cities", desc: "Sony TV's singing competition expands its reach with the biggest pan-India hunt for new talent.", img: "https://picsum.photos/seed/indianidol/400/250", time: "8h ago", tag: "New" },
  { id: 36, category: "TV Shows", title: "Kapil Sharma Show Returns with Brand New Set and Format", desc: "The comedian-host reveals a completely revamped show with celebrity families and surprise segments.", img: "https://picsum.photos/seed/kapil/400/250", time: "10h ago", tag: "Returning" },

  // ── OTT Platform (6) ──
  { id: 11, category: "OTT Platform", title: "Netflix India Drops 10 New Hindi Originals for 2025", desc: "From crime thrillers to rom-coms, the streaming giant's India slate is its biggest and boldest yet.", img: "https://picsum.photos/seed/netflix/400/250", time: "1h ago", tag: "New" },
  { id: 12, category: "OTT Platform", title: "Prime Video's 'Mirzapur 4' Release Date Announced", desc: "The cult series returns with a double-episode premiere next month with an entirely new cast addition.", img: "https://picsum.photos/seed/mirzapur/400/250", time: "4h ago", tag: "Trending" },
  { id: 37, category: "OTT Platform", title: "Disney+ Hotstar Launches Cheapest Plan at ₹149/Month", desc: "The platform's new mobile-only plan aims to capture India's growing streaming audience in tier-2 cities.", img: "https://picsum.photos/seed/hotstar/400/250", time: "5h ago", tag: "New" },
  { id: 38, category: "OTT Platform", title: "JioCinema Secures Rights for IPL 2026 Free Streaming", desc: "Millions of cricket fans will be able to watch IPL matches without a subscription on the platform.", img: "https://picsum.photos/seed/jiocinema/400/250", time: "7h ago", tag: "Breaking" },
  { id: 39, category: "OTT Platform", title: "SonyLIV's 'Scam 2003' Becomes Most Watched Hindi Web Series", desc: "The biographical crime drama surpasses 100 million views making it the platform's biggest original success.", img: "https://picsum.photos/seed/scam2003/400/250", time: "9h ago", tag: "Record" },
  { id: 40, category: "OTT Platform", title: "ZEE5 and ALTBalaji Announce Merger Plans", desc: "Two of India's homegrown OTT platforms are in advanced talks to create a combined content powerhouse.", img: "https://picsum.photos/seed/zee5/400/250", time: "12h ago", tag: "Exclusive" },

  // ── Web Series (6) ──
  { id: 13, category: "Web Series", title: "'Panchayat Season 4' is Coming — TVF Confirms", desc: "Jitendra Kumar will return as Abhishek Tripathi for the most anticipated season of India's beloved comedy.", img: "https://picsum.photos/seed/panchayat/400/250", time: "2h ago", tag: "Confirmed" },
  { id: 14, category: "Web Series", title: "Sacred Games Cinematic Universe Reboot in the Works", desc: "Netflix India is reportedly developing a spinoff series featuring new characters in the same dark universe.", img: "https://picsum.photos/seed/sacred/400/250", time: "8h ago", tag: "Exclusive" },
  { id: 41, category: "Web Series", title: "Kota Factory Season 3 First Look Teaser Out Now", desc: "Jeetu Bhaiya returns for the final chapter of TVF's beloved IIT coaching drama with an emotional teaser.", img: "https://picsum.photos/seed/kotafactory/400/250", time: "3h ago", tag: "Trending" },
  { id: 42, category: "Web Series", title: "Delhi Crime Season 3 Goes on Floor This Month", desc: "Shefali Shah reprises her award-winning role as DCP Vartika Chaturvedi in Netflix's acclaimed crime drama.", img: "https://picsum.photos/seed/delhicrime/400/250", time: "5h ago", tag: "New" },
  { id: 43, category: "Web Series", title: "Aspirants Season 2: Full Cast and Premiere Date Revealed", desc: "TVF's most emotionally resonant show returns with original cast and promises an even more powerful season.", img: "https://picsum.photos/seed/aspirants/400/250", time: "7h ago", tag: "Confirmed" },
  { id: 44, category: "Web Series", title: "The Family Man Season 3 — Manoj Bajpayee Drops Big Hint", desc: "The actor teased fans with a cryptic social media post suggesting Srikant Tiwari's return is imminent.", img: "https://picsum.photos/seed/familyman/400/250", time: "10h ago", tag: "Exclusive" },

  // ── Box Office (6) ──
  { id: 15, category: "Box Office", title: "Animal Crosses ₹900 Crore Worldwide in Record Time", desc: "Ranbir Kapoor's violent drama has become the fastest Bollywood film to cross this milestone globally.", img: "https://picsum.photos/seed/animal/400/250", time: "3h ago", tag: "Record" },
  { id: 16, category: "Box Office", title: "Dunki Beats Pathaan's Opening Weekend Collections", desc: "Shah Rukh Khan's emotional drama with Rajkumar Hirani surprised trade analysts with its massive numbers.", img: "https://picsum.photos/seed/dunki/400/250", time: "6h ago", tag: "Trending" },
  { id: 45, category: "Box Office", title: "Pushpa 2 Sets All-Time India Box Office Record", desc: "Allu Arjun's mass entertainer crosses ₹1800 crore worldwide making it India's highest-grossing film ever.", img: "https://picsum.photos/seed/pushpa2/400/250", time: "4h ago", tag: "Record" },
  { id: 46, category: "Box Office", title: "2025 Diwali Box Office: Multi-Film Clash Predicted", desc: "Trade experts forecast a ₹500 crore opening weekend as five big films are set to release on same weekend.", img: "https://picsum.photos/seed/diwalibox/400/250", time: "7h ago", tag: "Analysis" },
  { id: 47, category: "Box Office", title: "Hollywood Films Earn Record ₹2000 Crore in India in 2025", desc: "An unprecedented year for English films with Avatar 3 and Avengers 5 driving the massive jump in revenues.", img: "https://picsum.photos/seed/hwbox/400/250", time: "9h ago", tag: "New" },
  { id: 48, category: "Box Office", title: "Stree 3 Advance Booking Opens to Massive Response", desc: "The horror-comedy franchise's next film has already sold 10 lakh tickets in the first 24 hours of booking.", img: "https://picsum.photos/seed/stree3/400/250", time: "11h ago", tag: "Trending" },

  // ── Celebrity (6) ──
  { id: 17, category: "Celebrity", title: "Priyanka Chopra Jonas Launches Fashion Line in India", desc: "The global icon returns to her roots with a luxury ethnic wear collection inspired by her Bareilly childhood.", img: "https://picsum.photos/seed/priyanka/400/250", time: "1h ago", tag: "Fashion" },
  { id: 18, category: "Celebrity", title: "Alia Bhatt Named Brand Ambassador for Major Luxury Brand", desc: "The actress becomes the first Indian to headline the European fashion house's global campaign.", img: "https://picsum.photos/seed/alia/400/250", time: "5h ago", tag: "New" },
  { id: 49, category: "Celebrity", title: "Virat Kohli and Anushka Sharma Spotted in Maldives", desc: "The power couple is on a private vacation ahead of the cricket star's upcoming international series.", img: "https://picsum.photos/seed/virushka/400/250", time: "2h ago", tag: "Celebrity" },
  { id: 50, category: "Celebrity", title: "Katrina Kaif Breaks Internet with New Photoshoot", desc: "The actress's stunning magazine cover has garnered over 5 million likes within hours of being posted.", img: "https://picsum.photos/seed/katrina/400/250", time: "6h ago", tag: "Trending" },
  { id: 51, category: "Celebrity", title: "Hrithik Roshan Shares First Look at New Transformation", desc: "The fitness icon's dramatic body transformation for his next film has left fans in complete disbelief.", img: "https://picsum.photos/seed/hrithik/400/250", time: "8h ago", tag: "Exclusive" },
  { id: 52, category: "Celebrity", title: "Kareena Kapoor Completes 25 Years in Bollywood", desc: "The actress reflects on her incredible journey from Refugee to becoming one of cinema's greatest stars.", img: "https://picsum.photos/seed/kareena/400/250", time: "10h ago", tag: "Milestone" },

  // ── Interviews (6) ──
  { id: 19, category: "Interviews", title: "Amitabh Bachchan Opens Up About Life at 80", desc: "In an emotional exclusive, Big B talks legacy, KBC, and why he will never stop working.", img: "https://picsum.photos/seed/amitabh/400/250", time: "12h ago", tag: "Exclusive" },
  { id: 53, category: "Interviews", title: "Vidya Balan: 'I Never Let Box Office Define My Choices'", desc: "The powerhouse actress talks about her journey, feminism in cinema, and her upcoming thriller project.", img: "https://picsum.photos/seed/vidya/400/250", time: "5h ago", tag: "Exclusive" },
  { id: 54, category: "Interviews", title: "SS Rajamouli on His Global Ambitions Post-RRR", desc: "The master filmmaker speaks exclusively about SSMB29, Hollywood and what truly drives his creative vision.", img: "https://picsum.photos/seed/rajamouli/400/250", time: "7h ago", tag: "Exclusive" },
  { id: 55, category: "Interviews", title: "Nawazuddin Siddiqui: 'Struggle Shaped Every Performance I Give'", desc: "The versatile actor shares never-heard stories from his early days and what acting truly means to him.", img: "https://picsum.photos/seed/nawaz/400/250", time: "9h ago", tag: "Exclusive" },
  { id: 56, category: "Interviews", title: "Taapsee Pannu: 'Women-Centric Films Are Now Mainstream'", desc: "The actress discusses Bollywood's evolution and why she only picks roles that challenge her deeply.", img: "https://picsum.photos/seed/taapsee/400/250", time: "1d ago", tag: "Exclusive" },
  { id: 57, category: "Interviews", title: "Ayushmann Khurrana on Choosing Content Over Commerce", desc: "The National Award winner reveals the secret behind his extraordinary streak of unconventional hit films.", img: "https://picsum.photos/seed/ayushmann/400/250", time: "1d ago", tag: "Exclusive" },

  // ── Reviews (6) ──
  { id: 20, category: "Reviews", title: "Jawan Review: SRK's Mass Entertainer is a Thunderous Experience", desc: "★★★★½ Atlee's blockbuster is pure adrenaline — a cinematic event that demands the biggest screen.", img: "https://picsum.photos/seed/jawan/400/250", time: "1d ago", tag: "Review" },
  { id: 58, category: "Reviews", title: "Pathaan Review: Shah Rukh Khan's Triumphant Return ★★★★", desc: "A slick, fun spy thriller that reminds us exactly why SRK is the king of Bollywood mass entertainment.", img: "https://picsum.photos/seed/pathaan/400/250", time: "2d ago", tag: "Review" },
  { id: 59, category: "Reviews", title: "Kalki 2898 AD Review: A Visually Stunning Epic ★★★★", desc: "Nag Ashwin delivers India's most ambitious sci-fi spectacle with a cast that fires on all cylinders.", img: "https://picsum.photos/seed/kalki/400/250", time: "3d ago", tag: "Review" },
  { id: 60, category: "Reviews", title: "12th Fail Review: Most Inspiring Indian Film of the Decade ★★★★★", desc: "Vikrant Massey delivers a career-best performance in this deeply moving true story of perseverance.", img: "https://picsum.photos/seed/12thfail/400/250", time: "4d ago", tag: "Review" },
  { id: 61, category: "Reviews", title: "Leo Review: Vijay's Stylish Actioner Delivers the Goods ★★★½", desc: "Lokesh Kanagaraj's mass entertainer works best as a pure fan-service spectacle for Thalapathy loyalists.", img: "https://picsum.photos/seed/leo/400/250", time: "5d ago", tag: "Review" },
  { id: 62, category: "Reviews", title: "Dunki Review: A Bittersweet Hirani Film With Heart ★★★", desc: "Shah Rukh Khan and Rajkumar Hirani make a film that tugs at heartstrings even when the plot meanders.", img: "https://picsum.photos/seed/dunkirev/400/250", time: "6d ago", tag: "Review" },

  // ── Entertainment (6) ──
  { id: 21, category: "Entertainment", title: "IIFA 2025 Winners List: The Night's Biggest Moments", desc: "From surprise wins to emotional speeches, here's everything that happened at this year's IIFA ceremony.", img: "https://picsum.photos/seed/iifa/400/250", time: "10h ago", tag: "Awards" },
  { id: 22, category: "Entertainment", title: "Filmfare Awards 2025: Complete Winners Announced", desc: "Bollywood's most prestigious night crowned its best with several upsets and well-deserved victories.", img: "https://picsum.photos/seed/filmfare/400/250", time: "1d ago", tag: "Awards" },
  { id: 63, category: "Entertainment", title: "Screen Awards 2025: Full List of Winners and Highlights", desc: "Another glittering awards night celebrated the best of Indian cinema with some memorable performances.", img: "https://picsum.photos/seed/screenawards/400/250", time: "2d ago", tag: "Awards" },
  { id: 64, category: "Entertainment", title: "Bollywood's Most Controversial Moments of 2025 Revisited", desc: "From feuds to shocking confessions, this year in entertainment was anything but boring for the film industry.", img: "https://picsum.photos/seed/controversy/400/250", time: "1d ago", tag: "Trending" },
  { id: 65, category: "Entertainment", title: "Top 10 Most Googled Celebrities in India This Year", desc: "The annual Google Year in Search reveals which stars dominated public curiosity throughout 2025.", img: "https://picsum.photos/seed/google2025/400/250", time: "2d ago", tag: "New" },
  { id: 66, category: "Entertainment", title: "Met Gala 2025: Every Indian Celebrity's Look Ranked", desc: "Priyanka, Deepika and Alia lit up fashion's biggest night — we rank every desi star's iconic outfit.", img: "https://picsum.photos/seed/metgala/400/250", time: "3d ago", tag: "Fashion" },
];

// ─── HELPERS ──────────────────────────────────────────────────────
export function getNewsBySlug(slug) {
  if (slug === "latest") return ALL_NEWS;
  return ALL_NEWS.filter(
    (n) => n.category.toLowerCase().replace(/\s+/g, "-") === slug
  );
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const TAG_COLORS = {
  Breaking: "#e63946",
  Exclusive: "#c77dff",
  Trending: "#f4a261",
  New: "#06d6a0",
  Record: "#457b9d",
  Celebrity: "#b5838d",
  Confirmed: "#2a9d8f",
  Fashion: "#e9c46a",
  Awards: "#ef476f",
  Review: "#264653",
  Milestone: "#e76f51",
  Analysis: "#6d6875",
  Returning: "#2a9d8f",
};