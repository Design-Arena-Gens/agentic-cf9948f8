import styles from "./page.module.css";

const heroMeta = [
  {
    label: "Audience Mode",
    value: "Urban Gen Z + Millennials · 18 – 35",
  },
  {
    label: "Core Promise",
    value: "Premium clean beauty with high-performance pigment payoff",
  },
  {
    label: "Mood Board",
    value: "After-hours skyline • dewy skin • lucid color pops",
  },
];

const pillars = [
  {
    title: "Skin-Intelligent Rituals",
    description:
      "Lead with sensorial skincare storytelling that transitions seamlessly into color cosmetics moments.",
    tags: ["Serum-to-Shadow Flow", "Texture Close-ups", "Mindful Glow"],
  },
  {
    title: "City-Ready Sustain Luxury",
    description:
      "Show how vegan, cruelty-free formulations fit into fast-paced lifestyles without compromising standards.",
    tags: ["Reusable Vessels", "Eco-Commute Friendly", "Ingredient Transparency"],
  },
  {
    title: "Emotive Confidence Loops",
    description:
      "Capture the shift from self-care prep to bold, expressive color as a form of self-signature.",
    tags: ["Mirror Moments", "Affirmation Voiceover", "Nightlife Ready"],
  },
  {
    title: "Community Glow Thread",
    description:
      "Highlight peer-to-peer rituals and beauty swaps to nurture Rayz as the go-to clean glam collective.",
    tags: ["Duet-Friendly Hooks", "UGC Collabs", "Texture Exchange"],
  },
];

type AdConcept = {
  id: string;
  formatLabel: string;
  headline: string;
  subheadline: string;
  copyPoints: string[];
  cta: string;
  visuals: string[];
  accent: string;
};

type AdCollection = {
  title: string;
  description: string;
  concepts: AdConcept[];
};

type PaletteTone = {
  name: string;
  hex: string;
  mood: string;
  background: string;
};

type MotionPrompt = {
  title: string;
  description: string;
};

