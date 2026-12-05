/**
 * 中文文案。`alt` 字段是另一种语言的装饰性副标签（中文版显示英文，英文版显示中文），
 * 与主文案成对出现。en.ts 必须与本文件结构一致。
 */
export const zh = {
  locale: "zh",
  htmlLang: "zh-CN",
  ogLocale: "zh_CN",
  home: "/",

  meta: {
    title: "沙尘彼岸 Sandsend · 企业 AI 工程",
    template: "%s · 沙尘彼岸 Sandsend",
    ogTitle: "沙尘彼岸 Sandsend · 沙尽之处，AI 抵岸。",
    description:
      "沙尘彼岸 Sandsend 是一家总部位于上海的企业 AI 工程公司：以前线部署工程推动企业 AI 化转型，以轻量化架构构建 AI Agent 系统，并为企业私有化部署、微调模型与组织训练数据。",
    keywords: ["企业 AI", "AI 转型", "前线部署工程", "FDE", "AI Agent", "智能体", "私有化部署", "模型微调", "训练数据", "Sandsend", "沙尘彼岸"],
  },

  brand: { name: "沙尘彼岸", alt: "Sandsend" },

  ui: {
    cta: "预约场景诊断",
    mailSubject: "预约场景诊断",
    mailBody: "公司：\n行业：\n联系人 / 职位：\n希望讨论的业务问题：\n",
    card: { aria: "Haven 的名片", save: "保存名片", mail: "发送邮件", close: "关闭", qr: "Haven 的微信二维码" },
    homeLabel: "沙尘彼岸 首页",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    lang: { href: "/en", hrefLang: "en", locale: "en" as "zh" | "en", label: "EN", aria: "Switch to English" },
  },

  nav: [
    { href: "#sectors", label: "深耕行业", alt: "Sectors" },
    { href: "#practices", label: "核心业务", alt: "Practices" },
    { href: "#stack", label: "技术体系", alt: "Stack" },
    { href: "#contact", label: "联系我们", alt: "Contact" },
  ],

  hero: {
    eyebrow: "Enterprise AI · Forward Deployed",
    titleLines: ["沙尽之处，", "AI "],
    titleAccent: "抵岸",
    titleEnd: "。",
    lede: "我们帮助企业打通分散的数据与流程，并将其接入真正参与判断与执行的 AI 系统。从最关键的业务问题入手，在真实数据上交付，并与您的团队共同跟踪成效。",
    secondary: "三大业务",
    stats: [
      { value: "4–8", unit: "周", label: "从锁定场景到可运行原型" },
      { value: "100", unit: "%", label: "AI 结论可追溯至数据依据" },
      { value: "0", unit: "", label: "私有化部署下数据出域" },
    ],
  },

  practicesIntro: {
    label: "Practices · 三大业务",
    titleLines: ["从战略到模型，", "一支团队交付到底"],
    lede: "三项业务可单独开展，也可整体承接。无论从哪一项开始，都按三期推进，先用小成本验证效果。",
    deliverables: "Deliverables",
    phasesLabel: "Engagement · 合作节奏",
    phases: [
      { k: "01", name: "场景验证", dur: "4–8 周", d: "在真实数据上做出原型，算清投入产出" },
      { k: "02", name: "生产部署", dur: "3–6 个月", d: "进入日常流程，与考核指标挂钩" },
      { k: "03", name: "平台扩展", dur: "年度", d: "复制到更多部门、厂区与业务线" },
    ],
  },

  practices: [
    {
      id: "fde",
      index: "01",
      alt: "Forward Deployed Engineering",
      name: "前线部署工程",
      scope: "企业 AI 化转型",
      lead: "工程师驻场，与业务团队一起落地。",
      body: "前线部署工程师（FDE）兼任工程、产品与架构角色：找出损失最大的决策环节，打通 ERP、MES、WMS 等系统数据，把 AI 嵌入日常流程。",
      deliverables: ["价值场景诊断与 ROI 测算", "数据打通与业务对象建模", "嵌入日常流程的 AI 工作流"],
      tags: ["驻场交付", "业务 × 技术双线对接", "无中间层"],
      layers: [0, 1, 2, 3, 4, 5],
    },
    {
      id: "agents",
      index: "02",
      alt: "Agent Systems",
      name: "智能体系统",
      scope: "轻量化 AI Agent 开发",
      lead: "让 AI 从提建议，走到执行操作。",
      body: "轻量架构，沿用现有系统与权限，周级上线。每条结论有据可查，关键操作经人工审批。",
      deliverables: ["业务 Agent 与多 Agent 编排", "企业知识库与检索增强（RAG）", "工具调用：API · 数据库 · RPA"],
      tags: ["周级交付", "轻量部署", "可解释"],
      layers: [3, 4, 5],
    },
    {
      id: "models",
      index: "03",
      alt: "Model Engineering",
      name: "模型工程",
      scope: "模型部署 · 微调 · 训练数据",
      lead: "模型自主可控，数据不出企业。",
      body: "在客户机房或专属云部署开源大模型，用业务数据做领域微调，搭建训练数据管线。",
      deliverables: ["私有化部署，数据不出域", "领域微调与训练数据治理", "权限管控与全程审计"],
      tags: ["数据不出域", "自主可控", "成本可测"],
      layers: [0, 2],
    },
  ],

  visuals: {
    ontology: "业务对象",
    agentSteps: [
      { k: "理解", alt: "Understand", d: "解析任务意图与约束", human: false },
      { k: "读取", alt: "Retrieve", d: "查询 SRM · WMS · 生产计划", human: false },
      { k: "判断", alt: "Reason", d: "基于业务对象与规则推理", human: false },
      { k: "调用", alt: "Tool Call", d: "库存测算 · 替代供应商检索", human: false },
      { k: "审批", alt: "Human Gate", d: "关键动作交由负责人确认", human: true },
      { k: "执行", alt: "Execute", d: "生成采购任务 · 写回系统", human: false },
      { k: "回读", alt: "Observe", d: "核对执行结果，进入下一轮", human: false },
    ],
  },

  stack: {
    label: "Operating Stack · 技术体系",
    title: "六层体系，打通数据与业务执行",
    lede: "三项业务共用一套底层体系，分工不同，彼此衔接。",
    layers: [
      { code: "L1", alt: "Data", name: "数据接入", d: "只读接入 ERP、MES、WMS、SRM、CRM 与数据仓库，不改动你的现有系统。" },
      { code: "L2", alt: "Ontology", name: "业务对象模型", d: "把订单、供应商、库存、设备抽象成 AI 能理解的对象与关系。" },
      { code: "L3", alt: "Models", name: "模型层", d: "私有部署的大模型与领域微调模型，经模型网关统一调度与计量。" },
      { code: "L4", alt: "Agents", name: "智能体", d: "基于业务对象做判断、调用工具、生成带依据的建议。" },
      { code: "L5", alt: "Workflow", name: "业务工作流", d: "把判断嵌入审批与执行流程，关键环节由人把关。" },
      { code: "L6", alt: "Action", name: "执行与结果", d: "写回业务系统、生成任务、触发动作，最终以 ROI 衡量。" },
    ],
  },

  sectors: {
    label: "Sectors · 服务行业",
    title: "重点深耕行业",
    lede: "行业越集中，方法、数据模型与经验的复用就越深。尤其适合业务系统较多、数据分布分散，希望进一步提升决策效率的企业。",
    cases: "典型场景",
    list: [
      {
        alt: "Manufacturing",
        name: "制造业",
        sub: "汽车 · 新能源 · 电池 · 半导体 · 化工 · 医药",
        cases: ["供应链停线预警", "库存与呆滞优化", "设备非计划停机", "质量异常溯源"],
      },
      {
        alt: "Logistics & Supply Chain",
        name: "物流与供应链",
        sub: "大型物流 · 跨境物流 · 仓配网络",
        cases: ["交付延误预测", "运力与路径调度", "异常件自动处置", "供应商绩效评估"],
      },
      {
        alt: "Retail & Trading",
        name: "零售与大型贸易",
        sub: "零售集团 · 电商 · 大宗贸易",
        cases: ["需求预测与补货", "采购价差优化", "价格与促销决策", "门店运营助手"],
      },
      {
        alt: "Financial Services",
        name: "金融",
        sub: "银行 · 保险 · 券商 · 消费金融",
        cases: ["风控与合规审查", "投研与报告辅助", "运营流程自动化", "私有化模型底座"],
      },
    ],
  },

  closing: {
    label: "Contact · 联系我们",
    titleLines: ["业务问题，"],
    titleAccent: "欢迎来聊。",
    lede: "首先梳理企业的业务流程与数据基础，再共同评估适合引入 AI 的环节及所需投入。",
  },

  footer: {
    blurb: "企业 AI 工程公司，业务涵盖前线部署工程、智能体系统与模型工程，帮助大型企业把 AI 用到核心业务中。",
    practices: "业务",
    nav: "导航",
    contact: "联系",
    hq: "总部 · 上海",
    legal: "沙尘彼岸 Sandsend · 风纱控股 Stormveil 旗下运营公司",
  },
};

export type Content = typeof zh;
export type Practice = Content["practices"][number];
