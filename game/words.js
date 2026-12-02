// LADDER UP! — the word lists.
// Hand-picked common words, chosen so the ladder graph is dense: most words
// sit one letter away from several others, so every level has many routes.
// Only these words count as real in the game. Each list holds unique words
// of exactly its length; the loader below enforces that, so a stray entry
// can never break a level.
export const WORDS_3 = [
  // -AT family and friends
  "CAT", "BAT", "RAT", "MAT", "HAT", "SAT", "FAT", "PAT", "VAT",
  "COT", "DOT", "GOT", "HOT", "LOT", "NOT", "POT", "ROT", "TOT",
  "COG", "DOG", "FOG", "HOG", "LOG", "JOG", "BOG",
  "COW", "HOW", "NOW", "BOW", "SOW", "WOW", "MOW",
  "COP", "HOP", "TOP", "MOP", "POP", "SAP", "MAP", "CAP", "NAP", "TAP", "LAP",
  "CUP", "PUP", "SUP", "HUT", "CUT", "NUT", "BUT", "PUT", "GUT",
  "BED", "RED", "FED", "LED", "WED", "BEG", "LEG", "PEG", "KEG",
  "PEN", "HEN", "TEN", "DEN", "MEN", "WET", "PET", "SET", "NET", "MET",
  "SIT", "HIT", "FIT", "PIT", "BIT", "KIT", "LIT", "WIT",
  "SIN", "WIN", "PIN", "FIN", "BIN", "DIN", "TIN", "KIN",
  "SUN", "RUN", "FUN", "GUN", "BUN", "NUN", "PUN",
  "CAN", "MAN", "PAN", "FAN", "RAN", "VAN", "TAN", "BAN",
  "CAR", "BAR", "FAR", "JAR", "TAR", "WAR", "OAR", "EAR",
  "SEE", "BEE", "FEE", "PEE", "TEA", "SEA", "PEA",
  "SON", "TON", "WON", "CON", "DON", "ION",
  "BIG", "DIG", "FIG", "JIG", "PIG", "RIG", "WIG",
  "BAG", "RAG", "TAG", "WAG", "GAG", "LAG", "NAG", "SAG",
  "BOX", "FOX", "LOX", "POX", "COX",
  "DAY", "BAY", "HAY", "JAY", "LAY", "MAY", "PAY", "SAY", "WAY",
  "BOY", "TOY", "JOY", "COY",
  "EYE", "RYE", "DYE", "LYE",
  "ICE", "ACE", "AGE", "APE", "ARE", "ATE", "AVE", "AXE",
  "USE", "CUE", "DUE", "HUE", "SUE",
  "ONE", "OWE", "ORE", "ODE",
  "AIR", "OIL", "OLD", "OWL", "OWN",
  "SKY", "SHY", "CRY", "TRY", "FLY", "DRY", "FRY",
  "ZOO", "ZAP", "ZIP", "ZIG", "ZAG",
];

