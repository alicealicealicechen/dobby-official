/**
 * Marketing page sections.
 *
 * Mirrors the `page` document from plan.md, whose `sections` array holds the
 * composable blocks (hero, band, points, plans, faq, cta). Keyed by locale, the
 * same document-level translation model the blog uses.
 */

import type { IconName } from "@/components/Icon";
import type { Locale } from "./i18n";
import { overlay, sanityFetch } from "./sanity";
import { homePageQuery, productPageQuery } from "./queries";

export type HomeContent = {
  hero: {
    eyebrow: string;
    titleLead: string;
    titleRest: string;
    highlight: string;
    lede: string;
    button: string;
  };
  band: { title: string; body: string; image?: string; imageAlt: string };
  darkBands: { title: string; body: string }[];
  platform: { title: string; body: string; items: { title: string; body: string }[] };
  pointsTitle: string;
  points: { title: string; body: string }[];
  cta: {
    eyebrow: string;
    title: string;
    lede: string;
    primary: string;
    secondary: { label: string; to: string }[];
  };
};

export type ProductContent = {
  hero: { title: string; lede: string };
  overview: {
    image?: string;
    imageAlt: string;
    features: { icon: IconName; title: string; body: string }[];
  };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  plansTitle: string;
  plans: {
    name: string;
    subtitle: string;
    description: string;
    features: string[];
    cta?: string;
  }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  closing: { title: string; cta: string };
};

