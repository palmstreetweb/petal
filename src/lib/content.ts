import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  blurb: string;
  starting: string;
  includes: string[];
  lead: string;
}

export interface SeasonBloom {
  name: string;
  latin: string;
  note: string;
  hex: string;
}

export interface PortfolioStory {
  slug: string;
  client: string;
  occasion: string;
  season: string;
  setting: string;
  image: ImageRef;
  body: string;
  palette: string[];
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  cameo: string;
  bio: string[];
  favorites: string[];
  image: ImageRef;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterContent {
  copyright: string;
  links: NavLink[];
}

export interface SeoMetadata {
  title: string;
  description: string;
  ogImage: string;
}

export interface SiteContent {
  nav: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: {
    kicker: string;
    headline: string;
    sub: string;
    primaryCta: NavLink;
    secondaryCta: NavLink;
    image: ImageRef;
  };
  letter: {
    kicker: string;
    heading: string;
    body: string[];
    signoff: string;
    signature: string;
    image: ImageRef;
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  season: {
    kicker: string;
    heading: string;
    note: string;
    month: string;
    blooms: SeasonBloom[];
    image: ImageRef;
  };
  portfolio: {
    kicker: string;
    heading: string;
    stories: PortfolioStory[];
  };
  hands: {
    kicker: string;
    heading: string;
    people: Person[];
  };
  inquire: {
    kicker: string;
    heading: string;
    body: string;
    smallprint: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  footer: FooterContent;
  metadata: SeoMetadata;
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Letter", href: "#letter" },
      { name: "Studio", href: "#services" },
      { name: "Season", href: "#season" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Hands", href: "#hands" },
    ],
    cta: { name: "Begin a letter", href: "#inquire" },
  },

  hero: {
    kicker: "San Francisco · A botanical design studio",
    headline: "Flowers, arranged the slow way.",
    sub: "Petal is a two-stem studio for weddings, dinners, and the quiet weeks in between. Locally grown, seasonally led, never wired in foam.",
    primaryCta: { name: "Begin a letter", href: "#inquire" },
    secondaryCta: { name: "See the season", href: "#season" },
    image: {
      src: "/images/hero.jpg",
      alt: "A loose, garden-style bouquet of soft pink ranunculus and trailing greenery on a cream linen.",
    },
  },

  letter: {
    kicker: "From the studio",
    heading: "A few words about how we work.",
    body: [
      "Petal began at a kitchen table in the Mission, with a single bucket of cosmos from the farmers' market and an aunt's wedding in two weeks. Eight years later, the table is bigger, the buckets multiply on Saturdays, and the work has not changed much. Loose, seasonal arrangements, grown nearby and arranged by hand.",
      "We don't use floral foam. We don't ship blooms from anywhere we couldn't drive to in a day. We don't pretend a particular tulip exists in August. Everything is led by what the field is offering this week and what the room actually asks for.",
      "If that sounds like the kind of arrangement you'd like for your own table, we'd love to hear from you. The letters are always read.",
    ],
    signoff: "With warmth,",
    signature: "Iris, founder",
    image: {
      src: "/images/about.jpg",
      alt: "A pair of hands trimming greenery on a flower-covered work table in the studio.",
    },
  },

  services: {
    kicker: "What the studio does",
    heading: "Three ways into a season of flowers.",
    intro:
      "Most of the work falls into three shapes. The brief is always the same: tell us the room, the season, and the people. The flowers follow.",
    items: [
      {
        slug: "weddings",
        title: "Slow weddings",
        blurb:
          "A full year of work for a single day. Garden-style arrangements grown within ninety miles of the studio. We take eight weddings a year, no exceptions.",
        starting: "From $7,500",
        includes: [
          "Initial walkthrough at the venue",
          "Two seasonal mood books",
          "Personal flowers, ceremony, reception",
          "Studio install and breakdown crew",
        ],
        lead: "Book six to nine months out.",
      },
      {
        slug: "dinners",
        title: "Long-table dinners",
        blurb:
          "Low arrangements for the long table — restaurants, supper clubs, monthly community dinners. Built to look unstaged the moment guests sit down.",
        starting: "From $850 / table",
        includes: [
          "Seasonal palette consultation",
          "Day-of install at the venue",
          "Compostable vessels or your own",
          "Take-home posies for guests",
        ],
        lead: "Book two to four weeks out.",
      },
      {
        slug: "letters",
        title: "A standing letter",
        blurb:
          "A quiet monthly arrangement, delivered to the same vessel each first Tuesday. Twelve seasons, one address, no surprises except the flowers.",
        starting: "From $185 / month",
        includes: [
          "First-Tuesday delivery within SF",
          "One handwritten note per season",
          "Vessel loan, returned each month",
          "Postcard with the names of the blooms",
        ],
        lead: "Sign up by the 20th for next month.",
      },
    ],
  },

  season: {
    kicker: "Right now, the field is offering",
    heading: "May, in the city.",
    note: "What we cut this week, and the field nearby. The list updates the first of every month, here and on Instagram.",
    month: "May",
    blooms: [
      {
        name: "Garden roses",
        latin: "Rosa 'Distant Drums'",
        note: "Soft apricot fading to dusty rose. Heavy heads, slow to open.",
        hex: "#DDA68C",
      },
      {
        name: "Iceland poppies",
        latin: "Papaver nudicaule",
        note: "Paper-thin petals on tall stems. We cut these in the early morning.",
        hex: "#F4C29D",
      },
      {
        name: "Sweet peas",
        latin: "Lathyrus 'Mollie Rilstone'",
        note: "Pale blush, a strong honeyed scent. The bridesmaid of the studio.",
        hex: "#F0CFD7",
      },
      {
        name: "Foxglove",
        latin: "Digitalis 'Sutton's Apricot'",
        note: "Tall spires, structural. Used to give a loose bouquet a backbone.",
        hex: "#E8A089",
      },
      {
        name: "Cosmos",
        latin: "Cosmos 'Cupcakes Blush'",
        note: "Tissue-paper petals on whisper-thin stems. Cut once a week.",
        hex: "#E5B7BB",
      },
      {
        name: "Smokebush",
        latin: "Cotinus 'Grace'",
        note: "Plum-purple greenery used as a quiet anchor under brighter heads.",
        hex: "#94565E",
      },
    ],
    image: {
      src: "/images/flower-01.jpg",
      alt: "A bowl of pale-pink peonies and ranunculus arranged on a cream linen.",
    },
  },

  portfolio: {
    kicker: "Some recent rooms",
    heading: "Four arrangements we're still thinking about.",
    stories: [
      {
        slug: "marin-orchard-wedding",
        client: "Olivia & Adam",
        occasion: "Slow wedding",
        season: "Late spring",
        setting: "An orchard in West Marin",
        image: { src: "/images/wedding.jpg", alt: "A spring wedding ceremony aisle lined with pastel floral arrangements." },
        body: "A May wedding under an old apple orchard. Low garden-roses lined the aisle, sweet peas spilled across the long table, and a single arch of foxglove and smokebush framed the vows. Everything was grown within thirty miles of the venue and composted at the end of the night.",
        palette: ["#E5B7BB", "#DDA68C", "#7A8B6A", "#3E2F2A"],
      },
      {
        slug: "may-supper-club",
        client: "The Belden Supper Club",
        occasion: "Monthly long-table dinner",
        season: "Spring",
        setting: "A back-alley dining room, downtown SF",
        image: { src: "/images/flower-02.jpg", alt: "A close-up of a pink ranunculus in soft natural light." },
        body: "Twelve low arrangements down the centerline, one taller spire in each corner. The brief was 'looks like the chef cut them between courses.' We built it from buttercups, mock orange, and a single deep-rose anemone per arrangement.",
        palette: ["#F0CFD7", "#FFE9D2", "#A6BE96", "#3E2F2A"],
      },
      {
        slug: "letter-no-26",
        client: "Letter No. 26",
        occasion: "Standing monthly letter",
        season: "Year-round",
        setting: "A reading room in Bernal Heights",
        image: { src: "/images/flower-03.jpg", alt: "A close-up of a vibrant pink dahlia bloom." },
        body: "Twenty-six months of arrangements for a single round vessel on a windowsill that gets morning light. Each first Tuesday: a different palette, the same scale, a postcard naming the blooms. The most pleasurable standing date on our calendar.",
        palette: ["#D67F95", "#FBF4EB", "#7A8B6A", "#3E2F2A"],
      },
      {
        slug: "winter-workshop",
        client: "Studio workshop · January",
        occasion: "Wreath workshop, dried materials",
        season: "Winter",
        setting: "The studio, Dogpatch",
        image: { src: "/images/workshop.jpg", alt: "A dried-flower wreath hanging on a wooden door." },
        body: "Twelve people, three hours, one bottle of natural wine. Dried bunny tail, statice, helichrysum, and silver eucalyptus from the studio rafters. Every wreath went home a wholly different shape from its neighbor.",
        palette: ["#C7B89A", "#B0A292", "#7A6961", "#3E2F2A"],
      },
    ],
  },

  hands: {
    kicker: "The hands behind the studio",
    heading: "A small studio, run by four pairs of hands.",
    people: [
      {
        slug: "iris-naranjo",
        name: "Iris Naranjo",
        role: "Founder & Lead Designer",
        cameo:
          "Started Petal at a kitchen table in 2016. Grows the foxgloves at the studio's allotment in Sunnydale.",
        bio: [
          "Iris started Petal in 2016, after a long apprenticeship at a flower farm in Sebastopol and a stint behind the bench at a small Tokyo studio. The thread between both places was an attention to seasonality — what a particular week could offer, never imported, never forced.",
          "Iris leads design for every wedding and holds the long-table monthly accounts. Outside the studio, the hours are spent in an allotment in Sunnydale where the foxgloves and sweet peas grow for the studio's busiest months.",
          "Once a year, Iris closes the studio for two weeks to travel to a working flower farm somewhere new — Japan, the Netherlands, the Loire Valley — and bring back a single variety to plant on the city allotment.",
        ],
        favorites: [
          "Bloom of the month: Garden roses, soft apricot.",
          "Tool: A pair of forged Japanese shears, ten years old.",
          "Read: A Year in the Garden, by Sue Stuart-Smith.",
        ],
        image: {
          src: "/images/person-01.jpg",
          alt: "Portrait of Iris Naranjo in a black work apron, surrounded by flowers in the studio.",
        },
      },
      {
        slug: "remy-okafor",
        name: "Remy Okafor",
        role: "Senior Designer · Weddings",
        cameo:
          "Came to flowers from a sculpture practice. Builds the structural pieces — arches, hangers, long-table runners.",
        bio: [
          "Remy joined the studio in 2020 after a decade of sculptural work in mixed media. The transition into floral design was a small step — both practices rely on understanding mass, balance, and the weight of a single stem at scale.",
          "At Petal, Remy leads the structural pieces on every wedding: the arches, the long hanging installations, the wall pieces that hold their shape for an eight-hour day. The hand-bent copper armatures behind every install are Remy's signature.",
          "Outside the studio, Remy still keeps a small sculpture practice, mostly in clay, in a shared studio in Bayview.",
        ],
        favorites: [
          "Bloom of the month: Smokebush, the plum-purple kind.",
          "Tool: A pair of bolt-cutters, for the copper armatures.",
          "Read: The Language of Flowers, by Vanessa Diffenbaugh.",
        ],
        image: {
          src: "/images/person-02.jpg",
          alt: "Portrait of Remy Okafor in soft shadow, smiling.",
        },
      },
      {
        slug: "naomi-shirasaki",
        name: "Naomi Shirasaki",
        role: "Designer · Letters & Workshops",
        cameo:
          "Runs the standing monthly letter and the studio workshop schedule. Writes every postcard by hand.",
        bio: [
          "Naomi joined Petal in 2021 from a small Kyoto studio specializing in ikebana. That training shows up in every standing letter: an emphasis on negative space, the careful selection of a single hero stem, and the discipline to leave out a flower that doesn't quite fit.",
          "At Petal, Naomi runs the monthly letter program and the studio workshop schedule. The postcards that arrive with every monthly delivery are handwritten in Naomi's specific architectural hand.",
          "Outside the studio, Naomi teaches a quarterly ikebana class at a community center in the Sunset and keeps a small garden of native Japanese plants in a Richmond District backyard.",
        ],
        favorites: [
          "Bloom of the month: Iceland poppies, cut at dawn.",
          "Tool: A short pair of grafting scissors.",
          "Read: The Book of Tea, by Kakuzo Okakura.",
        ],
        image: {
          src: "/images/person-03.jpg",
          alt: "Portrait of Naomi Shirasaki holding a coffee, surrounded by a floral workshop.",
        },
      },
      {
        slug: "felix-aurelio",
        name: "Felix Aurelio",
        role: "Studio Grower & Logistics",
        cameo:
          "Runs the studio's allotment in Sunnydale and coordinates the weekly Saturday harvest.",
        bio: [
          "Felix runs the growing side of the studio — the allotment in Sunnydale where the foxgloves, sweet peas, and dahlias are grown specifically for Petal's weddings and standing letters.",
          "Before joining Petal, Felix spent six years on a market farm in Marin and two years apprenticing at a permaculture project in northern Oregon. Every flower Felix grows for the studio is propagated from seed, never bought as a start.",
          "On Saturdays, Felix runs the harvest and the bucket count for the week ahead. The buckets that arrive in the studio on Sunday morning are all Felix's.",
        ],
        favorites: [
          "Bloom of the month: Cosmos 'Cupcakes Blush'.",
          "Tool: A 10-tine bed rake, from a barn sale in Petaluma.",
          "Read: One-Straw Revolution, by Masanobu Fukuoka.",
        ],
        image: {
          src: "/images/person-04.jpg",
          alt: "Portrait of Felix Aurelio admiring colorful flowers in a garden.",
        },
      },
    ],
  },

  inquire: {
    kicker: "Begin a letter",
    heading: "Tell us about the room.",
    body: "We respond to every letter in the order they arrive, usually within a week. We take a small number of new accounts each season — what's most helpful in your first note is a date, the kind of room, and the names of the people.",
    smallprint:
      "We don't book farther than nine months out. For weddings outside the Bay Area, please note the travel in the letter.",
  },

  faq: {
    heading: "A few things people often ask.",
    items: [
      {
        question: "How far out should we be in touch?",
        answer:
          "For a slow wedding, six to nine months. For a dinner, two to four weeks. For a standing monthly letter, by the twentieth of the previous month.",
      },
      {
        question: "Do you travel for weddings?",
        answer:
          "Yes, within California. We've worked Sonoma, Mendocino, Big Sur, and once an orchard in the Sierra foothills. Travel and per-diem are quoted separately in the first letter.",
      },
      {
        question: "Can we request a specific bloom?",
        answer:
          "We can talk about it, but the studio is led by what's growing within a day's drive. If a particular flower isn't in season, we'll suggest two or three of its quieter cousins.",
      },
      {
        question: "Do you offer arrangements outside of these three formats?",
        answer:
          "Occasionally. The studio takes a small handful of editorial or one-off commissions a year. Mention it in the letter and we'll let you know what's possible.",
      },
      {
        question: "What happens to the flowers after a wedding?",
        answer:
          "We compost what's wilted, donate what's still beautiful to a partner hospice in Bernal Heights, and offer the studio's standing letter clients first refusal on the remaining stems.",
      },
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name} Floral Studio. Hand-grown.`,
    links: [
      { name: "Press", href: "#press" },
      { name: "Workshops", href: "#workshops" },
      { name: "Hiring", href: "#hiring" },
    ],
  },

  metadata: {
    title: `${business.name} — A botanical design studio in San Francisco`,
    description:
      "Petal is a two-stem floral design studio in San Francisco for slow weddings, long-table dinners, and a standing monthly letter. Locally grown, seasonally led, never in foam.",
    ogImage: "/opengraph-image",
  },
};
