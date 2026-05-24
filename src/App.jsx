import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Beaker,
  Boxes,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const productCategories = [
  {
    title: "Epoxy Resin",
    zh: "環氧樹脂",
    desc: "Bisphenol A, Solvent Type, Solid Type, Brominated, Novolac and specialty epoxy systems.",
    tags: ["BE186", "BE188", "BE-501X75", "BR Series"],
  },
  {
    title: "Reactive Diluent",
    zh: "活性稀釋劑",
    desc: "Low-viscosity glycidyl ether products for floor coating, casting, encapsulation and adhesive use.",
    tags: ["AGE", "BDDE", "LS-207", "LS-215"],
  },
  {
    title: "Silicones",
    zh: "矽膠與矽材料",
    desc: "Silicone gum, fluid, LSR, coating silicone rubber and industrial application silicone materials.",
    tags: ["LSR", "HCR", "Silicone Fluid", "FVMQ"],
  },
  {
    title: "Vinyl Ester Resin",
    zh: "乙烯基酯樹脂",
    desc: "Corrosion-resistant resin systems for composite, coating and industrial material applications.",
    tags: ["Composite", "Coating", "Industrial"],
  },
  {
    title: "Adhesive & Specialty Chemicals",
    zh: "接著劑與特殊化學品",
    desc: "Customized sourcing for adhesive, coating, electronic material and industrial chemical requirements.",
    tags: ["Adhesive", "Coating", "Electronic", "Custom"],
  },
  {
    title: "Chemical Sourcing",
    zh: "化學品尋料服務",
    desc: "Customers provide TDS, CAS No., brand, specification or application need. VBorn searches suitable products and alternatives.",
    tags: ["TDS", "CAS No.", "Alternative", "Supplier"],
  },
];

const processSteps = [
  "Provide TDS / product specification / CAS No.",
  "VBorn reviews technical requirements and applications",
  "Database and supplier network matching",
  "Recommend suitable products or alternative sources",
  "Sample, quotation and supply chain follow-up",
];

const featuredProducts = [
  { name: "BE188", type: "Bisphenol A Epoxy Resin", application: "Casting / Potting / Adhesive" },
  { name: "BE-501X75", type: "Solvent Type Epoxy Resin", application: "Protective Coating / Laminating" },
  { name: "AGE", type: "C12-14 Alkyl Glycidyl Ether", application: "Floor Coating / Adhesive" },
  { name: "LS-207", type: "Polypropylenglycol Diglycidyl Ether", application: "Encapsulation / E-Coat" },
  { name: "LSR7X0", type: "Liquid Silicone Rubber", application: "Injection Molding" },
];

const epoxyProducts = [
  {
    grade: "BE188",
    category: "Liquid Epoxy Resin",
    description: "Standard bisphenol-A liquid epoxy resin for general industrial applications.",
    applications: ["Casting", "Potting", "Adhesive", "Coating"],
    highlight: "General purpose",
  },
  {
    grade: "BE-501X75",
    category: "Solvent Type Epoxy Resin",
    description: "Solvent-cut epoxy resin suitable for coating, laminating and protective systems.",
    applications: ["Protective coating", "Laminating", "Primer"],
    highlight: "Coating grade",
  },
  {
    grade: "BR20SE",
    category: "Brominated Epoxy Resin",
    description: "Brominated epoxy resin option for flame-retardant material systems.",
    applications: ["FRP", "Composite", "Flame retardant"],
    highlight: "FR system",
  },
  {
    grade: "BR167",
    category: "Solid Epoxy Resin",
    description: "Solid epoxy resin for powder coating, can coating and industrial material formulations.",
    applications: ["Powder coating", "Can coating", "Industrial coating"],
    highlight: "Solid resin",
  },
  {
    grade: "BR37A / BR37A65S",
    category: "Epoxy Resin Solution",
    description: "Epoxy resin solution grade for coating and specialty formulation use.",
    applications: ["Coating", "Ink", "Adhesive"],
    highlight: "Solution type",
  },
  {
    grade: "BE-186",
    category: "Epoxy Resin",
    description: "Epoxy resin grade for customers requiring product comparison and technical matching.",
    applications: ["Material matching", "Replacement", "Custom inquiry"],
    highlight: "Inquiry item",
  },
];