const HOME: Record<Locale, HomeContent> = {
  zh: {
    hero: {
      eyebrow: "DOBBY AI — 地端企業級 AI 平台",
      titleLead: "高複雜場域的",
      titleRest: "協作，值得",
      highlight: "更好的 AI",
      lede: "可控、可追溯，真正融入團隊。在不連網路的環境要求下，讓 AI 成為真正協作的工作夥伴。",
      button: "立即開始",
    },
    band: {
      title: "100% 離線運作，不受外界干擾",
      body: "所有運算、知識庫與對話紀錄都留在企業自己的環境中，支援 on-premise、localhost 與全離線部署，不受外部網路與政策變動影響。",
      imageAlt: "離線運作示意",
    },
    darkBands: [
      {
        title: "資料始終留在您的環境中",
        body: "對於無法將敏感資料存放在雲端的企業，Dobby AI 提供完全在地端運作的 AI 平台，讓模型、文件、嵌入向量、向量資料庫與對話資料都留在您的環境內。",
      },
      {
        title: "從會回答的 AI，到會做事的 AI",
        body: "企業級 AI 不能只回答問題。它必須能運用您的資料、遵循您的規則、處理真實任務，並知道何時該請人介入。Dobby AI 整合模型、知識、工具與監督機制，支撐這些工作流程。",
      },
      {
        title: "組織的知識，不該隨員工離開",
        body: "當資深工程師退休或離職，多年累積的寶貴知識可能隨之流失。Dobby AI 協助記錄這些專家的工作方式，將知識轉化為 AI 可遵循、可重複使用的指引，也就是 Skills。這些 Skills 可融入企業的工作流程，並在需要人為判斷時讓人參與其中。",
      },
    ],
    platform: {
      title: "一個平台，AI 技術堆疊始終屬於您",
      body: "Dobby 整合在您自有環境中建構與執行企業 AI 工作流程所需的核心元件。",
      items: [
        {
          title: "模型",
          body: "在自有基礎設施上執行支援的語言與視覺模型，或在部署需要時串接外部模型供應商。",
        },
        {
          title: "RAG",
          body: "建立私有知識庫，支援混合檢索、重新排序、多語言嵌入、對話記憶與 Agentic RAG。",
        },
        {
          title: "微調",
          body: "讓模型適應組織的專有術語、輸出格式、行為與任務邏輯。",
        },
      ],
    },
    pointsTitle: "打造 AI 真正參與溝通與協作的工作世界",
    points: [
      {
        title: "成為團隊的一份子",
        body: "長期參與會議、文件與專案流程，讓知識在使用中自然累積。",
      },
      {
        title: "可重現的流程設計",
        body: "從格式識別到結構化輸出，每個步驟都能被理解與檢視。",
      },
      {
        title: "行為邏輯，由你定義",
        body: "開放檢索門檻、採樣策略與生成彈性等關鍵參數調整。",
      },
      {
        title: "真正擁有，才能放心",
        body: "支援 on-premise、localhost 與全離線部署，資料留在機房。",
      },
    ],
    cta: {
      eyebrow: "GET STARTED",
      title: "想確認 Dobby AI 是否適合？",
      lede: "讓我們一起評估，如何在你的環境中安全地導入 AI。",
      primary: "預約 Demo",
      secondary: [
        { label: "了解產品", to: "/product" },
        { label: "閱讀產品指南", to: "/product-guide" },
      ],
    },
  },

  en: {
    hero: {
      eyebrow: "DOBBY AI — ON-PREMISE ENTERPRISE AI",
      titleLead: "Complex work",
      // Trailing space: unlike CJK, the Latin highlight needs a word gap.
      titleRest: "deserves ",
      highlight: "better AI",
      lede: "Controllable, traceable, and genuinely part of the team — even in environments that never touch the internet.",
      button: "Get started",
    },
    band: {
      title: "100% offline. Nothing leaves the building.",
      body: "Compute, knowledge base and conversation history all stay inside your own environment. Runs on-premise, on localhost, or fully air-gapped — unaffected by outside networks or shifting vendor policy.",
      imageAlt: "Offline operation",
    },
    darkBands: [
      {
        title: "Your Data Stays Inside Your Environment",
        body: "For businesses that cannot store sensitive data in the cloud, Dobby AI provides an AI platform that runs entirely on premises, keeping models, documents, embeddings, vector databases and conversation data inside your environment.",
      },
      {
        title: "From AI That Answers To AI That Works",
        body: "Enterprise AI needs to do more than answer questions. It needs to work with your data, follow your rules, handle real tasks, and know when to ask for human input. Dobby AI brings together the models, knowledge, tools, and oversight needed to support these workflows.",
      },
      {
        title: "Your Organization's Knowledge Should Not Leave With Your Employees",
        body: "When an experienced engineer retires or leaves, years of valuable knowledge can leave with them. Dobby AI helps capture how these experts do their work and turn that knowledge into reusable instructions, or Skills, that AI can follow. These skills can be incorporated into your business’s workflows, with human involvement when their judgement is needed.",
      },
    ],
    platform: {
      title: "One Platform. The AI Stack Stays Yours",
      body: "Dobby brings together the core components needed to build and run enterprise AI workflows within your own environment.",
      items: [
        {
          title: "Models",
          body: "Run supported language and vision models on your own infrastructure, or connect to external model providers when your deployment calls for them.",
        },
        {
          title: "RAG",
          body: "Build private knowledge bases with hybrid search, reranking, multilingual embeddings, conversation memory, and Agentic RAG.",
        },
        {
          title: "Fine-tuning",
          body: "Adapt models to your organization's terminology, output formats, behavior, and task logic.",
        },
      ],
    },
    pointsTitle: "Building a workplace where AI actually takes part",
    points: [
      {
        title: "A member of the team",
        body: "Sits in meetings, documents and project workflows so knowledge accumulates as you work.",
      },
      {
        title: "Reproducible by design",
        body: "From format recognition to structured output, every step can be inspected and understood.",
      },
      {
        title: "You define the behaviour",
        body: "Retrieval thresholds, sampling strategy and generation latitude are all yours to tune.",
      },
      {
        title: "Owning it is what makes it safe",
        body: "On-premise, localhost or fully offline — the data never leaves your server room.",
      },
    ],
    cta: {
      eyebrow: "GET STARTED",
      title: "Wondering whether Dobby AI fits?",
      lede: "Let's work out together how to bring AI into your environment safely.",
      primary: "Book a demo",
      secondary: [
        { label: "See the product", to: "/product" },
        { label: "Read the Product Guide", to: "/product-guide" },
      ],
    },
  },
};

