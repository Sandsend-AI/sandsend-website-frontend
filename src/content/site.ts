export const site = {
  name: "沙尘彼岸",
  nameEn: "Sandsend",
  url: "https://sandsend.ai",
  email: "haven@sandsend.ai",
  hq: { city: "上海", cityEn: "Shanghai", country: "CN" },
  icp: "",
};

export const contactCard = {
  name: "Haven",
  title: "Founder · CEO",
  email: site.email,
  web: "sandsend.ai",
  image: "/haven-card.png",
  wechat: "/brand/haven-wechat.svg",
};

export const mailto = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const ticker = [
  "Forward Deployed Engineering",
  "Ontology Modeling",
  "Agentic Workflow",
  "Tool Calling",
  "RAG · Knowledge Graph",
  "Private Inference",
  "SFT · LoRA · DPO",
  "Data Curation",
  "Evaluation",
  "Model Gateway",
  "RBAC · Audit Trail",
  "Human in the Loop",
];
