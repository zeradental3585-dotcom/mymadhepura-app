type Theme = { emoji: string; from: string; to: string; label: string };

// Keyword -> theme. First match wins; matched against the lowercase category name.
const THEMES: { match: RegExp; theme: Theme }[] = [
  { match: /hotel|lodge|hostel|stay|guest/, theme: { emoji: "🏨", from: "#1e3a8a", to: "#3b82f6", label: "Hotel & Stay" } },
  { match: /restaurant|food|biryani|dhaba/, theme: { emoji: "🍽️", from: "#b91c1c", to: "#f97316", label: "Restaurant" } },
  { match: /cafe|chai|tea|coffee|juice/, theme: { emoji: "☕", from: "#78350f", to: "#d97706", label: "Cafe" } },
  { match: /sweet|bakery|cake|dairy/, theme: { emoji: "🥛", from: "#0e7490", to: "#67e8f9", label: "Food & Dairy" } },
  { match: /dentist|dental/, theme: { emoji: "🦷", from: "#0f766e", to: "#5eead4", label: "Dentist" } },
  { match: /hospital|clinic|nursing|ct scan|lab|diagnos/, theme: { emoji: "🏥", from: "#be123c", to: "#fb7185", label: "Healthcare" } },
  { match: /doctor|physician|surgeon/, theme: { emoji: "🩺", from: "#047857", to: "#34d399", label: "Doctor" } },
  { match: /chemist|medical|pharma|drug/, theme: { emoji: "💊", from: "#15803d", to: "#86efac", label: "Chemist" } },
  { match: /optic/, theme: { emoji: "👓", from: "#4338ca", to: "#a5b4fc", label: "Optician" } },
  { match: /school/, theme: { emoji: "🏫", from: "#b45309", to: "#fbbf24", label: "School" } },
  { match: /college|universit/, theme: { emoji: "🎓", from: "#6d28d9", to: "#a78bfa", label: "College" } },
  { match: /educat|coaching|training|institute|class/, theme: { emoji: "📚", from: "#7c3aed", to: "#c4b5fd", label: "Education" } },
  { match: /bank|government|office|court/, theme: { emoji: "🏛️", from: "#334155", to: "#94a3b8", label: "Services" } },
  { match: /banquet|wedding|weeding|marriage|event|decor|flower/, theme: { emoji: "💐", from: "#be185d", to: "#f9a8d4", label: "Events & Decor" } },
  { match: /salon|beauty|parlour|parlor/, theme: { emoji: "💇", from: "#a21caf", to: "#f0abfc", label: "Salon & Beauty" } },
  { match: /tailor|fashion|garment|cloth|jeans|boutique/, theme: { emoji: "👗", from: "#9d174d", to: "#fb7185", label: "Fashion" } },
  { match: /jewel/, theme: { emoji: "💍", from: "#a16207", to: "#fde047", label: "Jewellery" } },
  { match: /watch/, theme: { emoji: "⌚", from: "#1f2937", to: "#6b7280", label: "Watch & Repair" } },
  { match: /grocery|kirana|store|mart|general/, theme: { emoji: "🛒", from: "#166534", to: "#4ade80", label: "Grocery & Store" } },
  { match: /automobile|auto|garage|car|bike|showroom|cab|taxi|motor/, theme: { emoji: "🚗", from: "#1d4ed8", to: "#60a5fa", label: "Automobile" } },
  { match: /print|press|digital|photo|studio/, theme: { emoji: "🖨️", from: "#475569", to: "#cbd5e1", label: "Printing & Studio" } },
  { match: /electron|mobile|tv|comput/, theme: { emoji: "📱", from: "#0369a1", to: "#7dd3fc", label: "Electronics" } },
];

const DEFAULT_THEME: Theme = { emoji: "🏪", from: "#0f766e", to: "#2dd4bf", label: "Local Business" };

export function themeFor(category: string): Theme {
  const c = (category || "").toLowerCase();
  return THEMES.find((t) => t.match.test(c))?.theme ?? DEFAULT_THEME;
}

export default function CategoryArt({
  category,
  name,
  large = false,
}: {
  category: string;
  name: string;
  large?: boolean;
}) {
  const t = themeFor(category);
  return (
    <div
      role="img"
      aria-label={name + " - " + (category || t.label) + " in Madhepura"}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, " + t.from + ", " + t.to + ")" }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="330" cy="30" r="110" fill="#fff" fillOpacity="0.35" />
        <circle cx="40" cy="220" r="130" fill="#fff" fillOpacity="0.25" />
        <circle cx="200" cy="120" r="70" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="200" cy="120" r="105" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="2" />
      </svg>
      <div className="relative flex flex-col items-center gap-2 text-center">
        <div
          className={
            "flex items-center justify-center rounded-full bg-white/25 shadow-lg ring-1 ring-white/50 backdrop-blur-sm " +
            (large ? "h-28 w-28 text-6xl" : "h-16 w-16 text-4xl")
          }
        >
          <span aria-hidden="true">{t.emoji}</span>
        </div>
        <span className={"font-semibold tracking-wide text-white drop-shadow " + (large ? "text-base" : "text-xs")}>
          {category || t.label}
        </span>
      </div>
    </div>
  );
}