const collections: AdCollection[] = [
  {
    title: "Social Ritual Series",
    description:
      "Channel-first storytelling that invites the audience into Rayz nightly rituals. Crafted for swipe-friendly platforms with layered captions.",
    concepts: [
      {
        id: "ig-carousel",
        formatLabel: "Instagram Carousel · 1080×1350",
        headline: "Glow Hour: Serum → Tint → City Lights",
        subheadline:
          "Frame each slide as a ‘chapter’ that travels from luminous skin prep to statement color finish.",
        copyPoints: [
          "Slide 1 microcopy: “Rayz Reset — 3 minutes to dewy resilience.”",
          "Slide 2 focus: vegan peptide serum absorbing through slow-motion droplets.",
          "Slide 3: transition to multi-stick blush with bold chromatic swipe + sustainability badge.",
          "Final slide CTA anchored in community invitation: “Meet your midnight glow crew.”",
        ],
        cta: "Shop the Ritual Set",
        visuals: ["Macro dew textures", "Hands-in-motion", "Soft neon skyline"],
        accent:
          "linear-gradient(135deg, rgba(122,82,255,0.28), rgba(200,230,255,0.4))",
      },
      {
        id: "tiktok-story",
        formatLabel: "TikTok Story · 9:16 Motion",
        headline: "City Pulse Skin Check",
        subheadline:
          "Fast cuts with ASMR-like sound design that tracks skin luminosity from subway to rooftop.",
        copyPoints: [
          "Hook: “Come with me for glow checks between stops.” overlayed in kinetic type.",
          "Feature the cooling gel moisturizer with subway pole reflection moment.",
          "Split-screen sustainable pouch refill vs. single-use competitors.",
          "Close with voiceover affirmation: “Clean glam, zero compromise.”",
        ],
        cta: "Try the Glow Transit Duo",
        visuals: ["Transit motion blur", "Chromed typography", "Subtle grain overlay"],
        accent:
          "linear-gradient(135deg, rgba(89,194,162,0.32), rgba(255,249,243,0.6))",
      },
      {
        id: "pinterest-idea",
        formatLabel: "Pinterest Idea Pin · 9:16 Stack",
        headline: "Refill Ritual Blueprint",
        subheadline:
          "Visual blueprint style frames that annotate each sustainable component of the product ritual.",
        copyPoints: [
          "Frame 1 overlay: “Rayz Ritual Blueprint 00.1”.",
          "Highlight refill cartridges with vector callouts + % waste saved.",
          "Include quick ‘glow-boost tip’ text overlays for shareability.",
          "End with saveable checklist for morning vs. evening routine swaps.",
        ],
        cta: "Pin Your Ritual",
        visuals: ["Blueprint grid overlay", "Callout arrows", "Soft shadow layers"],
        accent:
          "linear-gradient(135deg, rgba(251,210,166,0.4), rgba(231,212,207,0.46))",
      },
    ],
  },
  {
    title: "Premium Banner Stack",
    description:
      "Display-ready compositions that balance high-fashion minimalism with ingredient proof points. Ideal for paid placements and homepage takeovers.",
    concepts: [
      {
        id: "skyscraper",
        formatLabel: "Digital Skyscraper · 160×600",
        headline: "Night Shift Bright",
        subheadline:
          "Stack hero imagery with staggered typography to draw the eye downward with each scroll.",
        copyPoints: [
          "Top strip: “Rayz Cosmetics” in spaced lettering over translucent gradient.",
          "Mid panel: model close-up with glass-skin highlight + product callout badge.",
          "Lower copy: “Vitamin-C + Cloudberry Complex · Clinically rated to outshine pollution.”",
        ],
        cta: "Schedule Your Glow Drop",
        visuals: ["Cinematic crop", "Vertical gradient bars", "Ingredient iconography"],
        accent:
          "linear-gradient(180deg, rgba(13,12,21,0.08), rgba(122,82,255,0.26))",
      },
      {
        id: "leaderboard",
        formatLabel: "Responsive Leaderboard · 970×250",
        headline: "Clean Glam. Bold Impact.",
        subheadline:
          "Use a split hero showing skincare texture vs. color payoff with a central promise lockup.",
        copyPoints: [
          "Left panel: serum droplet macro with eco-certified glyph.",
          "Right panel: high saturation gloss lip + soft flare effects.",
          "Copy line: “Vegan. Cruelty-free. Certified city-proof.” anchored with Rayz seal.",
        ],
        cta: "Explore the Clean Color Edit",
        visuals: ["Split-tone background", "Subtitle kinetic underline", "Rayz crest"],
        accent:
          "linear-gradient(135deg, rgba(12,10,25,0.18), rgba(231,212,207,0.48))",
      },
      {
        id: "social-banner",
        formatLabel: "In-App Promo · 1080×608",
        headline: "Hydrate. Sculpt. Illuminate.",
        subheadline:
          "Carousel-ready hero that cycles through trio shots with animated micro-copy anchors.",
        copyPoints: [
          "Headline animation: single words pulsing with pastel halo (Hydrate/Sculpt/Illuminate).",
          "Overlay stats: “92% saw brighter skin in 10 days” with footnote link.",
          "Place QR code or short vanity URL for instant ritual match quiz.",
        ],
        cta: "Take the Ritual Match Quiz",
        visuals: ["Pastel prismatic blur", "Data badge", "QR microframe"],
        accent:
          "linear-gradient(135deg, rgba(200,230,255,0.5), rgba(89,194,162,0.35))",
      },
    ],
  },
  {
    title: "Product Spotlight Moments",
    description:
      "Narrative-driven visuals designed for PDP modules, email hero placements, and retail screens. Focus on complexion-meets-color synergy.",
    concepts: [
      {
        id: "email-hero",
        formatLabel: "Email Hero · 600×800",
        headline: "Rayz Dawn-to-Dusk Complexion Set",
        subheadline:
          "Editorial layout with diagonals that guide attention from primary serum to color tint.",
        copyPoints: [
          "Headline microcopy: “Skin-first. Shade-flex. Seamlessly Rayz.”",
          "Use gold foil texture strip to nod to aspirational luxury while staying clean.",
          "Call out cruelty-free creds with minimalist icon row.",
        ],
        cta: "Build Your Duo",
        visuals: ["Diagonal layout", "Foil accent strip", "Icon trio"],
        accent:
          "linear-gradient(135deg, rgba(231,212,207,0.45), rgba(251,210,166,0.55))",
      },
      {
        id: "pdp-module",
        formatLabel: "PDP Interactive Module",
        headline: "Swipe to See Your Shade Shift",
        subheadline:
          "Interactive slider comparing daylight and after-dark finishes of the same look.",
        copyPoints: [
          "Use copy overlays that react to slider position (AM Calm / PM Electric).",
          "Highlight skincare actives with tooltip micro-interactions.",
          "Embed sustainability proof: refill indicator fills as user toggles.",
        ],
        cta: "Find Your Finish",
        visuals: ["Slider scrub bar", "Dynamic tooltips", "Refill progress ring"],
        accent:
          "linear-gradient(135deg, rgba(122,82,255,0.35), rgba(89,194,162,0.35))",
      },
      {
        id: "retail-screen",
        formatLabel: "Retail Screen Loop · 4K",
        headline: "Glow Manifesto Montage",
        subheadline:
          "Looped 20-second video pairing macro textures with bold declarations in kinetic type.",
        copyPoints: [
          "Opening frame mantra: “Clean glam belongs everywhere you do.”",
          "Macro product pours in slow motion layered with soft urban light leaks.",
          "End slate rotates through key claims + QR call-to-action to Rayz Ritual Quiz.",
        ],
        cta: "Scan to Start Your Ritual",
        visuals: ["Loop-ready cuts", "Light leak overlays", "QR spotlight"],
        accent:
          "linear-gradient(135deg, rgba(13,12,21,0.22), rgba(200,230,255,0.42))",
      },
    ],
  },
];