const PRODUCT: Record<Locale, ProductContent> = {
  zh: {
    hero: {
      title: "在自有環境中建置並運行 AI Agent",
      lede: "Dobby 整合文件智慧解析、RAG（檢索增強生成）、模型微調、模型部署與 AI Agent 等功能，協助企業在自有環境中建置並部署地端 AI 解決方案。",
    },
    overview: {
      imageAlt: "Dobby 工作平台介面",
      features: [
        {
          icon: "fileText",
          title: "解析企業文件",
          body: "從 PDF、Office 文件、試算表、圖片、表格、圖表到各類示意圖，Dobby 都能協助解析並結構化其中的資訊。透過文件解析與視覺模型，將複雜的原始資料轉換成 AI 系統能夠檢索、理解並運用的資訊。",
        },
        {
          icon: "lock",
          title: "建立私有知識庫",
          body: "透過 RAG（檢索增強生成），讓 AI 模型能夠運用企業內部知識。Dobby 結合語意向量搜尋、關鍵字搜尋與重排序（Reranking），在生成回答前先找出相關資訊，提升回答的相關性。",
        },
        {
          icon: "edit",
          title: "打造符合企業需求的 AI 模型",
          body: "透過模型微調，讓模型更貼近企業的專業術語、任務邏輯、輸出格式與行為規範。Dobby 支援 LoRA 微調流程，訓練資料量則可依可用的運算與儲存資源彈性擴充。",
        },
        {
          icon: "dualChat",
          title: "建置支援複雜工作流程的 AI Agent",
          body: "透過 AI Agent 能力，讓 AI 不再只是產生單次回答，也能運用知識、工具與作業規則，協助處理更複雜的任務。Dobby Agent 提供 Agent 執行框架、文件自主查找與工具調用能力，支援更進階的 AI 工作流程。",
        },
      ],
    },
    stepsTitle: "Dobby AI 的運作流程",
    steps: [
      {
        title: "資料匯入（Ingest）",
        body: "上傳常見格式的文件與資料，包括 PDF、DOC、DOCX、TXT、CSV、HTML、PPTX、XLSX、XLS，以及常見的圖片格式。",
      },
      {
        title: "內容理解（Understand）",
        body: "透過文件解析與視覺模型，辨識並理解文字、表格、圖表、示意圖及其他視覺元素，讓複雜的文件內容也能應用於後續的 AI 工作流程。",
      },
      {
        title: "資訊檢索（Retrieve）",
        body: "Dobby 的混合式 RAG 檢索流程結合語意向量搜尋與關鍵字搜尋，再透過重排序機制，優先找出知識庫中最相關的資訊。",
      },
      {
        title: "生成回答（Generate）",
        body: "AI 模型根據檢索到的資訊，生成符合上下文的回答。對話記憶功能支援後續追問，而 Agentic RAG 則能針對更複雜的問題，採用相應的資訊檢索策略。",
      },
      {
        title: "模型調適（Adapt）",
        body: "針對支援的模型進行微調，使其更能掌握企業的專業術語、任務邏輯、行為規範與預期輸出格式。",
      },
      {
        title: "權限與稽核（Govern）",
        body: "透過權限管理與稽核紀錄，協助企業控管存取權限、掌握系統運作狀況，並提升 AI 作業的管理與監督能力。",
      },
    ],
    plansTitle: "選擇最適合您需求的方案",
    plans: [
      {
        name: "Lite",
        subtitle: "入門方案",
        description: "適合想從特定 AI 知識應用情境開始，評估與驗證 Dobby 的團隊。",
        features: [
          "支援 3 位使用者同時使用",
          "最多支援 9 個 RAG 問答工作階段",
          "雙模型驗證",
          "精細化資料處理流程",
          "模型微調",
        ],
        cta: "了解 Lite 方案",
      },
      {
        name: "Standard",
        subtitle: "企業方案",
        description: "適合希望在不同團隊中導入私有 AI 應用的企業。",
        features: [
          "包含 Lite 方案的所有功能",
          "RAG 問答工作階段不限次數",
          "權限管理",
          "客戶服務 Agent",
          "客製化整合",
        ],
        cta: "了解 Standard 方案",
      },
      {
        name: "Agent",
        subtitle: "進階方案",
        description: "適合需要 AI Agent 自主檢索資訊、運用工具並處理複雜工作流程的企業。",
        features: [
          "RAG 問答工作階段不限次數",
          "權限管理",
          "客戶服務 Agent",
          "Agent 執行框架（Agent Harness）",
          "自主文件查找",
          "工具調用能力",
        ],
        cta: "了解 Agent 方案",
      },
    ],
    faqTitle: "常見問題（FAQ）",
    faqs: [
      {
        q: "Dobby AI 是什麼？",
        a: "Dobby AI 是一套企業級地端 AI 平台，協助企業在自有環境中建置與運行 AI Agent。平台整合私有 AI 模型、RAG（檢索增強生成）、模型微調、文件智慧解析、模型服務部署、工具整合、人機協作流程與治理機制，支援企業打造各類 AI 應用。",
      },
      {
        q: "什麼是地端 AI 平台？為什麼 Dobby 採用地端部署？",
        a: "地端 AI 平台是在組織自有的基礎架構中運行 AI 模型並處理資料，而非必須將敏感資料傳送至公有雲。\n\nDobby 專為因法規遵循、資訊安全、隱私保護或資料主權等要求，而無法將資料移出自身環境的組織設計。平台支援地端部署、本機端（localhost）部署，以及完全隔離網路的部署環境（Air-gapped）。",
      },
      {
        q: "Dobby AI 適合哪些類型的組織？",
        a: "Dobby 適合擁有敏感資料、複雜作業流程，且重視系統控制與治理機制的組織。常見的應用領域包括金融、保險、製造、醫療與政府機關。",
      },
      {
        q: "Dobby 如何保護企業資料？",
        a: "Dobby 讓資料與 AI 工作負載保留在客戶自有的環境中。文件、向量嵌入（Embeddings）、向量資料庫、模型與對話資料，都能留存在組織的基礎架構內。\n\n此外，Dobby 支援權限控管與使用者層級的授權機制，讓組織能夠管理不同使用者對特定知識內容與工作流程的存取權限。",
      },
      {
        q: "Dobby RAG 是什麼？運作方式為何？",
        a: "Dobby 透過 RAG（檢索增強生成），將 AI 模型與企業內部的私有知識及持續更新的資訊串接。\n\n其檢索流程結合關鍵字搜尋、語意向量搜尋與重排序（Reranking），在生成回答前找出相關資訊。Dobby 也支援多語言向量嵌入、對話記憶與 Agentic RAG，以因應不同的資訊檢索需求。",
      },
      {
        q: "Dobby 同時支援模型微調與 RAG 嗎？",
        a: "是的。Dobby 同時支援模型微調與 RAG，兩者的用途不同，可以相互搭配。\n\n模型微調主要用於調整模型的行為、專業術語、輸出格式與任務邏輯；RAG 則用於提供持續變動的外部知識，例如企業文件、產品資訊、法規與歷史案例。\n\n兩者也可以結合使用：透過模型微調，讓 AI 更符合企業預期的行為與作業方式；再透過 RAG，提供 AI 執行任務所需的知識。",
      },
      {
        q: "Dobby 能處理 PDF、Word、試算表與圖片等文件嗎？",
        a: "可以。Dobby 支援多種文件與圖片格式，包括 PDF、DOC、DOCX、TXT、CSV、HTML、PPTX、XLSX、XLS、JPG、JPEG 與 PNG。\n\n其文件智慧解析功能可處理文字、表格、圖表、示意圖，以及其他結構化或視覺化內容。",
      },
      {
        q: "Dobby 能與現有的企業系統整合嗎？",
        a: "Dobby 的設計目標之一，是讓 AI Agent 能與企業資料、工具及工作流程整合。其 Agent 架構支援工具調用、專有資料系統整合，以及依組織需求設定的作業規則。\n\n實際整合方式仍須依據客戶現有的系統環境與應用情境評估，可在技術評估階段進一步確認。",
      },
      {
        q: "為什麼選擇 Dobby，而不是使用開源工具自行建置 AI 平台？",
        a: "開源工具可以提供建置企業 AI 系統所需的各種元件，但企業仍須自行整合、設定、維護與管理這些元件，並建立相應的治理機制。\n\nDobby 將 RAG、文件處理、模型微調、模型服務部署與切換、人機協作流程及治理功能整合在同一套地端 AI 平台中。\n\n對正在評估自行建置或採用現成平台的企業而言，除了考量個別技術元件是否可用，也應評估將這些元件整合成可長期維護、能在正式環境中穩定運作的系統，需要投入多少工程與維運資源。",
      },
      {
        q: "企業對 Dobby 擁有多少控制權？",
        a: "Dobby 的設計理念是讓企業能掌握自身的 AI 運作環境。AI 模型與資料可保留在組織的基礎架構內；平台也支援檢索與生成行為的設定、權限管理、Skills（可重複使用的工作指令），以及人工監督機制。\n\n企業也能依需求選擇支援的硬體環境，並在有需要時整合外部模型供應商。",
      },
      {
        q: "Dobby AI 可以取代員工嗎？",
        a: "Dobby 的定位並非全面取代各類工作中的人員，而是讓 AI 處理適合自動化的任務，同時在需要人類判斷的環節保留人工參與。\n\n透過人機協作（Human-in-the-loop）功能，AI Agent 可以在工作流程中暫停、請人員做出決策，再於後續繼續執行流程。",
      },
      {
        q: "Dobby Lite、Standard 與 Agent 有什麼差異？",
        a: "Dobby Lite 適合希望先驗證平台與特定 AI 知識應用情境的小型團隊，提供 RAG 問答、雙模型驗證、資料處理流程與模型微調等功能。\n\nDobby Standard 適合需要在組織內更廣泛導入 AI 的企業，除了基本功能外，也提供不限次數的 RAG 問答工作階段、優先支援服務、客製化整合與權限管理。\n\nDobby Agent 則進一步提供支援複雜工作流程的 AI Agent 能力，包括 Agent 執行框架（Agent Harness）、自主文件查找與工具調用。",
      },
    ],
    closing: { title: "想看看實際運作方式？", cta: "預約 Demo" },
  },

  en: {
    hero: {
      title: "Build and operate AI agents inside your own environment.",
      lede: "Dobby brings together document intelligence, RAG, fine-tuning, model serving, and AI agent capabilities for enterprise on-premise AI deployment.",
    },
    overview: {
      imageAlt: "The Dobby workspace",
      features: [
        {
          icon: "fileText",
          title: "Process enterprise documents",
          body: "Parse and structure information from PDFs, Office documents, spreadsheets, images, tables, charts, and diagrams. Dobby uses document and vision models to turn complex source material into information that AI systems can retrieve and work with.",
        },
        {
          icon: "lock",
          title: "Build private knowledge bases",
          body: "Connect AI models to your organization's internal knowledge through Retrieval-Augmented Generation (RAG). Dobby combines semantic vector search, keyword search, and reranking to retrieve relevant information before generating an answer.",
        },
        {
          icon: "edit",
          title: "Adapt AI to your organization",
          body: "Use fine-tuning to adapt models to your organization's terminology, task logic, output formats, and behavioral requirements. Dobby supports LoRA workflows, with unlimited training data subject to available infrastructure.",
        },
        {
          icon: "dualChat",
          title: "Build AI agents for complex workflows",
          body: "Use agentic capabilities to let AI work with knowledge, tools, and operational rules rather than only generating standalone responses. Dobby Agent provides an agent harness, autonomous document lookup, and tool use for more complex tasks.",
        },
      ],
    },
    stepsTitle: "How Dobby AI Works",
    steps: [
      {
        title: "Ingest",
        body: "Upload documents and data in commonly used formats, including PDF, DOC, DOCX, TXT, CSV, HTML, PPTX, XLSX, XLS, and common image formats.",
      },
      {
        title: "Understand",
        body: "Document and vision models interpret text, tables, charts, diagrams, and other visual elements, making complex document content available for downstream AI workflows.",
      },
      {
        title: "Retrieve",
        body: "Dobby's hybrid RAG pipeline combines semantic vector search and keyword search, then uses reranking to prioritize relevant information from your knowledge base.",
      },
      {
        title: "Generate",
        body: "AI models use retrieved information to generate context-aware responses. Conversation memory supports follow-up questions, while Agentic RAG enables retrieval strategies for more complex queries.",
      },
      {
        title: "Adapt",
        body: "Fine-tune supported models to better handle your organization's terminology, task logic, behavioral requirements, and desired output formats.",
      },
      {
        title: "Govern",
        body: "Use permissions and audit logs to support access control, operational visibility, and administrative oversight of AI activities.",
      },
    ],
    plansTitle: "Choose A Solution That Fits Your Needs",
    plans: [
      {
        name: "Lite",
        subtitle: "Entry level",
        description: "For teams validating Dobby with focused AI knowledge workflows.",
        features: [
          "3 concurrent users",
          "Up to 9 RAG Q&A sessions",
          "Dual-model verification",
          "Fine-grained data pipelines",
          "Fine-tuning",
        ],
        cta: "Explore Lite",
      },
      {
        name: "Standard",
        subtitle: "Business",
        description: "For organizations deploying private AI across teams.",
        features: [
          "Everything in Lite",
          "Unlimited RAG Q&A sessions",
          "Permission management",
          "Customer Support Agent",
          "Custom integration",
        ],
        cta: "Explore Standard",
      },
      {
        name: "Agent",
        subtitle: "Advanced",
        description: "For complex workflows that require AI agents to retrieve information and use tools.",
        features: [
          "Unlimited RAG Q&A sessions",
          "Permission management",
          "Customer Support Agent",
          "Agent harness",
          "Autonomous document lookup",
          "Tool use",
        ],
        cta: "Explore Agent",
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "What is Dobby AI?",
        a: "Dobby AI is an on-premise enterprise AI platform for building and operating AI agents within your own environment. It brings together private AI models, RAG, fine-tuning, document intelligence, model serving, tools, human-in-the-loop workflows, and governance capabilities to support enterprise AI applications.",
      },
      {
        q: "What is an on-premise AI platform, and why does Dobby run on-premise?",
        a: "An on-premise AI platform runs AI models and processes data within an organization's own infrastructure rather than requiring sensitive data to be sent to a public cloud.\n\nDobby is designed for organizations whose data cannot leave their environment because of regulatory, security, privacy, or data-sovereignty requirements. It can support on-premise, localhost, and fully air-gapped deployments.",
      },
      {
        q: "What types of organizations is Dobby AI designed for?",
        a: "Dobby is designed for organizations with sensitive data, complex operational workflows, and requirements for control and governance. Typical environments include finance, insurance, manufacturing, healthcare, and government.",
      },
      {
        q: "How does Dobby protect enterprise data?",
        a: "Dobby keeps data and AI workloads inside the customer's environment. Documents, embeddings, vector databases, models, and conversation data can remain within the organization's infrastructure.\n\nDobby also supports permission controls and per-user authorization, allowing organizations to govern who can access specific knowledge and workflows.",
      },
      {
        q: "What is Dobby RAG, and how does it work?",
        a: "Dobby uses Retrieval-Augmented Generation (RAG) to connect AI models with an organization's private and continuously changing knowledge.\n\nIts retrieval pipeline combines keyword search, semantic vector search, and reranking to identify relevant information before generating an answer. Dobby also supports multilingual embeddings, conversation memory, and Agentic RAG.",
      },
      {
        q: "Does Dobby support fine-tuning as well as RAG?",
        a: "Yes. Dobby supports both fine-tuning and RAG, but they serve different purposes.\n\nFine-tuning is used to adapt model behavior, terminology, output formats, and task logic. RAG is used to provide changing external knowledge such as company documents, product information, regulations, and historical cases.\n\nThe two can also be combined: fine-tuning establishes how the AI should behave, while RAG provides the knowledge it needs to work with.",
      },
      {
        q: "Can Dobby process documents such as PDFs, Word files, spreadsheets, and images?",
        a: "Yes. Dobby supports multiple document and image formats, including PDF, DOC, DOCX, TXT, CSV, HTML, PPTX, XLSX, XLS, JPG, JPEG, and PNG.\n\nIts document intelligence capabilities can process text, tables, charts, diagrams, and other structured or visual content.",
      },
      {
        q: "Can Dobby integrate with existing enterprise systems?",
        a: "Dobby is designed to integrate AI agents with enterprise data, tools, and workflows. Its agent architecture supports tool use, proprietary data systems, and organization-specific operational rules.\n\nIntegration requirements depend on the customer's existing environment and use case, which can be assessed as part of the technical assessment.",
      },
      {
        q: "Why use Dobby instead of building an AI platform with open-source tools?",
        a: "Open-source components can provide the building blocks for an enterprise AI system, but organizations still need to integrate, configure, maintain, and govern those components.\n\nDobby brings capabilities such as RAG, document processing, fine-tuning, model serving and switching, human-in-the-loop workflows, and governance into an integrated on-premise platform.\n\nFor organizations evaluating build versus buy, the relevant question is not only whether the individual components are available, but also how much engineering and operational work is required to turn them into a maintainable production system.",
      },
      {
        q: "How much control does an organization have over Dobby?",
        a: "Dobby is designed to give organizations control over their AI environment. AI models and data can remain within the organization's infrastructure, and the platform supports configurable retrieval and generation behavior, permission management, Skills, and human oversight.\n\nOrganizations can also choose supported hardware environments and integrate external model providers when required.",
      },
      {
        q: "Can Dobby AI replace employees?",
        a: "Dobby is not supposed to replace people across every workflow. Its approach is to let AI handle the work it can perform while keeping human judgment in the workflow when decisions require human input.\n\nDobby's human-in-the-loop capability allows an AI agent to pause, request a human decision, and resume the workflow later.",
      },
      {
        q: "What is the difference between Dobby Lite, Standard, and Agent?",
        a: "Dobby Lite is designed for smaller teams validating the platform and includes RAG Q&A, dual-model verification, data pipelines, and fine-tuning.\n\nDobby Standard is designed for broader organizational deployment, adding unlimited RAG Q&A sessions, priority support, custom integration, and permission management.\n\nDobby Agent adds agentic capabilities for more complex workflows, including an agent harness, autonomous document lookup, and tool use.",
      },
    ],
    closing: { title: "Want to see it working?", cta: "Book a Demo" },
  },
};

