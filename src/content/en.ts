import type { Content } from "./zh";

export const en: Content = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  home: "/en",

  meta: {
    title: "Sandsend · Enterprise AI Engineering",
    template: "%s · Sandsend",
    ogTitle: "Sandsend · Where the sands end, AI lands.",
    description:
      "Sandsend is a Shanghai-based enterprise AI engineering company. We drive AI transformation through forward deployed engineering, build AI agent systems on a lightweight architecture, and deploy, fine-tune and curate training data for private enterprise models.",
    keywords: ["enterprise AI", "AI transformation", "forward deployed engineering", "FDE", "AI agents", "private deployment", "fine-tuning", "training data", "Sandsend"],
  },

  brand: { name: "Sandsend", alt: "沙尘彼岸" },

  ui: {
    cta: "Book a diagnostic",
    mailSubject: "Use-case diagnostic request",
    mailBody: "Company:\nIndustry:\nName / title:\nBusiness problem to discuss:\n",
    card: { aria: "Haven's business card", save: "Save contact", mail: "Send email", close: "Close", qr: "Haven's WeChat QR code" },
    homeLabel: "Sandsend home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    lang: { href: "/", hrefLang: "zh-CN", locale: "zh", label: "中文", aria: "切换到中文" },
  },

  nav: [
    { href: "#sectors", label: "Sectors", alt: "行业" },
    { href: "#practices", label: "Practices", alt: "业务" },
    { href: "#stack", label: "Stack", alt: "体系" },
    { href: "#contact", label: "Contact", alt: "联系我们" },
  ],

  hero: {
    eyebrow: "Enterprise AI · Forward Deployed",
    titleLines: ["Where the sands end,", "AI "],
    titleAccent: "lands",
    titleEnd: ".",
    lede: "We embed engineers inside your enterprise and connect scattered data, processes and models into AI systems that genuinely take part in judgment and execution — starting from one business problem worth solving, delivered on real data, and accountable for the outcome.",
    secondary: "Three practices",
    stats: [
      { value: "4–8", unit: "wk", label: "From locked use case to running prototype" },
      { value: "100", unit: "%", label: "AI conclusions traceable to source data" },
      { value: "0", unit: "", label: "Data leaving your network in private deployments" },
    ],
  },

  practicesIntro: {
    label: "Practices · 三大业务",
    titleLines: ["From strategy to models,", "one team, end to end"],
    lede: "Engage any one on its own, or all three together. Whichever you start with, we work in three phases and prove value at low cost first.",
    deliverables: "Deliverables",
    phasesLabel: "Engagement · 合作节奏",
    phases: [
      { k: "01", name: "Validation", dur: "4–8 weeks", d: "A working prototype on real data, with ROI worked out" },
      { k: "02", name: "Production", dur: "3–6 months", d: "Woven into daily operations, tied to KPIs" },
      { k: "03", name: "Expansion", dur: "Annual", d: "Replicated across departments, sites and lines" },
    ],
  },

  practices: [
    {
      id: "fde",
      index: "01",
      alt: "前线部署工程",
      name: "Forward Deployed Engineering",
      scope: "Enterprise AI transformation",
      lead: "Engineers on site — not a strategy deck.",
      body: "Our forward deployed engineers (FDEs) work as engineer, product manager and architect at once: find the decisions that lose the most money, connect data across ERP, MES, WMS and more, and embed AI into daily workflows.",
      deliverables: ["Value-case assessment and ROI model", "Data integration and business object modeling", "AI workflows embedded in daily operations"],
      tags: ["On-site delivery", "Business × tech in one team", "No middle layer"],
      layers: [0, 1, 2, 3, 4, 5],
    },
    {
      id: "agents",
      index: "02",
      alt: "智能体系统",
      name: "Agent Systems",
      scope: "Lightweight AI agent development",
      lead: "Not chatbots — digital workers that read data, judge, call tools and act.",
      body: "A lightweight architecture that reuses your existing systems and permissions, live in weeks. Every conclusion carries its evidence; every critical action is approved by a person.",
      deliverables: ["Business agents and multi-agent orchestration", "Enterprise knowledge base and RAG", "Tool calling: API · database · RPA"],
      tags: ["Delivered in weeks", "Lightweight deployment", "Explainable"],
      layers: [3, 4, 5],
    },
    {
      id: "models",
      index: "03",
      alt: "模型工程",
      name: "Model Engineering",
      scope: "Deployment · fine-tuning · training data",
      lead: "Turn models into assets your company owns.",
      body: "We deploy open-weight LLMs in your data center or dedicated cloud, fine-tune them on your business data, and build the training-data pipeline.",
      deliverables: ["Private deployment — data stays in-house", "Domain fine-tuning and training data governance", "Access control and full audit trail"],
      tags: ["Data stays in-house", "Fully under your control", "Measurable cost"],
      layers: [0, 2],
    },
  ],

  visuals: {
    ontology: "Object model",
    agentSteps: [
      { k: "Understand", alt: "理解", d: "Parse task intent and constraints", human: false },
      { k: "Retrieve", alt: "读取", d: "Query SRM · WMS · production plan", human: false },
      { k: "Reason", alt: "判断", d: "Reason over business objects and rules", human: false },
      { k: "Tool Call", alt: "调用", d: "Inventory calc · alternate supplier search", human: false },
      { k: "Approve", alt: "审批", d: "Critical actions confirmed by the owner", human: true },
      { k: "Execute", alt: "执行", d: "Create purchase task · write back", human: false },
      { k: "Observe", alt: "回读", d: "Check results, start the next loop", human: false },
    ],
  },

  stack: {
    label: "Operating Stack · 技术体系",
    title: "One enterprise AI stack that turns data into action",
    lede: "The three practices aren't isolated products — they are facets of the same stack.",
    layers: [
      { code: "L1", alt: "数据接入", name: "Data", d: "Read-only connections to ERP, MES, WMS, SRM, CRM and your data warehouse. Existing systems stay untouched." },
      { code: "L2", alt: "业务对象模型", name: "Ontology", d: "Orders, suppliers, inventory and equipment, abstracted into objects and relationships AI can understand." },
      { code: "L3", alt: "模型层", name: "Models", d: "Privately deployed LLMs and domain fine-tuned models, routed and metered through one model gateway." },
      { code: "L4", alt: "智能体", name: "Agents", d: "Reason over business objects, call tools, and produce recommendations backed by evidence." },
      { code: "L5", alt: "业务工作流", name: "Workflow", d: "Judgments embedded in approval and execution flows, with a human always in the loop." },
      { code: "L6", alt: "执行与结果", name: "Action", d: "Write back to business systems, create tasks, trigger actions — ultimately measured in ROI." },
    ],
  },

  sectors: {
    label: "Sectors · 服务行业",
    title: "Industries we go deep in",
    lede: "The more focused the industries, the more our methods, data models and experience compound. It works especially well for enterprises with many business systems and distributed data that want to make faster, better-informed decisions.",
    cases: "Typical use cases",
    list: [
      {
        alt: "制造业",
        name: "Manufacturing",
        sub: "Automotive · New energy · Batteries · Semiconductors · Chemicals · Pharma",
        cases: ["Line-stoppage early warning", "Inventory and slow-stock optimization", "Unplanned equipment downtime", "Quality issue root-cause tracing"],
      },
      {
        alt: "物流与供应链",
        name: "Logistics & Supply Chain",
        sub: "Large-scale logistics · Cross-border · Warehousing & distribution",
        cases: ["Delivery delay prediction", "Capacity and route scheduling", "Automated exception handling", "Supplier performance scoring"],
      },
      {
        alt: "零售与大型贸易",
        name: "Retail & Trading",
        sub: "Retail groups · E-commerce · Commodity trading",
        cases: ["Demand forecasting and replenishment", "Purchase price optimization", "Pricing and promotion decisions", "Store operations assistant"],
      },
      {
        alt: "金融",
        name: "Financial Services",
        sub: "Banking · Insurance · Securities · Consumer finance",
        cases: ["Risk and compliance review", "Research and report assistance", "Operations process automation", "Private model foundation"],
      },
    ],
  },

  closing: {
    label: "Contact · 联系我们",
    titleLines: ["Business problems?"],
    titleAccent: "Let's talk.",
    lede: "We begin by assessing your business processes and data foundation, then jointly identify where AI applies and the investment it requires.",
  },

  footer: {
    blurb: "An enterprise AI engineering company. Forward deployed engineering, agent systems and model engineering — starting from one business problem worth solving.",
    practices: "Practices",
    nav: "Navigate",
    contact: "Contact",
    hq: "HQ · Shanghai",
    legal: "Sandsend · An operating company of Stormveil",
  },
};
