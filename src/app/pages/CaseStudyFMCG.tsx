import { CaseStudyTemplate, type CaseStudyData } from "../components/CaseStudyTemplate";

const data: CaseStudyData = {
  title: "FMCG Dry Fruits",
  titleAccent: "Packaging",
  subtitle: "Premium retail packaging system",
  tags: ["FMCG", "Packaging Architecture", "Retail"],
  overview:
    "A complete packaging overhaul that repositioned a commodity dry-fruits brand into a premium retail offering — earning shelf space alongside luxury food labels and commanding a 29% higher price point.",

  sections: [

    // ── 01 Opener ────────────────────────────────────
    {
      type: "image-full",
      image: "/images/fmcg-dry-fruits/01.png",
      imageAlt: "FMCG Dry Fruits Packaging — Hero Shot",
      heading: "Final packaging system — retail ready",
    },

    // ── 02 The Brief ─────────────────────────────────
    {
      type: "intro",
      heading: "The Brief",
      body: "The client was a well-established dry-fruits distributor with strong supply-chain roots but an outdated visual identity. Their products sat in the mid-market, commoditised, price-sensitive segment. They wanted to break into premium retail chains — but their packaging told a different story. The challenge was clear: redesign from the shelf outward.",
    },

    // ── 03 The Insight ───────────────────────────────
    {
      type: "image-left",
      image: "/images/fmcg-dry-fruits/02.png",
      imageAlt: "Packaging detail — muted earth tones and transparent window",
      heading: "The Insight",
      body: "Most dry-fruit packaging competed on loudness — bright colours, oversized product claims, crowded label hierarchies. Premium shelves, by contrast, spoke in restraint. We studied how luxury food brands communicated trust without noise. The insight that unlocked everything: let the product be the hero. Transparent windows, quiet typography, and earth tones that signal naturalness without shouting it.",
    },

    // ── 04 Pull Quote ────────────────────────────────
    {
      type: "pull-quote",
      quote: "The best packaging doesn't compete for attention. It earns it.",
      attribution: "Design Direction, Bhushan Vetal",
    },

    // ── 05 Design Process ────────────────────────────
    {
      type: "process",
      heading: "Design Process",
      steps: [
        {
          number: "01",
          title: "Category Audit",
          description:
            "Mapped 40+ competing SKUs across modern trade. Identified whitespace in the premium tier where calm, editorial aesthetics were entirely absent.",
        },
        {
          number: "02",
          title: "Palette & Material",
          description:
            "Developed a muted earth palette — warm linens, deep ochres, slate — paired with kraft-textured board and soft-touch lamination to signal tactile quality.",
        },
        {
          number: "03",
          title: "Type Architecture",
          description:
            "Built a typographic system with a high-contrast serif for the brand name and a geometric sans for nutritional callouts — clear hierarchy, zero clutter.",
        },
        {
          number: "04",
          title: "Shelf Simulation",
          description:
            "Prototyped and tested against competing products in a mock retail environment, iterating on window size, label proportion, and stand-out from 3 metres.",
        },
      ],
    },

    // ── 06 Visual detail ─────────────────────────────
    {
      type: "image-right",
      image: "/images/fmcg-dry-fruits/03.png",
      imageAlt: "Close-up label detail and typography system",
      heading: "Craft in the Details",
      body: "Every element of the label was considered at print scale. The custom window shape mirrors an archway — a subtle nod to the brand's heritage sourcing markets. The gold foil stamp on the tier name adds a premium tactile finish without feeling excessive. A packaging system where restraint is the luxury.",
    },

    // ── 07 Range view ────────────────────────────────
    {
      type: "image-pair",
      heading: "Range Architecture",
      image: "/images/fmcg-dry-fruits/04.png",
      imageAlt: "Full product range — multiple SKUs",
      image2: "/images/fmcg-dry-fruits/05.png",
      image2Alt: "Packaging variants displayed on shelf",
      body: "The system scales across 8 SKUs with consistent brand architecture — colour-coded by product variant while maintaining a unified premium family feel.",
    },

    // ── 08 Narrative close ───────────────────────────
    {
      type: "text",
      heading: "The Outcome",
      body: "Within three months of the new packaging rollout, the brand secured listings in two national premium retail chains that had previously declined the account. Repeat purchase rates increased as the packaging built recognition on shelf. The design was submitted to the Pentawards packaging competition and received a Shortlist distinction in the Food — Confectionery & Snacks category.",
    },

    // ── 09 Stats ─────────────────────────────────────
    {
      type: "stats",
      heading: "Results at a Glance",
      stats: [
        { value: "41%", label: "Uplift in premium shelf placement" },
        { value: "29%", label: "Higher price premium achieved" },
        { value: "2×", label: "New retail chain listings secured" },
        { value: "8 SKUs", label: "Consistent range architecture" },
      ],
    },

  ],

  nextProject: {
    label: "Frozen Foods Export Packaging",
    to: "/portfolio",
  },
};

export function CaseStudyFMCG() {
  return <CaseStudyTemplate data={data} />;
}
