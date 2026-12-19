import {
  barComparison,
  bodyOf,
  bullet,
  heading,
  inlineArt,
  numbered,
  paragraph,
  pullQuote,
  quote,
  resetPortableKeys,
  scoutingNote,
  statCallout,
} from "./portable";
import type {
  Article,
  Author,
  HomepageCuration,
  ImageAsset,
  SiteSettings,
} from "./types";

resetPortableKeys();

function art(file: string, alt: string, caption: string, portrait = true): ImageAsset {
  return {
    src: `/art/${file}-landscape.svg`,
    portraitSrc: portrait ? `/art/${file}-portrait.svg` : undefined,
    alt,
    width: 1600,
    height: 1000,
    portraitWidth: 900,
    portraitHeight: 1200,
    caption,
    credit: "UNMARKED illustration · sample edition",
    focalX: 48,
    focalY: 42,
  };
}

function photo(file: string, alt: string): ImageAsset {
  return {
    src: `/art/${file}.svg`,
    alt,
    width: 800,
    height: 800,
    credit: "UNMARKED illustration · sample edition",
  };
}

export const fixtureAuthors: Author[] = [
  {
    id: "author-mira",
    name: "Mira Ellison",
    slug: "mira-ellison",
    bio: "Writes tactical features for the sample edition. Interested in the pass before the pass.",
    photo: photo("author-mira", "Illustrated portrait of Mira Ellison"),
    links: [{ label: "Sample desk", href: "https://example.com/mira-ellison" }],
  },
  {
    id: "author-jonah",
    name: "Jonah Reed",
    slug: "jonah-reed",
    bio: "Covers news with an angle. Separates confirmed team news from the writer’s reading of the shape.",
    photo: photo("author-jonah", "Illustrated portrait of Jonah Reed"),
    links: [],
  },
  {
    id: "author-amina",
    name: "Amina Okonkwo",
    slug: "amina-okonkwo",
    bio: "Scouting writer for the sample edition. Profiles fictional players with one clear next question.",
    photo: photo("author-amina", "Illustrated portrait of Amina Okonkwo"),
    links: [{ label: "Notes", href: "https://example.com/amina-okonkwo" }],
  },
  {
    id: "author-luca",
    name: "Luca Varga",
    slug: "luca-varga",
    bio: "Writes culture and business pieces. Looks at the rooms, rituals and money around the match.",
    photo: photo("author-luca", "Illustrated portrait of Luca Varga"),
    links: [],
  },
];

const [mira, jonah, amina, luca] = fixtureAuthors;

const coverArt = art(
  "cover-run",
  "Tactical diagram of a winger pulling a fullback wide so a midfielder can attack the channel",
  "Three frames: the wide run, the fullback following, the channel opening.",
);
const scoutArt = art(
  "scout-six",
  "A No. 6 scanning four passing lanes before receiving the ball",
  "The picture a holding midfielder needs before the first touch.",
);
const dataArt = art(
  "data-shots",
  "Two sample shot maps labelled Sample A and Sample B",
  "Illustrative shot locations across two marked sample periods.",
);

export const fixtureSettings: SiteSettings = {
  publicationName: "UNMARKED",
  slogan: "Football through an unmarked lens.",
  description:
    "An independent football magazine of news, analysis, scouting and culture.",
  contactEmail: "desk@unmarked.example",
  socials: [{ label: "Instagram", href: "https://www.instagram.com/unmarked360" }],
};

export const fixtureCuration: HomepageCuration = {
  coverId: "article-cover-run",
  scoutingId: "article-scout-six",
  dataId: "article-data-shots",
};