const palette: PaletteTone[] = [
  {
    name: "Luminous Mist",
    hex: "#F7F3F1",
    mood: "Soft-focus base. Use for negative space and quiet luxury moments.",
    background: "#f7f3f1",
  },
  {
    name: "Electric Plum",
    hex: "#7A52FF",
    mood: "Statement typography, CTA glows, and nightlife shimmer accents.",
    background: "linear-gradient(135deg, #7a52ff, #b79cff)",
  },
  {
    name: "Sustainable Sage",
    hex: "#59C2A2",
    mood: "Signals clean, vegan credibility and ingredient freshness.",
    background: "linear-gradient(135deg, #59c2a2, #cff5e7)",
  },
  {
    name: "Rayz Amber",
    hex: "#FBD2A6",
    mood: "Warm light leak overlays and complexion warmth cues.",
    background: "linear-gradient(135deg, #fbd2a6, #ffe7c9)",
  },
  {
    name: "Skyline Azul",
    hex: "#C8E6FF",
    mood: "Futuristic urban gradient, pairs with motion graphics or data callouts.",
    background: "linear-gradient(135deg, #c8e6ff, #a8d4ff)",
  },
];

const motionPrompts: MotionPrompt[] = [
  {
    title: "Kinetic Hook",
    description:
      "Start with a 0.3s flash of bold kinetic type (“Glow Check: On”) before revealing model footage to catch thumb-stops.",
  },
  {
    title: "ASMR Layering",
    description:
      "Capture product textures landing on skin with amplified droplets and whisper VO to evoke the tactile ritual.",
  },
  {
    title: "Glow-to-Go Loop",
    description:
      "Loop a match-cut sequence of serum absorb → blush blend → lip glaze with color accents pulsing in sync with audio beats.",
  },
  {
    title: "Eco Proof Overlay",
    description:
      "Animate minimal line icons that count up refill stats every time the product reappears, reinforcing sustainability.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.hero}>
          <span className={styles.heroBadge}>Rayz Cosmetics · Creative Lab</span>
          <h1 className={styles.heroTitle}>
            Emotionally intelligent ad creative for clean, vegan glamour that thrives in the
            city’s after-hours glow.
          </h1>
          <p className={styles.heroLead}>
            Modular assets that translate Rayz skincare-first philosophy into high-impact social,
            banner, and product spotlight formats. Designed to resonate with trend-conscious urban
            audiences who crave sustainable rituals with aspirational payoff.
          </p>
          <div className={styles.heroMeta}>
            {heroMeta.map((entry) => (
              <div key={entry.label} className={styles.metaItem}>
                <span className={styles.metaLabel}>{entry.label}</span>
                <span className={styles.metaValue}>{entry.value}</span>
              </div>
            ))}
          </div>
        </header>

        <section className={styles.pillars} aria-labelledby="campaign-pillars">
          <div>
            <h2 id="campaign-pillars" className={styles.sectionHeading}>
              Campaign Pillars
            </h2>
            <p className={styles.sectionDescription}>
              Four guiding pillars anchor Rayz brand expressions across every placement. Use them to
              pressure-test narratives and ensure a cohesive, city-ready glow language.
            </p>
          </div>
          <div className={styles.pillarGrid}>
            {pillars.map((pillar) => (
              <article key={pillar.title} className={styles.pillarCard}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <div className={styles.tagGroup}>
                  {pillar.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.collections} aria-label="Ad format variations">
          {collections.map((collection) => (
            <div key={collection.title}>
              <div className={styles.collectionHeader}>
                <h2 className={styles.sectionHeading}>{collection.title}</h2>
                <p className={styles.collectionDescription}>{collection.description}</p>
              </div>
              <div className={styles.formatGrid}>
                {collection.concepts.map((concept) => (
                  <article key={concept.id} className={styles.card}>
                    <span
                      className={styles.cardAccent}
                      aria-hidden="true"
                      style={{ background: concept.accent }}
                    />
                    <div className={styles.cardHeader}>
                      <span className={styles.cardFormat}>{concept.formatLabel}</span>
                      <h3 className={styles.cardTitle}>{concept.headline}</h3>
                      <p className={styles.cardSubtitle}>{concept.subheadline}</p>
                    </div>
                    <ul className={styles.copyList}>
                      {concept.copyPoints.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className={styles.cardFooter}>
                      <span className={styles.cta}>{concept.cta}</span>
                      <div className={styles.visuals}>
                        {concept.visuals.map((visual) => (
                          <span key={visual}>{visual}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className={styles.palette} aria-labelledby="palette">
          <div>
            <h2 id="palette" className={styles.sectionHeading}>
              Palette & Finish Playground
            </h2>
            <p className={styles.sectionDescription}>
              A tonal system blending soft neutrals with electric night hues. Pair a hero shade with
              a grounding neutral to keep Rayz premium while signaling sustainable innovation.
            </p>
          </div>
          <div className={styles.paletteGrid}>
            {palette.map((tone) => (
              <div key={tone.name} className={styles.swatch}>
                <div
                  className={styles.swatchColor}
                  style={{ background: tone.background }}
                  aria-hidden="true"
                />
                <div className={styles.swatchLabels}>
                  <strong>{tone.name}</strong>
                  <span>{tone.hex}</span>
                  <span>{tone.mood}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.motion} aria-labelledby="motion-prompts">
          <div>
            <h2 id="motion-prompts" className={styles.sectionHeading}>
              Motion & Hook Prompts
            </h2>
            <p className={styles.sectionDescription}>
              Layer these motion cues into edits to reinforce a ritual-driven luxury experience that
              still feels native to fast-paced feeds.
            </p>
          </div>
          <div className={styles.motionList}>
            {motionPrompts.map((prompt) => (
              <div key={prompt.title} className={styles.motionItem}>
                <strong>{prompt.title}</strong>
                <span>{prompt.description}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