function Pill({ children }) {
  return <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs text-slate-600 shadow-sm">{children}</span>;
}

function SectionLabel({ children }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700">
      <Sparkles className="h-4 w-4" />
      {children}
    </div>
  );
}

function MoleculeBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.95),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(125,211,252,0.34),transparent_30%),linear-gradient(120deg,#f8fafc_0%,#ecfeff_45%,#dff6ff_100%)]" />
      <div className="absolute -bottom-24 -left-24 h-72 w-[58rem] rotate-[-8deg] rounded-[100%] border border-white/80 bg-white/35 blur-sm" />
      <div className="absolute bottom-0 left-0 h-40 w-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(14,165,233,0.16),transparent_55%)]" />
      <div className="absolute right-[-6rem] top-10 h-[34rem] w-[34rem] rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="absolute right-[-4rem] top-12 h-[36rem] w-[36rem] rounded-full border border-white/60 bg-white/15" />
      <div className="absolute right-20 top-28 h-24 w-24 rounded-full border border-cyan-200/70 bg-white/45 shadow-2xl shadow-cyan-200/50 backdrop-blur" />
      <div className="absolute right-52 top-52 h-16 w-16 rounded-full border border-cyan-200/70 bg-white/45 shadow-xl shadow-cyan-200/50 backdrop-blur" />
      <div className="absolute right-8 top-72 h-28 w-28 rounded-full border border-cyan-200/70 bg-white/35 shadow-2xl shadow-cyan-200/50 backdrop-blur" />
      <div className="absolute right-72 top-32 h-8 w-8 rounded-full border border-cyan-200/70 bg-white/60 shadow-lg shadow-cyan-200/50 backdrop-blur" />
      <div className="absolute right-36 top-[23rem] h-10 w-10 rounded-full border border-cyan-200/70 bg-white/50 shadow-lg shadow-cyan-200/50 backdrop-blur" />
      <div className="absolute right-28 top-40 h-[1px] w-40 rotate-[28deg] bg-cyan-300/50" />
      <div className="absolute right-20 top-80 h-[1px] w-48 rotate-[-26deg] bg-cyan-300/50" />
      <div className="absolute right-48 top-60 h-[1px] w-36 rotate-[46deg] bg-cyan-300/50" />
      <div className="absolute right-32 bottom-24 h-72 w-72 rounded-full border border-white/50 opacity-60" />
      <div className="absolute right-40 top-24 h-72 w-72 bg-[linear-gradient(60deg,transparent_45%,rgba(14,165,233,0.12)_46%,transparent_48%),linear-gradient(120deg,transparent_45%,rgba(14,165,233,0.10)_46%,transparent_48%)] opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_72%,rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px] opacity-25" />
    </div>
  );
}