export const fixtureArticles: Article[] = [
  {
    id: "article-cover-run",
    status: "published",
    slug: "the-run-that-made-the-pass-possible",
    title: "The run that made the pass possible",
    deck: "A winger pulled the fullback wide. The useful action was the channel that opened behind that chase.",
    section: "analysis",
    series: "the-bigger-picture",
    author: mira,
    publishedAt: "2026-12-16T09:00:00.000Z",
    editedAt: "2026-12-16T15:30:00.000Z",
    hero: coverArt,
    body: bodyOf([
      paragraph(
        "This is a sample-edition analysis. The players, club and sequence are fictional. The point is the order of actions, not a claim about a real match.",
      ),
      heading("Frame one: the winger leaves the touchline late"),
      paragraph(
        "Ivo Calder starts high and narrow for Northquay Athletic. When the holding midfielder receives, Calder does not sprint immediately. He waits until the opposing fullback has set his feet, then runs outside him toward the corner of the box.",
      ),
      paragraph(
        "The run is easy to miss because the ball is still two passes away. Its job is not to receive. Its job is to make the fullback choose between the touchline and the inside lane.",
      ),
      inlineArt(coverArt),
      heading("Frame two: the fullback follows the shirt"),
      paragraph(
        "The fullback follows Calder because the alternative is a free cross. That choice is rational. It is also the moment the back line loses its spare man on the inside.",
      ),
      pullQuote(
        "The pass looks simple only after someone has already moved the defender who would have blocked it.",
      ),
      heading("Frame three: the midfielder attacks the channel"),
      paragraph(
        "Northquay’s No. 8, Sera Lind, arrives in the lane Calder vacated. Lind does not need a spectacular first touch. The fullback is already travelling toward the byline, and the centre-back is occupied by the striker.",
      ),
      numbered("Calder pins the fullback toward the touchline."),
      numbered("Lind receives on the half-turn in the opened channel."),
      numbered("The cut-back becomes available because the near defender has left."),
      heading("What this reading does not claim"),
      paragraph(
        "This sequence is an interpretation of a drawn pattern. It is not a tracked-data report. In a real match the same run can fail if the fullback refuses to follow, or if Lind arrives a beat late.",
      ),
      quote(
        "Watch the runner who never asks for the ball. That is often the player who made the later pass possible.",
      ),
    ]),
    sources: [
      {
        label: "Sample edition tactical notes, Northquay Athletic training pattern",
        href: "https://example.com/unmarked/sample-tactical-notes",
        kind: "confirmed",
      },
    ],
    tags: {
      players: ["Ivo Calder", "Sera Lind"],
      clubs: ["Northquay Athletic"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-scout-six",
    status: "published",
    slug: "what-a-no-6-sees-before-the-ball-arrives",
    title: "What a No. 6 sees before the ball arrives",
    deck: "Nia Okada’s first useful action is a scan, not a tackle. The question is whether that picture survives pressure.",
    section: "scouting",
    series: "under-the-radar",
    author: amina,
    publishedAt: "2026-12-15T11:00:00.000Z",
    hero: scoutArt,
    body: bodyOf([
      paragraph(
        "Nia Okada is a fictional holding midfielder at Eastmere United, written for this sample edition. Treat every observation as illustrative.",
      ),
      heading("The picture before the first touch"),
      paragraph(
        "On the sample clips, Okada checks the far shoulder twice before the centre-back plays in. The first look finds the No. 8. The second look finds the weak-side fullback. Only then does Okada open the body to receive.",
      ),
      inlineArt(scoutArt),
      scoutingNote(
        "Strength",
        "Receives on the half-turn when the first scan is clean, then plays the third-man pass instead of the obvious square ball.",
      ),
      scoutingNote(
        "Limitation",
        "When pressed from the blind side, the second scan disappears. Okada then plays a rushed pass back to the goalkeeper.",
      ),
      heading("Tactical fit"),
      paragraph(
        "Okada suits a side that builds with a single pivot and asks the No. 6 to find the free fullback. A double pivot would hide the scanning weakness. A high press against a team that jumps the first pass would expose it.",
      ),
      heading("What to watch next"),
      paragraph(
        "The next useful sample is a match in which Eastmere’s centre-backs are forced to play into Okada with a runner arriving from behind. Count how often the second shoulder check still happens.",
      ),
    ]),
    sources: [
      {
        label: "Sample scouting clips, Eastmere United U21 pattern session",
        href: "https://example.com/unmarked/sample-scouting-clips",
        kind: "report",
      },
    ],
    tags: {
      players: ["Nia Okada"],
      clubs: ["Eastmere United"],
      competitions: ["Sample League"],
    },
    scouting: {
      playerName: "Nia Okada",
      position: "Holding midfielder",
      club: "Eastmere United",
      age: "19",
      observation:
        "Checks both shoulders before receiving, then prefers the third-man pass over the safe recycle.",
      strengths: [
        "Scans twice before the first touch when given time",
        "Finds the weak-side fullback instead of forcing the centre",
      ],
      limitations: [
        "Loses the second scan when pressed from the blind side",
        "Can rush the pass back to the goalkeeper under that pressure",
      ],
      tacticalFit:
        "Best as a single pivot in a side that builds slowly and asks the No. 6 to switch play.",
      watchNext:
        "Does the second shoulder check survive when a runner arrives from behind?",
    },
  },
  {
    id: "article-data-shots",
    status: "published",
    slug: "where-did-the-shots-go",
    title: "Where did the shots go?",
    deck: "Two short sample periods show a shift toward the box. The counts are small, and that limit is the story.",
    section: "analysis",
    series: "by-the-numbers",
    author: mira,
    publishedAt: "2026-12-14T10:00:00.000Z",
    hero: dataArt,
    body: bodyOf([
      paragraph(
        "All figures below are illustrative sample-edition data. They are not taken from a real competition feed.",
      ),
      heading("The two marked periods"),
      paragraph(
        "Sample A covers four fictional matches before a shape change. Sample B covers the next four. The question is not whether Vale Rovers became a better shooting side. The question is where the attempts moved.",
      ),
      barComparison({
        title: "Shots from outside the box",
        unit: "shots",
        period: "Two four-match sample periods",
        source: "UNMARKED sample edition ledger",
        sampleSize: "Sample A: 18 shots; Sample B: 16 shots",
        bars: [
          { label: "Sample A, outside the box", value: 11 },
          { label: "Sample B, outside the box", value: 5 },
        ],
      }),
      barComparison({
        title: "Shots from inside the box",
        unit: "shots",
        period: "Two four-match sample periods",
        source: "UNMARKED sample edition ledger",
        sampleSize: "Sample A: 18 shots; Sample B: 16 shots",
        bars: [
          { label: "Sample A, inside the box", value: 7 },
          { label: "Sample B, inside the box", value: 11 },
        ],
      }),
      statCallout({
        value: "11 → 5",
        unit: "shots outside the box",
        interpretation:
          "The later sample produced fewer hopeful attempts from range, not a sudden leap in total volume.",
        period: "Four fictional matches before and after the shape change",
        source: "UNMARKED sample edition ledger",
        sampleSize: "34 shots across eight matches",
      }),
      heading("Why the sample is limited"),
      paragraph(
        "Eight matches cannot prove a lasting change. A single 3–0 win inflates Sample B’s box entries. The useful reading is narrower: the later side stopped treating the edge of the box as a default shot location.",
      ),
      paragraph(
        "A larger sample would need the same definition of a shot, the same pitch zones, and a note of game state. None of that is available in this illustrative ledger.",
      ),
    ]),
    sources: [
      {
        label: "UNMARKED sample edition ledger, Vale Rovers shot zones",
        href: "https://example.com/unmarked/sample-shot-ledger",
        kind: "data",
      },
    ],
    tags: {
      players: [],
      clubs: ["Vale Rovers"],
      competitions: ["Sample League"],
    },
    statHighlight: {
      value: "11 → 5",
      unit: "shots outside the box",
      interpretation:
        "Across two short sample periods, Vale Rovers took fewer shots from range and more from inside the box.",
      period: "Two four-match sample periods",
      source: "UNMARKED sample edition ledger",
      sampleSize: "34 shots",
    },
  },
  {
    id: "article-news-overlap",
    status: "published",
    slug: "the-fullback-who-stopped-overlapping",
    title: "The fullback who stopped overlapping",
    deck: "Kestrel Town confirmed a change of fullback. The interesting effect is the winger who now has to create alone.",
    section: "news",
    author: jonah,
    publishedAt: "2026-12-13T16:00:00.000Z",
    hero: art(
      "news-overlap",
      "Diagram of a fullback holding position instead of overlapping a winger",
      "The overlap disappears, and the winger’s isolation becomes the story.",
    ),
    body: bodyOf([
      paragraph(
        "Confirmed: Kestrel Town named Pilar Mendes at right-back for the next sample fixture. Reported: the staff want fewer overlapping runs while the side protects a narrow lead pattern.",
      ),
      paragraph(
        "Interpretation: if Mendes holds, winger Élodie Marceau loses the runner who used to drag the opposing fullback inside. Marceau can still beat a player one-v-one. The cut-back becomes harder.",
      ),
      heading("What to watch"),
      paragraph(
        "A conservative fullback can tidy the rest defence and still make the attack more predictable. Watch whether Marceau starts receiving closer to the box, or whether Kestrel simply cross less.",
      ),
    ]),
    sources: [
      {
        label: "Kestrel Town sample team sheet",
        href: "https://example.com/unmarked/kestrel-team-sheet",
        kind: "confirmed",
      },
      {
        label: "Training-ground report, labelled as report in this sample edition",
        href: "https://example.com/unmarked/kestrel-training-report",
        kind: "report",
      },
    ],
    tags: {
      players: ["Pilar Mendes", "Élodie Marceau"],
      clubs: ["Kestrel Town"],
      competitions: ["Sample League"],
    },
    whyItMatters:
      "The team news is a fullback change. The football question is whether the winger still has a runner who can unbalance the last line.",
  },
  {
    id: "article-shortlist-press",
    status: "published",
    slug: "three-names-for-the-same-pressing-trap",
    title: "Three names for the same pressing trap",
    deck: "A shortlist built around one question: who can jump the opponent’s first pass without opening the middle?",
    section: "scouting",
    series: "the-shortlist",
    author: amina,
    publishedAt: "2026-12-12T12:00:00.000Z",
    hero: art(
      "shortlist-press",
      "Three pressing lanes drawn toward a trapped fullback",
      "A shortlist organised around one pressing question.",
    ),
    body: bodyOf([
      paragraph(
        "This shortlist uses fictional players. It is a sample of how UNMARKED groups names around a scouting question.",
      ),
      bullet("Rune Halvorsen, Lowfield Wanderers: jumps early, sometimes too early."),
      bullet(
        "Amari Cole, Redharbour FC: waits for the heavy touch, then locks the line.",
      ),
      bullet(
        "Sofia Petrov, Northquay Athletic: presses in a curve that hides the pivot.",
      ),
      paragraph(
        "The useful comparison is not who wins the ball more often. It is who leaves the centre covered after the jump.",
      ),
    ]),
    sources: [
      {
        label: "Sample shortlist notes",
        href: "https://example.com/unmarked/sample-shortlist",
        kind: "report",
      },
    ],
    tags: {
      players: ["Rune Halvorsen", "Amari Cole", "Sofia Petrov"],
      clubs: ["Lowfield Wanderers", "Redharbour FC", "Northquay Athletic"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-culture-armband",
    status: "published",
    slug: "a-captain-without-the-armband",
    title: "A captain without the armband",
    deck: "At Vale Rovers the official captain is named on the sheet. The player who organises the walk-out is someone else.",
    section: "culture",
    series: "in-focus",
    author: luca,
    publishedAt: "2026-12-11T09:30:00.000Z",
    hero: art(
      "culture-armband",
      "An unmarked armband beside a captain’s silhouette",
      "Leadership that does not need the official band.",
    ),
    body: bodyOf([
      paragraph(
        "This profile is fictional. It describes a dressing-room pattern rather than a real player.",
      ),
      paragraph(
        "Jonah Adeyemi does not wear the armband in this sample story. He still chooses the music, settles the new centre-back, and is the person younger players look at when the stadium noise dips.",
      ),
      paragraph(
        "The official captain handles the coin toss. Adeyemi handles the first five minutes after a conceded goal. Both jobs matter. Only one appears in the programme notes.",
      ),
    ]),
    sources: [
      {
        label: "Sample edition dressing-room notebook",
        href: "https://example.com/unmarked/sample-notebook",
        kind: "report",
      },
    ],
    tags: {
      players: ["Jonah Adeyemi"],
      clubs: ["Vale Rovers"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-data-corners",
    status: "published",
    slug: "why-the-corner-count-rose-after-the-switch",
    title: "Why the corner count rose after the switch",
    deck: "Northquay won more corners after moving the winger inside. The number is real in this sample. The cause is a reading.",
    section: "analysis",
    series: "by-the-numbers",
    author: mira,
    publishedAt: "2026-12-10T14:00:00.000Z",
    hero: art(
      "data-corners",
      "Corner flags and a rising count drawn as editorial numerals",
      "A higher corner count can mean more blocked cut-backs, not better wing play.",
    ),
    body: bodyOf([
      paragraph(
        "Illustrative data: Northquay Athletic averaged 3.1 corners in five sample matches, then 5.4 in the next five.",
      ),
      statCallout({
        value: "3.1 → 5.4",
        unit: "corners per match",
        interpretation:
          "The rise arrived with more blocked cut-backs, not with more successful dribbles.",
        period: "Two five-match sample periods",
        source: "UNMARKED sample edition ledger",
        sampleSize: "10 fictional matches",
      }),
      paragraph(
        "If the inside winger is crowded out, the defence can concede a corner rather than a clear cut-back. A higher corner count is not automatically a sign of control.",
      ),
    ]),
    sources: [
      {
        label: "UNMARKED sample edition ledger, Northquay set pieces",
        href: "https://example.com/unmarked/sample-corners",
        kind: "data",
      },
    ],
    tags: {
      players: ["Ivo Calder"],
      clubs: ["Northquay Athletic"],
      competitions: ["Sample League"],
    },
    statHighlight: {
      value: "5.4",
      unit: "corners per match",
      interpretation:
        "The later sample produced more corners, which may reflect blocked cut-backs rather than better wing play.",
      period: "Five-match sample after the winger moved inside",
      source: "UNMARKED sample edition ledger",
      sampleSize: "5 fictional matches",
    },
  },
  {
    id: "article-culture-pitch",
    status: "published",
    slug: "the-academy-pitch-that-faces-the-wrong-way",
    title: "The academy pitch that faces the wrong way",
    deck: "At Eastmere the best youth pitch runs toward a blank wall. The view changes how coaches talk about scanning.",
    section: "culture",
    series: "off-the-ball",
    author: luca,
    publishedAt: "2026-12-09T08:00:00.000Z",
    hero: art(
      "culture-pitch",
      "A youth pitch facing a blank end wall",
      "The ground itself can train a player’s picture of the game.",
    ),
    body: bodyOf([
      paragraph(
        "This is a fictional academy note. The detail is architectural: one pitch faces a windowless wall, the other faces the first-team building.",
      ),
      paragraph(
        "Coaches on the blank-wall pitch say players check their shoulders less, because there is nothing behind the goal to look toward. That is an interpretation, not a measured study.",
      ),
      paragraph(
        "The culture point is small and practical. If a club wants young midfielders to scan, the training ground should give them a reason to look beyond the ball.",
      ),
    ]),
    sources: [
      {
        label: "Sample academy visit notes",
        href: "https://example.com/unmarked/sample-academy",
        kind: "report",
      },
    ],
    tags: {
      players: ["Nia Okada"],
      clubs: ["Eastmere United"],
      competitions: ["Sample Youth Cup"],
    },
  },
  {
    id: "article-analysis-second",
    status: "published",
    slug: "reading-the-second-ball-in-a-low-block",
    title: "Reading the second ball in a low block",
    deck: "Lowfield survive the first contact. The chance usually arrives on the loose ball after that contact.",
    section: "analysis",
    series: "the-bigger-picture",
    author: mira,
    publishedAt: "2026-12-08T17:00:00.000Z",
    hero: art(
      "analysis-second",
      "A second ball dropping in front of a low defensive block",
      "The first duel is a delay. The second ball is the attack.",
    ),
    body: bodyOf([
      paragraph(
        "Lowfield Wanderers defend deep in this sample reading. They rarely win the first header. They often arrive first for the drop.",
      ),
      paragraph(
        "That pattern asks the No. 6 to face their own goal and still know where the outlet is. It is a different skill from winning the aerial contest.",
      ),
    ]),
    sources: [
      {
        label: "Sample match notes, Lowfield Wanderers",
        href: "https://example.com/unmarked/lowfield-notes",
        kind: "report",
      },
    ],
    tags: {
      players: ["Rune Halvorsen"],
      clubs: ["Lowfield Wanderers"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-scout-late",
    status: "published",
    slug: "a-left-back-who-arrives-late-on-purpose",
    title: "A left-back who arrives late on purpose",
    deck: "Mara Voss waits until the winger has drawn the marker, then arrives as the spare runner.",
    section: "scouting",
    series: "under-the-radar",
    author: amina,
    publishedAt: "2026-12-07T13:00:00.000Z",
    hero: art(
      "scout-late",
      "A late overlapping run arriving after the winger has drawn a marker",
      "The delayed overlap is the action, not the early sprint.",
    ),
    body: bodyOf([
      paragraph(
        "Mara Voss is a fictional left-back at Redharbour FC. The sample clips show a delayed overlap rather than a constant underlap.",
      ),
      paragraph(
        "The strength is timing. The limitation is recovery: if the cross is cut out, Voss is often the last player back.",
      ),
    ]),
    sources: [
      {
        label: "Sample scouting clips, Redharbour FC",
        href: "https://example.com/unmarked/redharbour-clips",
        kind: "report",
      },
    ],
    tags: {
      players: ["Mara Voss"],
      clubs: ["Redharbour FC"],
      competitions: ["Sample League"],
    },
    scouting: {
      playerName: "Mara Voss",
      position: "Left-back",
      club: "Redharbour FC",
      age: "20",
      observation: "Delays the overlap until the winger has occupied the fullback.",
      strengths: ["Times the spare-man run", "Crosses early when the box is set"],
      limitations: ["Recovery runs after a cut-out cross are slow"],
      tacticalFit:
        "Useful in a side that wants a late third runner, not a constant overlap.",
      watchNext: "Can Voss recover when the delayed overlap fails twice in a half?",
    },
  },
  {
    id: "article-news-halfspace",
    status: "published",
    slug: "the-transfer-that-opens-the-half-space",
    title: "The transfer that opens the half-space",
    deck: "Redharbour confirmed a new striker. The teammate who gains room is the No. 10 who no longer has to pin both centre-backs.",
    section: "news",
    author: jonah,
    publishedAt: "2026-12-06T18:00:00.000Z",
    hero: art(
      "news-halfspace",
      "A striker pinning centre-backs so a No. 10 can enter the half-space",
      "The signing changes the teammate’s map more than the headline suggests.",
    ),
    body: bodyOf([
      paragraph(
        "Confirmed in this sample edition: Redharbour FC have registered striker Leon Park. The fee and contract length are not part of this story.",
      ),
      paragraph(
        "Interpretation: Park’s first job may be to occupy both centre-backs. If he does, No. 10 Hana Idris can receive in the half-space instead of dropping to find the ball.",
      ),
      heading("The quieter zone"),
      paragraph(
        "Transfer news often stops at the incoming name. The useful follow-up is which existing player suddenly has a quieter zone.",
      ),
    ]),
    sources: [
      {
        label: "Redharbour FC sample registration note",
        href: "https://example.com/unmarked/redharbour-registration",
        kind: "confirmed",
      },
    ],
    tags: {
      players: ["Leon Park", "Hana Idris"],
      clubs: ["Redharbour FC"],
      competitions: ["Sample League"],
    },
    whyItMatters:
      "The confirmed fact is the registration. The football effect is the room it may give the No. 10.",
  },
  {
    id: "article-culture-banner",
    status: "published",
    slug: "matchday-without-the-ultras-banner",
    title: "Matchday without the ultras’ banner",
    deck: "A fictional supporters’ group left one home end quiet. The empty rail changed the noise more than the attendance did.",
    section: "culture",
    series: "off-the-ball",
    author: luca,
    publishedAt: "2026-12-05T19:00:00.000Z",
    hero: art(
      "culture-banner",
      "An empty terrace rail where a banner would hang",
      "Absence can be as visible as a display.",
    ),
    body: bodyOf([
      paragraph(
        "This sample culture piece uses a fictional club and a fictional supporters’ group. No real protest is described.",
      ),
      paragraph(
        "The attendance held. The sound did not. Without the banner and the drum, the home end waited for the goal before it found a voice.",
      ),
    ]),
    sources: [
      {
        label: "Sample matchday notes",
        href: "https://example.com/unmarked/sample-matchday",
        kind: "report",
      },
    ],
    tags: {
      players: [],
      clubs: ["Kestrel Town"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-shortlist-strikers",
    status: "published",
    slug: "two-strikers-one-channel",
    title: "Two strikers, one channel",
    deck: "Which forward can attack the lane that opens when the fullback is dragged wide?",
    section: "scouting",
    series: "the-shortlist",
    author: amina,
    publishedAt: "2026-12-04T10:00:00.000Z",
    hero: art(
      "shortlist-strikers",
      "Two strikers drawn toward the same opened channel",
      "A shortlist about one channel, not a ranking of finishers.",
    ),
    body: bodyOf([
      paragraph(
        "Leon Park and Ivo Calder are different players. Park wants the last line. Calder wants the channel after the wide run.",
      ),
      paragraph(
        "If a side already has a winger who can pin the fullback, Park is the cleaner penalty-box reference. If the winger stays narrow, Calder can create the channel himself.",
      ),
    ]),
    sources: [
      {
        label: "Sample shortlist notes, channel runners",
        href: "https://example.com/unmarked/channel-shortlist",
        kind: "report",
      },
    ],
    tags: {
      players: ["Leon Park", "Ivo Calder"],
      clubs: ["Redharbour FC", "Northquay Athletic"],
      competitions: ["Sample League"],
    },
  },
  {
    id: "article-analysis-keeper",
    status: "published",
    slug: "the-keeper-who-starts-the-press",
    title: "The keeper who starts the press",
    deck: "When Vale’s goalkeeper holds the ball an extra beat, the first presser knows whether to jump or wait.",
    section: "analysis",
    series: "in-focus",
    author: mira,
    publishedAt: "2026-12-03T15:00:00.000Z",
    hero: art(
      "analysis-keeper",
      "A goalkeeper holding the ball while the first presser waits",
      "The press can start with the player who has the ball at their feet.",
    ),
    body: bodyOf([
      paragraph(
        "Fictional goalkeeper Tomasz Wójcik is the starting point of Vale Rovers’ sample build-up. The extra beat on the ball is a cue, not a delay for its own sake.",
      ),
      paragraph(
        "If Wójcik releases early, the presser jumps. If he holds, the presser shades the passing lane. The outfield players are reading the keeper, not only the opponent.",
      ),
    ]),
    sources: [
      {
        label: "Sample build-up notes, Vale Rovers",
        href: "https://example.com/unmarked/vale-build-up",
        kind: "report",
      },
    ],
    tags: {
      players: ["Tomasz Wójcik"],
      clubs: ["Vale Rovers"],
      competitions: ["Sample League"],
    },
    correction:
      "Sample correction: an earlier caption named the wrong fictional training ground. The sequence itself is unchanged.",
  },
  {
    id: "article-draft-hidden",
    status: "draft",
    slug: "draft-should-never-appear",
    title: "Draft story that must stay unpublished",
    deck: "This draft exists only to prove public queries exclude it.",
    section: "news",
    author: jonah,
    publishedAt: "2026-12-17T09:00:00.000Z",
    hero: art("news-setpiece", "Draft illustration", "Draft artwork"),
    body: bodyOf([paragraph("Draft body.")]),
    sources: [],
    tags: { players: [], clubs: [], competitions: [] },
  },
  {
    id: "article-future-hidden",
    status: "published",
    slug: "future-should-never-appear-yet",
    title: "Scheduled story that must stay hidden",
    deck: "This published document has a future date and must not appear until that time.",
    section: "culture",
    author: luca,
    publishedAt: "2099-01-01T00:00:00.000Z",
    hero: art("culture-radio", "Scheduled illustration", "Scheduled artwork"),
    body: bodyOf([paragraph("Future body.")]),
    sources: [],
    tags: { players: [], clubs: [], competitions: [] },
  },
];
