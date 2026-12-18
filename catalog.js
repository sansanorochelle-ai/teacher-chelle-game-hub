const games = [
  {
    "title": "Frozen Dessert Café",
    "category": "Vocabulary",
    "emoji": "🍦",
    "description": "Explore frozen desserts and practice English.",
    "path": "icecream.html",
    "recent": true
  },
  {
    "title": "Pier 39 Story Quest",
    "category": "Stories",
    "emoji": "🦭",
    "description": "Answer story questions and earn rewards.",
    "path": "pier-39-story-quest-3.html",
    "recent": true
  },
  {
    "title": "S or Z? Phonics Tilt",
    "category": "Phonics",
    "emoji": "🔤",
    "description": "Practice distinguishing S and Z sounds.",
    "path": "s-or-z-phonics-tilt-2.html",
    "recent": true
  },
  {
    "title": "Thanksgiving Hidden Objects",
    "category": "Seasonal",
    "emoji": "🦃",
    "description": "Find hidden objects in Thanksgiving scenes.",
    "path": "thanksgiving-hidden-objects.html",
    "recent": true
  },
  {
    "title": "Contraction Lab",
    "category": "Grammar",
    "emoji": "🧪",
    "description": "Learn and practice English contractions.",
    "path": "contraction-lab-1.html",
    "recent": true
  },
  {
    "title": "Little Market Games",
    "category": "Vocabulary",
    "emoji": "🍎",
    "description": "Practice fruit vocabulary with matching and word search.",
    "path": "fruit-market-games-1.html",
    "recent": true
  },
  {
    "title": "Fruit Slash Vocabulary",
    "category": "Vocabulary",
    "emoji": "🍉",
    "description": "Slash the correct fruits in a vocabulary challenge.",
    "path": "fruit-slash-vocabulary-3.html",
    "recent": true
  },
  {
    "title": "Market Dash",
    "category": "Vocabulary",
    "emoji": "🛒",
    "description": "Practice Grade 4 English at the market.",
    "path": "market-dash.html",
    "recent": true
  },
  {
    "title": "Plants vs. Zombies: Weather & Feelings",
    "category": "Speaking",
    "emoji": "🌻",
    "description": "Practice weather and feelings in a team game.",
    "path": "plants-vs-zombies-updated.html",
    "recent": true
  },
  {
    "title": "Pikmin Garden Party",
    "category": "Speaking",
    "emoji": "🌱",
    "description": "Review weather and feelings with team challenges.",
    "path": "sprout-quest.html",
    "recent": true
  },
  {
    "title": "Sunny Side Café",
    "category": "Vocabulary",
    "emoji": "🍳",
    "description": "Practice food vocabulary in café activities.",
    "path": "sunny-side-cafe-10-rounds.html",
    "recent": true
  },
  {
    "title": "Whack a Word: U–Z",
    "category": "Phonics",
    "emoji": "🔨",
    "description": "Tap words beginning with the target letter.",
    "path": "alien-packing-panic.html"
  },
  {
    "title": "Birthday Age Adventure",
    "category": "Speaking",
    "emoji": "🎂",
    "description": "Practice asking and answering about age.",
    "path": "birthday-age-game.html"
  },
  {
    "title": "Color by Word",
    "category": "Colors",
    "emoji": "🎨",
    "description": "Read color words and paint pictures.",
    "path": "color-by-word-2.html"
  },
  {
    "title": "Color Cup Challenge",
    "category": "Colors",
    "emoji": "🥤",
    "description": "Practice colors with cup challenges.",
    "path": "color-cup-challenge-3.html"
  },
  {
    "title": "Grade 3 Word Board",
    "category": "Phonics",
    "emoji": "🔤",
    "description": "Reveal words and rewards on a classroom board.",
    "path": "grade-3-ae.html"
  },
  {
    "title": "Halloween Magic & Treats",
    "category": "Seasonal",
    "emoji": "🎃",
    "description": "Explore Halloween vocabulary and activities.",
    "path": "halloween-knock-knock-1.html"
  },
  {
    "title": "I Spy Colors",
    "category": "Colors",
    "emoji": "🔎",
    "description": "Find ten objects matching each color.",
    "path": "i-spy-natural-1.html"
  },
  {
    "title": "Little Detectives",
    "category": "Vocabulary",
    "emoji": "🕵️",
    "description": "Explore clues and practice English.",
    "path": "little-detectives-3.html"
  },
  {
    "title": "Number Carnival: 6–10",
    "category": "Numbers",
    "emoji": "🎈",
    "description": "Count and recognize numbers six to ten.",
    "path": "number-garden-6-10.html"
  },
  {
    "title": "Oral Test: Star Quest",
    "category": "Speaking",
    "emoji": "⭐",
    "description": "Practice oral English with classroom challenges.",
    "path": "oral-test-star-quest-1.html"
  },
  {
    "title": "Pencil Case Story Quest",
    "category": "Stories",
    "emoji": "✏️",
    "description": "Answer story questions and earn rewards.",
    "path": "pencil-case-story-quest-1.html"
  },
  {
    "title": "Phonics Bus",
    "category": "Phonics",
    "emoji": "🚌",
    "description": "Customize letters and practice their sounds.",
    "path": "phonics-bus.html"
  },
  {
    "title": "Phonics Cup Shuffle",
    "category": "Phonics",
    "emoji": "🥤",
    "description": "Listen, follow the cups and find the word.",
    "path": "phonics-cup-shuffle-grade3-u-z-3.html"
  },
  {
    "title": "Sound Safari: F–O",
    "category": "Phonics",
    "emoji": "🦁",
    "description": "Review letter sounds and vocabulary.",
    "path": "phonics-ff-oo-corrected.html"
  },
  {
    "title": "Pip’s School Club",
    "category": "Vocabulary",
    "emoji": "🖌️",
    "description": "Review school supplies and colors.",
    "path": "pips-big-brush-club-1.html"
  },
  {
    "title": "Garden Battle: Names & Ages",
    "category": "Speaking",
    "emoji": "🌻",
    "description": "Practice names, ages, weather and feelings.",
    "path": "plants-vs-zombies-names-and-ages.html"
  },
  {
    "title": "Sentence Endings",
    "category": "Grammar",
    "emoji": "❗",
    "description": "Learn and practice ending punctuation.",
    "path": "punctuation-discussion-and-game-1.html"
  },
  {
    "title": "Pikmin Garden Story Quest",
    "category": "Stories",
    "emoji": "🌱",
    "description": "Answer school-supply story questions.",
    "path": "school-supplies-pikmin-story-quest.html"
  },
  {
    "title": "Reading Roll Quest",
    "category": "Phonics",
    "emoji": "🎲",
    "description": "Team reading and phonics board game.",
    "path": "wordgame.html"
  }
];