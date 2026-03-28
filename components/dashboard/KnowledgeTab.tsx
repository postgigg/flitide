"use client";

/* ── mock data ─────────────────────────────────────────── */

interface Theme {
  name: string;
  mentions: number;
  sentiment: "regret" | "relief";
  sample: string;
}

interface ProductThemes {
  product: string;
  themes: Theme[];
}

const productThemes: ProductThemes[] = [
  {
    product: "Bike+ Gen 3",
    themes: [
      {
        name: "Screen Quality",
        mentions: 87,
        sentiment: "relief",
        sample: "The screen is gorgeous and responsive. Makes classes feel immersive.",
      },
      {
        name: "Seat Comfort",
        mentions: 64,
        sentiment: "regret",
        sample: "Seat started to feel uncomfortable after the first few months. Needed a replacement.",
      },
      {
        name: "Auto-Resistance",
        mentions: 52,
        sentiment: "relief",
        sample: "Auto-resistance during instructor-led classes is a game-changer for motivation.",
      },
      {
        name: "Squeaking Noise",
        mentions: 31,
        sentiment: "regret",
        sample: "Developed a squeak around month 5. Support was slow to address it.",
      },
    ],
  },
  {
    product: "Row",
    themes: [
      {
        name: "Space Requirements",
        mentions: 73,
        sentiment: "regret",
        sample: "Takes up more room than the listed dimensions suggest once you account for the rowing motion.",
      },
      {
        name: "Full-Body Workout",
        mentions: 58,
        sentiment: "relief",
        sample: "The workout variety is incredible. Replaced my gym membership entirely.",
      },
      {
        name: "Form Tracking",
        mentions: 41,
        sentiment: "relief",
        sample: "The real-time form correction is surprisingly accurate and has improved my technique.",
      },
      {
        name: "Price vs Value",
        mentions: 35,
        sentiment: "regret",
        sample: "At this price point, I expected more premium materials and a quieter mechanism.",
      },
    ],
  },
  {
    product: "Tread+",
    themes: [
      {
        name: "Build Quality",
        mentions: 91,
        sentiment: "relief",
        sample: "Feels incredibly solid. The slat belt is noticeably better than traditional belts.",
      },
      {
        name: "Noise Level",
        mentions: 48,
        sentiment: "regret",
        sample: "Louder than the showroom demo. Not ideal for apartment living.",
      },
      {
        name: "Incline Range",
        mentions: 39,
        sentiment: "relief",
        sample: "The incline range is excellent for trail simulation. Really changes the workout.",
      },
    ],
  },
  {
    product: "Guide",
    themes: [
      {
        name: "Camera Tracking",
        mentions: 56,
        sentiment: "regret",
        sample: "Camera loses tracking in dim lighting. Had to add extra lighting to my workout space.",
      },
      {
        name: "No Equipment Needed",
        mentions: 33,
        sentiment: "relief",
        sample: "Love that most strength classes work without any additional equipment purchase.",
      },
      {
        name: "Software Updates",
        mentions: 28,
        sentiment: "regret",
        sample: "Update frequency is disappointing. Feels like the product is not a priority for the team.",
      },
    ],
  },
];

/* ── component ─────────────────────────────────────────── */

export default function KnowledgeTab() {
  return (
    <div className="space-y-6">
      <p className="mono-label text-ink-tertiary">
        Themes Extracted from {productThemes.reduce((s, p) => s + p.themes.length, 0)} Topics
      </p>

      {productThemes.map((pt) => (
        <div key={pt.product} className="space-y-2">
          <h3 className="text-sm font-semibold text-ink">{pt.product}</h3>

          <div className="space-y-2">
            {pt.themes.map((t) => (
              <div key={t.name} className="card">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-sm font-semibold text-ink">{t.name}</span>
                  <span className="mono-label text-ink-faint">{t.mentions} mentions</span>
                  <span
                    className={`badge ${
                      t.sentiment === "regret" ? "badge-regret" : "badge-relief"
                    }`}
                  >
                    {t.sentiment}
                  </span>
                </div>

                <div
                  className="px-3 py-2 rounded text-sm text-ink-secondary italic leading-relaxed"
                  style={{
                    backgroundColor:
                      t.sentiment === "regret"
                        ? "rgba(194, 65, 12, 0.06)"
                        : "rgba(21, 128, 61, 0.06)",
                  }}
                >
                  &ldquo;{t.sample}&rdquo;
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