/**
 * Sanity first, the copy above as the fallback — same contract as content.ts.
 * A `homePage` / `productPage` document overrides section by section, so a
 * partially-filled document still renders.
 */
export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  const remote = await sanityFetch<Partial<HomeContent>>(
    homePageQuery,
    { locale },
    ["homePage"],
  );
  const seed = HOME[locale];
  if (!remote?.hero?.titleLead) return seed;

  return {
    hero: overlay(seed.hero, remote.hero),
    band: overlay(seed.band, remote.band),
    darkBands: remote.darkBands?.length ? remote.darkBands : seed.darkBands,
    platform: overlay(seed.platform, remote.platform),
    pointsTitle: remote.pointsTitle || seed.pointsTitle,
    points: remote.points?.length ? remote.points : seed.points,
    cta: overlay(seed.cta, remote.cta),
  };
}

export async function getProductContent(
  locale: Locale,
): Promise<ProductContent> {
  const remote = await sanityFetch<Partial<ProductContent>>(
    productPageQuery,
    { locale },
    ["productPage"],
  );
  const seed = PRODUCT[locale];
  if (!remote?.hero?.title) return seed;

  return {
    hero: overlay(seed.hero, remote.hero),
    overview: {
      ...overlay(seed.overview, remote.overview),
      features: remote.overview?.features?.length
        ? remote.overview.features
        : seed.overview.features,
    },
    stepsTitle: remote.stepsTitle || seed.stepsTitle,
    steps: remote.steps?.length ? remote.steps : seed.steps,
    plansTitle: remote.plansTitle || seed.plansTitle,
    plans: remote.plans?.length ? remote.plans : seed.plans,
    faqTitle: remote.faqTitle || seed.faqTitle,
    faqs: remote.faqs?.length ? remote.faqs : seed.faqs,
    closing: overlay(seed.closing, remote.closing),
  };
}