export default function VbornWebsiteHomepageDesign() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return featuredProducts;
    return featuredProducts.filter((item) =>
      `${item.name} ${item.type} ${item.application}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-300">
              <Beaker className="h-6 w-6" />
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight">VBorn</div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-500">Applied Materials</div>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            <a href="#products" className="hover:text-cyan-700">Products</a>
            <a href="#sourcing" className="hover:text-cyan-700">Sourcing Service</a>
            <a href="#process" className="hover:text-cyan-700">Process</a>
            <a href="#contact" className="hover:text-cyan-700">Contact</a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
              EN / 中文 / VI
            </button>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-100 hover:bg-cyan-700">
              Inquiry <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            <div className="grid gap-3 text-sm font-medium text-slate-700">
              <a href="#products">Products</a>
              <a href="#sourcing">Sourcing Service</a>
              <a href="#process">Process</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-cyan-100/70">
          <MoleculeBackground />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/70 px-4 py-2 text-sm text-cyan-700 shadow-sm">
                <Globe2 className="h-4 w-4" />
                Vietnam chemical supply & technical sourcing partner
              </div>
              <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
                Professional chemical supply and sourcing service for applied materials.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                越昇專注於化學品、應用材料與產業原料供應，協助客戶依據 TDS、產品規格、CAS No.、品牌或應用需求，尋找合適產品、替代方案與供應來源。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#sourcing" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-200 hover:bg-slate-800">
                  Start Chemical Inquiry <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
                  View Product Range <ChevronRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <Pill>Epoxy Resin</Pill>
                <Pill>Reactive Diluent</Pill>
                <Pill>Silicones</Pill>
                <Pill>Coating Materials</Pill>
                <Pill>Electronic Materials</Pill>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative z-10">
              <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-cyan-200 blur-3xl" />
              <div className="absolute -bottom-8 -right-8 h-44 w-44 rounded-full bg-slate-300 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-2xl shadow-cyan-100 backdrop-blur-xl">
                <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-cyan-200">Product Matching Dashboard</div>
                      <div className="mt-1 text-2xl font-bold">Chemical Sourcing</div>
                    </div>
                    <FlaskConical className="h-9 w-9 text-cyan-300" />
                  </div>
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {[
                      ["130+", "Product data"],
                      ["3", "Languages"],
                      ["5", "Service steps"],
                    ].map(([num, label]) => (
                      <div key={label} className="rounded-2xl bg-white/10 p-4">
                        <div className="text-2xl font-bold">{num}</div>
                        <div className="mt-1 text-xs text-slate-300">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {processSteps.slice(0, 4).map((step, index) => (
                    <div key={step} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-sm font-bold text-cyan-700">
                        {index + 1}
                      </div>
                      <div className="text-sm font-medium text-slate-700">{step}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="products" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <SectionLabel>Product Range</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">產品分類以產業應用與材料系統呈現</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              第一版網站建議先用分類導覽，不要一次把所有品項做成複雜資料庫。先讓客戶清楚知道越昇可供應哪些材料，再引導詢問。
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Layers3 className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-cyan-600" />
                </div>
                <div className="mt-6 text-sm font-medium text-cyan-700">{item.zh}</div>
                <h3 className="mt-1 text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{item.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="epoxy" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <SectionLabel>Epoxy Resin Page</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Epoxy Resin 環氧樹脂產品頁設計</h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  產品頁建議不要只放型號清單，而是用「材料類型 + 應用方向 + 詢問入口」呈現。客戶看得懂，也方便後續轉成報價或尋料需求。
                </p>
              </div>
              <div className="rounded-[2rem] border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-6 shadow-sm">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    ["Liquid", "液態環氧樹脂"],
                    ["Solvent", "溶劑型環氧樹脂"],
                    ["Solid / BR", "固態與溴化系統"],
                  ].map(([title, desc]) => (
                    <div key={title} className="rounded-2xl bg-white p-4 shadow-sm">
                      <div className="text-sm font-bold text-cyan-700">{title}</div>
                      <div className="mt-1 text-xs text-slate-500">{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {epoxyProducts.map((product, index) => (
                <motion.div
                  key={product.grade}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  className="group flex min-h-[280px] flex-col rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700">{product.highlight}</span>
                      <h3 className="mt-4 text-2xl font-bold text-slate-950">{product.grade}</h3>
                      <p className="mt-1 text-sm font-medium text-slate-500">{product.category}</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-cyan-700 shadow-sm">
                      <FlaskConical className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-6 text-slate-600">{product.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span key={app} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">{app}</span>
                    ))}
                  </div>
                  <a href="#contact" className="mt-6 inline-flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition group-hover:bg-cyan-600 group-hover:text-white">
                    Request TDS / Quotation
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-xl shadow-slate-200">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <div className="text-sm font-medium text-cyan-200">Recommended page logic</div>
                  <h3 className="mt-2 text-2xl font-bold">產品資料先公開方向，不公開過多細節</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    第一版網站可放產品類別、代表型號、應用領域與詢問按鈕。詳細規格、TDS、SDS、價格與交期，透過表單或業務聯繫提供，避免資料過度公開。
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Product grade",
                    "Application field",
                    "TDS / SDS by inquiry",
                    "Alternative sourcing support",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                      <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sourcing" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <SectionLabel>Chemical Sourcing Service</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">客戶只要提供資料，越昇協助尋找合適化學品</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                適合放在網站的獨立服務頁。核心不是「我要賣什麼」，而是「客戶有需求，越昇可以透過資料庫與市場資源協助媒合」。
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  "TDS / technical data sheet",
                  "Product specification",
                  "Manufacturer / brand name",
                  "CAS No.",
                  "Target application or replacement need",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-xl shadow-slate-100">
              <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    <Search className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">Inquiry Form Preview</h3>
                    <p className="text-sm text-slate-500">未來可串接 Google Form、LINE 或網站表單</p>
                  </div>
                </div>
                <div className="grid gap-4">
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-500" placeholder="Company / Contact Name" />
                  <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-500" placeholder="Product name / CAS No. / Current brand" />
                  <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-500" placeholder="Describe application, specification, viscosity, solid content, packaging or target price..." />
                  <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-700">
                    Submit Inquiry <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionLabel>Workflow</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">尋料服務流程清楚，比產品清單更重要</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                讓客戶知道：他不需要一次提供完整資料，只要有 TDS、CAS No.、規格、品牌或應用需求，越昇就能開始協助比對。
              </p>
            </div>
            <div className="grid gap-4">
              {processSteps.map((step, index) => (
                <div key={step} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-950">{step}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {index === 0 && "客戶可提供 PDF、照片、產品型號、技術資料或現有供應商資訊。"}
                        {index === 1 && "越昇初步判斷產品類別、應用條件、規格重點與可能替代方向。"}
                        {index === 2 && "依據既有產品資料庫、供應商與市場資源進行搜尋與比對。"}
                        {index === 3 && "提供產品方向、可能替代品、風險提醒與後續確認資料。"}
                        {index === 4 && "可進一步協助樣品、報價、交期與供應鏈安排。"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-cyan-200">
                  <Boxes className="h-4 w-4" />
                  Product Index Preview
                </div>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">讓客戶快速查找品項，也保留詢問入口</h2>
                <p className="mt-4 text-slate-300">
                  第一版可以只顯示代表品項，不必公開完整規格表。詳細 TDS、SDS 與報價用詢問流程取得。
                </p>
              </div>
              <div className="rounded-[2rem] bg-white/10 p-5">
                <div className="relative">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white px-12 py-3 text-sm text-slate-950 outline-none"
                    placeholder="Search product, type or application..."
                  />
                </div>
                <div className="mt-4 grid gap-3">
                  {filteredProducts.map((item) => (
                    <div key={item.name} className="rounded-2xl bg-white p-4 text-slate-900">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="font-bold">{item.name}</div>
                          <div className="mt-1 text-sm text-slate-500">{item.type}</div>
                        </div>
                        <div className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700">{item.application}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="rounded-[2.2rem] bg-gradient-to-br from-cyan-600 to-slate-950 p-8 text-white shadow-2xl shadow-cyan-100 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Need a chemical product or alternative source?</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-cyan-50">
                  Send us your product data, specification, TDS or CAS No. VBorn will help review and source suitable chemical materials for your application.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-50" href="mailto:info@vborn.com.vn">
                    <Mail className="h-4 w-4" /> Contact VBorn
                  </a>
                  <a className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white hover:bg-white/10" href="#products">
                    View Products <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="grid gap-4">
                {[
                  [ShieldCheck, "Reliable supplier network"],
                  [FlaskConical, "Technical data review"],
                  [Globe2, "Asia market sourcing"],
                ].map(([Icon, text]) => (
                  <div key={text} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <Icon className="h-6 w-6 text-cyan-200" />
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>© VBorn Applied Materials Trading Co., Ltd. 越昇應用材料貿易有限公司</div>
          <div className="flex gap-5">
            <span>Products</span>
            <span>Sourcing Service</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