export const WORDS_4 = [
  "BALL", "CALL", "FALL", "HALL", "MALL", "TALL", "WALL",
  "BELL", "FELL", "SELL", "TELL", "WELL", "YELL",
  "BILL", "FILL", "HILL", "KILL", "MILL", "PILL", "WILL",
  "BOOK", "COOK", "LOOK", "TOOK",
  "FOOT", "BOOT", "ROOT", "SOOT", "COOT",
  "BEAR", "DEAR", "FEAR", "GEAR", "HEAR", "NEAR", "PEAR", "TEAR", "WEAR",
  "BEAN", "DEAN", "LEAN", "MEAN", "BEAM", "SEAM", "TEAM",
  "CAKE", "LAKE", "MAKE", "TAKE", "BAKE", "FAKE", "SAKE", "WAKE",
  "COLD", "GOLD", "HOLD", "SOLD", "TOLD", "FOLD", "MOLD",
  "COOL", "FOOL", "POOL", "TOOL", "WOOL", "MOON", "NOON", "SOON",
  "DOOR", "POOR", "MOOR",
  "FISH", "DISH", "WISH",
  "FIRE", "TIRE", "WIRE", "HIRE", "DIRE", "SIRE",
  "GAME", "CAME", "DAME", "FAME", "LAME", "NAME", "SAME", "TAME",
  "GAVE", "CAVE", "SAVE", "WAVE", "PAVE",
  "GONE", "DONE", "BONE", "CONE", "LONE", "NONE", "TONE", "ZONE",
  "HAND", "LAND", "SAND", "BAND", "WAND",
  "HARD", "CARD", "YARD", "BARD", "WARD",
  "HELP", "HELD", "HELL", "HEEL",
  "JUMP", "BUMP", "DUMP", "PUMP", "LUMP",
  "KING", "RING", "SING", "WING", "PING", "DING",
  "KIND", "MIND", "WIND", "BIND", "FIND",
  "LION", "IRON", "ICON",
  "LOVE", "MOVE", "DOVE", "COVE",
  "MICE", "RICE", "NICE", "DICE", "LICE",
  "MINE", "FINE", "LINE", "PINE", "WINE", "NINE", "DINE",
  "MOST", "POST", "COST", "LOST", "HOST", "DUST", "JUST", "MUST",
  "NOTE", "VOTE", "MOTE", "COTE",
  "OPEN", "OVEN", "OMEN",
  "PAGE", "RAGE", "SAGE", "WAGE", "CAGE",
  "PAIN", "RAIN", "GAIN", "MAIN",
  "PARK", "DARK", "MARK", "BARK", "LARK", "HARK",
  "PART", "CART", "DART", "MART", "TART", "WART",
  "PEAK", "BEAK", "LEAK", "WEAK", "SOAK",
  "PEER", "SEER", "DEER", "BEER",
  "PICK", "KICK", "LICK", "SICK", "TICK", "WICK",
  "PILE", "FILE", "MILE", "TILE", "WILE",
  "PINK", "LINK", "SINK", "WINK", "RINK",
  "PLAY", "CLAY", "PRAY", "GRAY", "TRAY",
  "PLOT", "SLOT", "BLOT", "CLOT",
  "PLUG", "SLUG", "DRUG", "SNUG",
  "POEM", "POET",
  "POUR", "SOUR", "TOUR", "FOUR",
  "PUSH", "BUSH", "RUSH", "HUSH", "LUSH",
  "QUIT", "QUIZ",
  "RACE", "FACE", "LACE", "MACE", "PACE",
  "RAIL", "FAIL", "HAIL", "JAIL", "MAIL", "NAIL", "SAIL", "TAIL",
  "RANG", "BANG", "FANG", "GANG", "HANG", "SANG",
  "RANK", "BANK", "TANK", "SANK",
  "RANT", "CANT", "PANT",
  "RATE", "FATE", "GATE", "HATE", "LATE", "MATE",
  "READ", "BEAD", "DEAD", "HEAD", "LEAD", "MEAD",
  "REAL", "SEAL", "DEAL", "HEAL", "MEAL", "VEAL",
  "REAR", "SEAR",
  "REST", "BEST", "NEST", "TEST", "VEST", "WEST", "PEST",
  "RIDE", "HIDE", "SIDE", "TIDE", "WIDE",
  "RISE", "WISE", "NOSE", "ROSE", "LOSE",
  "ROAD", "LOAD", "TOAD", "GOAD",
  "ROAM", "FOAM", "LOAM",
  "ROAR", "BOAR", "SOAR",
  "ROCK", "LOCK", "SOCK", "COCK", "DOCK",
  "RODE", "CODE", "MODE", "NODE",
  "ROLE", "POLE", "HOLE", "MOLE", "SOLE",
  "ROLL", "DOLL", "POLL", "TOLL",
  "ROOF", "HOOF", "WOOF",
  "ROOM", "BOOM", "DOOM", "LOOM",
  "RULE", "MULE",
  "RUNG", "HUNG", "SUNG", "BUNG",
  "RUST", "BUST",
  "SACK", "BACK", "HACK", "LACK", "PACK", "TACK",
  "SAFE", "CAFE",
  "SALE", "BALE", "DALE", "GALE", "HALE", "MALE", "PALE", "TALE",
  "SALT", "MALT",
  "SANE", "CANE", "LANE", "MANE", "PANE",
  "SASH", "CASH", "DASH", "HASH", "LASH", "MASH",
  "SAWN", "DAWN", "FAWN", "LAWN", "PAWN",
  "SEAT", "BEAT", "FEAT", "HEAT", "MEAT", "NEAT", "PEAT",
  "SEED", "DEED", "FEED", "HEED", "NEED", "WEED",
  "SEEK", "PEEK", "WEEK",
  "SEEM", "DEEM",
  "SEEN", "BEEN", "KEEN",
  "SEEP", "DEEP", "KEEP", "WEEP",
  "SEND", "BEND", "LEND", "MEND", "TEND",
  "SENT", "BENT", "DENT", "LENT", "RENT", "WENT",
  "SHIP", "CHIP", "WHIP",
  "SHOE", "SHOO",
  "SHOP", "CHOP", "CROP", "DROP", "PROP",
  "SHOT",
  "SHOW", "BLOW", "FLOW", "GLOW", "SLOW",
  "SHUT", "SHUN",
  "SIGH", "HIGH",
  "SIGN",
  "SILK", "MILK",
  "SITE", "BITE", "KITE", "LITE", "MITE", "RITE",
  "SIZE", "FIZZ",
  "SKIN", "SKIP", "SKIT",
  "SLAB", "SLAM", "SLAP", "SLAT",
  "SLID", "SLIM", "SLIP", "SLIT",
  "SLUM", "PLUM", "DRUM",
  "SLUR", "SPUR",
  "SMUG",
  "SNAP", "SNAG",
  "SNIP",
  "SOAP",
  "SOFT", "LOFT",
  "SOIL", "TOIL", "BOIL", "COIL",
  "SOME", "DOME", "HOME",
  "SONG", "LONG", "GONG",
  "SORE", "BORE", "CORE", "FORE", "GORE", "MORE", "WORE",
  "SORT", "FORT", "PORT", "WORT",
  "SOUL", "FOUL",
  "SOUP",
  "SOWN", "DOWN",
  "SPAN", "SPAR",
  "SPAT",
  "SPIN", "SPIT",
  "SPOT", "SPUN",
  "STAB", "STAG", "STAR", "STAY",
  "STEM", "STEP",
  "STEW", "STOW",
  "STIR",
  "STOP",
  "STUB", "STUD",
  "STUN",
  "SUCH", "MUCH",
  "SUIT",
  "SULK", "BULK",
  "SUNK", "HUNK",
  "SURE", "CURE", "PURE",
  "SURF", "TURF",
  "SWAB", "SWAP",
  "SWAM", "SWAN",
  "SWAY",
  "SWIM",
  "SYNC",
];

/** Clean one list: uppercase, exact length, unique, sorted for stable play. */
export function cleanList(list, len) {
  const seen = new Set();
  const out = [];
  for (const raw of list) {
    const w = String(raw).toUpperCase();
    if (w.length !== len) continue;
    if (!/^[A-Z]+$/.test(w)) continue;
    if (seen.has(w)) continue;
    seen.add(w);
    out.push(w);
  }
  out.sort();
  return out;
}

/** The word set for a word length, as a Set for O(1) lookup. */
export function wordSet(len) {
  const list = len === 3 ? WORDS_3 : len === 4 ? WORDS_4 : [];
  return new Set(cleanList(list, len));
}

/** How many letters differ between two same-length words. */
export function letterDistance(a, b) {
  if (a.length !== b.length) return Infinity;
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
  return n;
}
