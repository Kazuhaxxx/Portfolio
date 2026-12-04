// ============================================================
// PROJECTS DATA
// ============================================================

export type ProjectFilterCategory =
  | "AI & Machine Learning"
  | "Business Intelligence"
  | "Automation & Cloud";

export interface DashboardPage {
  id: string;
  title: string;
  image: string;
  width: number;
  height: number;
  summary: string;
  highlights: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ArchitectureStep {
  stage: string;
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  filterCategory: ProjectFilterCategory;
  status: "complete" | "in-progress";
  description: string;
  problem: string;
  solution?: string;
  objectives: string[];
  technologies: string[];
  features: string[];
  contributions: string[];
  implementationDetails?: string[];
  architectureSteps?: ArchitectureStep[];
  metrics?: ProjectMetric[];
  results?: string[];
  // BI Showcase fields
  showcaseType?: "bi-dashboard";
  dashboardPages?: DashboardPage[];
  businessQuestions?: string[];
  insights?: string[];
  datasetNote?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  imageColor: string; // accent color for visual schematic
}

export const projects: Project[] = [
  {
    id: "knowbase-ai",
    slug: "knowbase-ai",
    title: "KnowBase AI",
    tagline: "AI-Powered Internal IT Helpdesk Knowledge Assistant",
    category: "AI Application Development / RAG Engineering",
    filterCategory: "AI & Machine Learning",
    status: "complete",
    description:
      "An AI-powered internal IT helpdesk knowledge assistant built with Hybrid Retrieval-Augmented Generation (RAG) to retrieve authorized internal documentation and generate grounded, citation-backed answers to IT and operational questions.",
    problem:
      "Internal IT teams and employees often struggle to locate accurate answers across scattered PDFs, Word documents, SOPs, and troubleshooting manuals. Standard keyword search misses paraphrased questions, while pure vector search frequently fails on exact technical identifiers such as error codes (e.g., VPN-403, 0x8004de40), hostnames, and CLI flags—and standard LLM chatbots risk hallucinating unsupported steps or exposing restricted documents.",
    solution:
      "KnowBase AI centralises organizational documentation into scoped Knowledge Collections and enforces a multi-stage Hybrid RAG pipeline. Every query passes through server-side Role-Based Access Control (RBAC) before combining dense semantic search (pgvector) and sparse lexical retrieval (BM25Plus) via Reciprocal Rank Fusion, followed by Cross-Encoder reranking, deterministic evidence sufficiency checks, and verifiable inline citations.",
    objectives: [
      "Build an end-to-end RAG knowledge assistant capable of answering IT troubleshooting and policy questions strictly from authorized internal documents.",
      "Combine dense semantic embeddings with sparse BM25 keyword matching and Cross-Encoder reranking to handle both natural-language queries and exact error codes.",
      "Enforce server-side Role-Based Access Control (RBAC) inside database retrieval queries before context assembly.",
      "Eliminate fabricated references through deterministic evidence sufficiency checks and post-generation citation validation.",
      "Support both local on-premise LLM inference (Ollama) and optional cloud inference (Google Gemini).",
    ],
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL 16",
      "pgvector",
      "Hybrid RAG Retrieval",
      "CrossEncoder Reranking",
      "Sentence Transformers",
      "BM25Plus",
      "Ollama",
      "Google Gemini",
      "Docker",
    ],
    architectureSteps: [
      {
        stage: "01",
        title: "Ingestion & Chunking",
        detail:
          "Extracts PDF (PyMuPDF), DOCX (python-docx), Markdown, and TXT files with heading/page metadata, SHA-256 deduplication, and 384d all-MiniLM-L6-v2 embeddings stored in PostgreSQL 16 + pgvector.",
      },
      {
        stage: "02",
        title: "RBAC-Scoped Hybrid Retrieval",
        detail:
          "Filters allowed document classifications in SQL before executing pgvector cosine search and custom-tokenized BM25Plus lexical search, merged via Reciprocal Rank Fusion (k=60).",
      },
      {
        stage: "03",
        title: "Cross-Encoder Reranking",
        detail:
          "Re-scores top candidate passages jointly with ms-marco-MiniLM-L-6-v2 for fine-grained query-to-passage relevance, falling back gracefully to RRF ranking when unavailable.",
      },
      {
        stage: "04",
        title: "Evidence Guard & Grounded Streaming",
        detail:
          "Evaluates retrieval scores and query-term coverage before prompting; wraps passages in XML delimiters against prompt injection, streams via SSE, and validates every inline [Source N] citation.",
      },
    ],
    features: [
      "ChatGPT-style conversational interface with collapsible chat history, search, Markdown code/table rendering, and Server-Sent Events (SSE) streaming",
      "Hybrid RAG pipeline combining pgvector cosine similarity, BM25Plus lexical search, Reciprocal Rank Fusion (RRF), and CrossEncoder (ms-marco-MiniLM-L-6-v2) reranking",
      "Interactive Source Passage Inspector drawer displaying document title, page reference, relevance score, and verbatim excerpt for each citation",
      "Knowledge Collections & Explorer supporting multi-file upload, SHA-256 deduplication, version replacement, and collection-scoped chat",
      "Server-side RBAC mapping employee, it_staff, and admin roles to document classifications (public, employee, it_only, restricted)",
      "Pre-generation evidence sufficiency guard and prompt-injection XML framing (<retrieved_document>)",
      "Dual AI execution modes supporting local Ollama models (e.g., qwen2.5) and optional Google Gemini cloud inference",
      "Admin telemetry dashboard and 60-question quantitative RAG evaluation benchmark",
    ],
    implementationDetails: [
      "Backend structured with FastAPI, Pydantic v2, SQLAlchemy 2.0, and Alembic migrations using PostgreSQL 16 with pgvector HNSW indexing (and SQLite offline fallback).",
      "Authentication implemented with Argon2id password hashing (argon2-cffi), signed HS256 JWT bearer tokens, and slowapi endpoint rate limiting.",
      "Custom BM25Plus tokenizer preserves hyphenated error codes, hex identifiers, hostnames, and CLI flags that standard vector models often blur.",
      "In-flight citation validator cross-checks generated [Source N] badges against actual prompt chunks and strips any ungrounded indices.",
      "Containerised multi-service setup with Docker Compose for PostgreSQL/pgvector, FastAPI backend, Next.js 15 frontend, and optional Ollama profile.",
    ],
    contributions: [
      "Architected and built the full-stack application across the Next.js 15 / React 19 frontend and Python / FastAPI backend.",
      "Designed and implemented the structure-aware document ingestion pipeline and Hybrid RAG retrieval engine (pgvector + BM25Plus + RRF + CrossEncoder reranking).",
      "Implemented server-side RBAC enforcement, Argon2id + JWT authentication, prompt-injection safeguards, and the evidence sufficiency & citation validation pipeline.",
      "Built the Knowledge Explorer, Source Citation Drawer, and Admin Analytics & Evaluation interfaces.",
      "Constructed a 60-question IT support ground-truth benchmark and automated pytest suite to quantitatively evaluate retrieval configurations.",
    ],
    metrics: [
      { label: "Recall@5", value: "1.0000", note: "Hybrid + CrossEncoder (60 queries)" },
      { label: "Mean Reciprocal Rank", value: "1.0000", note: "Ground-truth ranked #1" },
      { label: "Context Relevance", value: "1.0000", note: "Expected technical terms covered" },
      { label: "Embedding Dim", value: "384d", note: "all-MiniLM-L6-v2 + pgvector" },
    ],
    results: [
      "Evaluated deterministically across a 60-question IT support benchmark (10 categories including Out-of-Scope abstention probes) using run_evaluation.py.",
      "Hybrid retrieval with Cross-Encoder reranking achieved 1.0000 Recall@5, 1.0000 MRR, and 1.0000 Context Relevance, restoring 1.0000 accuracy on out-of-scope abstention.",
      "Verified with an automated backend unit and integration test suite (pytest) alongside frontend TypeScript and ESLint checks.",
    ],
    githubUrl: "https://github.com/Kazuhaxxx/KnowBase-AI",
    featured: true,
    imageColor: "#06b6d4",
  },
  {
    id: "superstore-dashboard",
    slug: "superstore-dashboard",
    title: "Superstore Sales Analysis – Power BI Dashboard",
    tagline: "Four-Page Business Intelligence & Retail Analytics Case Study",
    category: "Business Intelligence / Data Analytics",
    filterCategory: "Business Intelligence",
    status: "complete",
    showcaseType: "bi-dashboard",
    description:
      "An end-to-end Microsoft Power BI business intelligence project transforming raw Superstore transactional records (2015–2018) into a four-page interactive analytical dashboard covering executive KPIs, product performance, customer insights, and geographic shipping operations.",
    problem:
      "Raw retail sales CSV records make it difficult for stakeholders to spot revenue trends, compare product sub-categories, identify high-value customer segments, or evaluate fulfillment turnaround times. Decision-makers need an interactive, multi-page reporting interface to explore performance across time, categories, customers, and geography.",
    solution:
      "Using Power Query for data cleaning and DAX for analytical measures, I structured the 18-column Superstore Sales Forecasting dataset into a four-page Power BI report—progressing from high-level Executive Overview KPIs down to Product Performance, Customer Insights, and Geographic & Shipping Analysis.",
    datasetNote:
      "Built on the Kaggle Superstore Sales Forecasting dataset (train.csv, 18 columns covering Order/Ship Dates, Ship Mode, Customer, Segment, City, State, Region, Category, Sub-Category, Product Name, and Sales from Jan 2015 to Dec 2018). Because the source schema excludes Profit, Discount, and Quantity, all KPIs and visuals focus strictly on verifiable sales revenue, order volume, customer frequency, and shipping duration.",
    objectives: [
      "Clean, profile, and model raw transactional CSV data using Power Query into a structured Power BI reporting model.",
      "Write reusable DAX measures for Total Sales, Total Orders, Unique Customers, Average Order Value, Customer Order Frequency, and Average Days to Ship.",
      "Design four purpose-built report pages covering Executive Overview, Product Performance, Customer Insights, and Geographic & Shipping Analysis.",
      "Enable interactive cross-filtering across date ranges, regions, categories, and sub-categories with clear visual hierarchy.",
    ],
    technologies: [
      "Microsoft Power BI",
      "Power Query",
      "DAX",
      "Data Visualization",
      "Business Intelligence",
    ],
    businessQuestions: [
      "How have total sales and order volumes evolved from 2015 to 2018 across categories, regions, and customer segments?",
      "Which product categories, sub-categories, and individual SKUs contribute the largest share of revenue?",
      "Who are the highest-revenue customers, and how do order frequency and average order value differ by segment?",
      "Which states, cities, and shipping modes drive order volume, and what is the average fulfillment duration per ship mode?",
    ],
    insights: [
      "Generated $2.26M in total sales across 4,922 orders and 793 unique customers ($459.48 average order value) over 2015–2018.",
      "Consumer is the largest customer segment at $1.15M (50.76% of sales), followed by Corporate ($0.69M / 30.44%) and Home Office ($0.42M / 18.79%), while Home Office leads in average order value ($475.37).",
      "Technology leads category revenue ($0.83M) ahead of Furniture ($0.73M) and Office Supplies ($0.71M); Phones ($327.78K) and Chairs ($322.82K) are the top sub-categories, with the Canon imageCLASS 2200 Advanced Copier as the #1 product ($62K).",
      "West ($0.71M) and East ($0.67M) outperform Central ($0.49M) and South ($0.39M), led by New York City ($252.46K) and Los Angeles ($173.42K) across 49 states and 529 cities.",
      "Orders average 3.96 days to ship overall, ranging from 0.0 days for Same Day (261 orders) to 2.2 days (First Class), 3.2 days (Second Class), and 5.0 days (Standard Class, 2,945 orders).",
    ],
    dashboardPages: [
      {
        id: "executive-overview",
        title: "1. Executive Overview",
        image: "/images/projects/superstore/01-executive-overview.png",
        width: 1373,
        height: 770,
        summary:
          "Top-level revenue tracking with interactive Order Date, Region, and Category slicers alongside core KPI cards, daily sales trend, category/region bars, and segment split.",
        highlights: [
          "$2.26M Total Sales across 4,922 Orders & 793 Unique Customers",
          "Average Order Value of $459.48 with daily Sales Trend Over Time",
          "Category split: Technology ($0.83M), Furniture ($0.73M), Office Supplies ($0.71M)",
          "Segment share: Consumer (50.76%), Corporate (30.44%), Home Office (18.79%)",
        ],
      },
      {
        id: "product-performance",
        title: "2. Product Performance",
        image: "/images/projects/superstore/02-product-performance.png",
        width: 1371,
        height: 765,
        summary:
          "Category and sub-category revenue deep dive featuring monthly demand curves, a hierarchical Category/Sub-Category treemap, top 10 products, and full sub-category rankings.",
        highlights: [
          "1,861 Products Sold; Top Category: Technology; Top Sub-Category: Phones ($327.78K)",
          "Top-selling product: Canon imageCLASS 2200 Advanced Copier ($62K)",
          "Monthly Sales by Category Over Time tracking seasonal demand peaks",
          "Sub-category breakdown from Phones ($327.78K) and Chairs ($322.82K) to Envelopes ($16.13K)",
        ],
      },
      {
        id: "customer-insights",
        title: "3. Customer Insights",
        image: "/images/projects/superstore/03-customer-insights.png",
        width: 1375,
        height: 756,
        summary:
          "Customer-level purchasing behaviour combining order frequency scatter analysis, top 10 revenue contributors, segment AOV comparison, and a detailed customer ledger.",
        highlights: [
          "6.21 Average Orders per Customer and $2,851.87 Average Customer Sales",
          "Top Customer: Sean Miller ($25K), followed by Tamara Chand ($19K)",
          "Customer Sales vs. Order Count scatter plot highlighting high-value repeat buyers",
          "AOV by Segment: Home Office ($475.37), Corporate ($461.77), Consumer ($452.53)",
        ],
      },
      {
        id: "geographic-shipping",
        title: "4. Geographic & Shipping Analysis",
        image: "/images/projects/superstore/04-geographic-shipping.png",
        width: 1371,
        height: 767,
        summary:
          "Regional and logistics operational view combining a state-level Azure Map, top 10 cities by sales, order volume by ship mode, and average shipping duration.",
        highlights: [
          "Coverage across 49 States and 529 Cities; #1 City: New York City ($252.46K)",
          "3.96 Average Days to Ship across all orders with 261 Same-Day orders",
          "Order volume by Ship Mode: Standard Class (2,945), Second (944), First (772), Same Day (261)",
          "Average shipping duration: Same Day (0.0d), First (2.2d), Second (3.2d), Standard (5.0d)",
        ],
      },
    ],
    features: [
      "Four-page analytical report: Executive Overview, Product Performance, Customer Insights, and Geographic & Shipping Analysis",
      "Dynamic interactive slicers for Order Date range, Region, Category, and Sub-Category",
      "DAX-driven KPI cards tracking Total Sales ($2.26M), Total Orders (4,922), Unique Customers (793), AOV ($459.48), and Average Days to Ship (3.96)",
      "Multi-visual storytelling: time-series trends, treemaps, scatter plots, Azure Maps, ranked bar charts, and detailed customer tables",
      "Clean Power Query data preparation and consistent executive visual layout across all report pages",
    ],
    contributions: [
      "Cleaned, profiled, and prepared the 18-column Superstore transactional dataset in Power Query.",
      "Authored DAX measures for sales revenue, order frequency, average order value, customer spend, and shipping duration metrics.",
      "Designed and structured the four-page Power BI dashboard with consistent typography, colour coding, and interactive slicers.",
      "Verified metric alignment across all visual layers and documented dataset scope and constraints transparently in GitHub.",
    ],
    metrics: [
      { label: "Total Sales", value: "$2.26M", note: "2015–2018 Superstore dataset" },
      { label: "Total Orders", value: "4,922", note: "793 unique customers" },
      { label: "Avg Order Value", value: "$459.48", note: "6.21 avg orders/customer" },
      { label: "Avg Days to Ship", value: "3.96d", note: "Across 49 states & 529 cities" },
    ],
    githubUrl: "https://github.com/Kazuhaxxx/Superstore-Sales-Analysis-Power-BI-Dashboard",
    featured: true,
    imageColor: "#f59e0b",
  },
  {
    id: "covid-tourism-dashboard",
    slug: "covid-tourism-dashboard",
    title: "COVID-19 Effects on Tourism Analysis – Power BI Dashboard",
    tagline: "Five-Page Malaysia Tourism Impact & Recovery BI Case Study (2019–2023)",
    category: "Business Intelligence / Data Analytics",
    filterCategory: "Business Intelligence",
    status: "complete",
    showcaseType: "bi-dashboard",
    description:
      "An interactive five-page Microsoft Power BI report (Tourism Insights Dashboard) analyzing how COVID-19 border closures, movement restrictions, and reopening phases affected Malaysia's tourism industry across 2019–2023—covering tourist arrivals, RM expenditure components, domestic vs. foreign hotel occupancy, and transport points of entry.",
    problem:
      "Evaluating the full impact of the COVID-19 pandemic and subsequent recovery on Malaysia's tourism sector requires connecting disparate datasets across monthly arrivals, source countries, expenditure categories, state-level hotel occupancy, and border checkpoints. Static spreadsheets obscure structural shifts—such as domestic hotel resilience vs. international arrival collapse.",
    solution:
      "Modeled six Excel source tables in Power BI using Power Query and custom DAX measures (including Recovery Categories, YoY variance vs. the 2021 trough, and gateway comparisons) into a unified five-page interactive report with policy milestone annotations and year/transport slicers.",
    datasetNote:
      "Built on a 6-sheet Malaysia tourism workbook (Data/data.xlsx) covering 2019–2023 (with historical country-month arrival records back to 2014) across 46 source countries, 12 expenditure components (RM Millions), 16 Malaysian states/territories for hotel guests, and 33 points of entry across AIR, LAND, RAIL, and SEA.",
    objectives: [
      "Consolidate six multi-granularity tourism datasets (arrivals, expenditure, accommodation, and entry points) into a clean Power BI semantic model.",
      "Author DAX measures tracking pre-COVID vs. post-COVID recovery percentages, 2021 trough variances, peak arrival periods, and gateway shares (KLIA vs. BSI).",
      "Design five purpose-built report pages with unified navigation, 2019–2023 year slicing, and policy timeline annotations (MCO, CMCO, NRP, Border Reopening).",
      "Compare international arrival recovery against domestic vs. foreign hotel guest demand across all 16 states and federal territories.",
    ],
    technologies: [
      "Microsoft Power BI",
      "Power Query",
      "DAX",
      "Microsoft Excel",
      "Data Visualization",
      "Business Intelligence",
    ],
    businessQuestions: [
      "How severely did 2020–2021 lockdowns impact international tourist arrivals and expenditure in Malaysia, and how far did each recover by 2023?",
      "Which source countries and seasonal months drive Malaysia's inbound tourist volume?",
      "How did spending across the 12 expenditure components (Shopping, Accommodation, F&B, Airfare) shift between pre- and post-COVID periods?",
      "Did domestic hotel demand offset the collapse in foreign hotel guests across Malaysian states, and how did recovery differ across AIR vs. LAND checkpoints (KLIA vs. Tambak Johor BSI)?",
    ],
    insights: [
      "International arrivals fell 99.5% from 26.10M (2019) to 134.7K (2021) during lockdowns, then rebounded to 20.14M in 2023 (77.2% of 2019 levels), led by Singapore, Indonesia, and Thailand.",
      "Tourism expenditure dropped from RM 86,143.4M (2019) to RM 238.7M (2021) before recovering to RM 71,308.5M (82.8% of 2019) in 2023, with Shopping as the #1 spending component ahead of Accommodation and F&B.",
      "Hotel demand recovered faster than international arrivals due to domestic tourism resilience, surging to 93.26M total hotel guests in 2023 (116.7% of the 79.93M 2019 baseline).",
      "LAND emerged as the top overall entry channel (11.2M vs. 7.4M AIR in 2023), driven by cross-border movement through Tambak Johor (BSI) alongside KLIA and KLIA 2.",
    ],
    dashboardPages: [
      {
        id: "home-overview",
        title: "1. Home Overview",
        image: "/images/projects/covid-tourism/01-home-overview.png",
        width: 1545,
        height: 855,
        summary:
          "Executive overview with 2019–2023 year selector, KPI cards (Tourist Arrival, Total Expenditure, Total Hotel Guest, Top Entry Point), sector recovery radar chart, monthly trend, entry-type donut, and state hotel guest area chart.",
        highlights: [
          "2023 snapshot: 20.14M Tourist Arrivals, RM 71,308.5M Expenditure, 93.26M Hotel Guests, Top Entry Type: LAND",
          "Tourism Recovery by Sector radar chart comparing Pre-COVID % vs. Post-COVID % across Arrivals, Expenditure, and Accommodations",
          "Entry mode breakdown in 2023: LAND (11.2M), AIR (7.4M), SEA (1.1M), RAIL (0.4M)",
          "State-level hotel guest distribution led by Kuala Lumpur, Selangor, and Pahang",
        ],
      },
      {
        id: "tourist-arrival",
        title: "2. Tourist Arrival Analysis",
        image: "/images/projects/covid-tourism/02-tourist-arrival.png",
        width: 1532,
        height: 857,
        summary:
          "Arrival volume deep dive featuring policy milestone timeline (First MCO, CMCO, NRP, International Border Reopening), yearly variance against 2021, monthly seasonality, and Top 10 source country treemap.",
        highlights: [
          "60.78M cumulative arrivals (2019–2023); Peak Year: 2019 (26.10M); Peak Month: December",
          "Annotated timeline marking First MCO (3/18/2020), CMCO (5/4/2020), NRP (6/1/2021), NRP Phase 4 (1/3/2022), and Int. Border Reopen (4/1/2022)",
          "99.5% drop from 26.10M (2019) to 134.7K (2021), recovering to 10.07M (2022) and 20.14M (2023)",
          "Top contributing source markets treemap led by Singapore, Indonesia, Thailand, and China",
        ],
      },
      {
        id: "expenditure-analysis",
        title: "3. Expenditure Analysis",
        image: "/images/projects/covid-tourism/03-expenditure-analysis.png",
        width: 1542,
        height: 852,
        summary:
          "Tourist spending analysis across 12 expenditure components (RM Millions), tracking the 2019–2023 curve across Pre-COVID, During-COVID, and Post-COVID phases.",
        highlights: [
          "Expenditure fell from RM 86,143.4M (2019) to RM 238.7M (2021) and rebounded to RM 71,308.5M in 2023 (82.8% of 2019)",
          "Top Expenditure Component: Shopping, followed by Accommodation, F&B, International Airlines (Local), and Local Transport",
          "Full 12-component breakdown including Medical, Organized Tour, Entertainment, Domestic Airfare, Fuel, Others, and Sports",
        ],
      },
      {
        id: "accommodation-analysis",
        title: "4. Accommodation Analysis",
        image: "/images/projects/covid-tourism/04-accommodation-analysis.png",
        width: 1535,
        height: 856,
        summary:
          "Hotel guest recovery analysis comparing Domestic vs. Foreigner guests across 16 Malaysian states and federal territories from 2019 to 2023.",
        highlights: [
          "Total hotel guests reached 93.26M in 2023—surpassing the 79.93M pre-COVID 2019 level (116.7%)",
          "Stacked trend and donut split revealing domestic hotel occupancy resilience throughout 2020–2023",
          "State-by-state Domestic vs. Foreigner comparison across all 16 states and federal territories",
        ],
      },
      {
        id: "transport-entry-point",
        title: "5. Transport & Entry Point",
        image: "/images/projects/covid-tourism/05-transport-entry-point.png",
        width: 1536,
        height: 848,
        summary:
          "Gateway and border-channel analytics comparing 33 entry checkpoints, KLIA vs. Tambak Johor (BSI) arrival share, Pre- vs. Post-COVID transport recovery rates, and interactive AIR/LAND/RAIL/SEA slicers.",
        highlights: [
          "Tracks 33 points of entry across 12 state groupings with interactive AIR, LAND, RAIL, and SEA button slicers",
          "Dedicated KLIA vs. BSI comparison and KLIA 1 vs. KLIA 2 percentage difference measures",
          "Pre-COVID vs. Post-COVID Transport Recovery Rate comparison and top entry-point states treemap",
        ],
      },
    ],
    features: [
      "Five-page interactive Power BI report: Home, Tourist Arrival Analysis, Expenditure Analysis, Accommodation Analysis, and Transport & Entry Point",
      "Unified dark-and-light executive navigation bar with 2019–2023 year toggles and transport-mode slicers (AIR, LAND, RAIL, SEA)",
      "Custom Radar Chart comparing Pre-COVID vs. Post-COVID sector recovery across Arrivals, Expenditure, and Accommodations",
      "Policy-annotated arrival timeline highlighting MCO, CMCO, National Recovery Plan, and Border Reopening dates",
      "Custom DAX semantic model covering recovery rates, 2021 trough variances, peak periods, and KLIA vs. BSI gateway benchmarks",
    ],
    contributions: [
      "Cleaned and modeled six multi-sheet Excel tourism datasets in Power Query and documented the full schema in docs/data-dictionary.md.",
      "Built the calculated Recovery Categories table and custom DAX measures for YoY trough variance, sector recovery rates, and KLIA/BSI gateway comparisons.",
      "Designed the five-page report layout with consistent iconography, custom Radar Chart visual, policy milestone markers, and cross-page navigation.",
      "Published the .pbix report, source dataset, and data dictionary transparently on GitHub.",
    ],
    metrics: [
      { label: "2023 Arrivals", value: "20.14M", note: "77.2% of 2019 (26.10M)" },
      { label: "2023 Expenditure", value: "RM 71.31B", note: "82.8% of 2019 (RM 86.14B)" },
      { label: "2023 Hotel Guests", value: "93.26M", note: "116.7% of 2019 baseline" },
      { label: "Scope", value: "5 Pages", note: "46 countries · 33 entry points" },
    ],
    githubUrl:
      "https://github.com/Kazuhaxxx/Covid-Effects-On-Tourism-Analysis-Power-BI-Dashboard",
    featured: true,
    imageColor: "#0ea5e9",
  },
  {
    id: "sortify",
    slug: "sortify",
    title: "Sortify – AI-Powered Waste Classification System",
    tagline: "Browser-Based Deep Learning Waste Classifier with TensorFlow.js",
    category: "AI & Machine Learning",
    filterCategory: "AI & Machine Learning",
    status: "complete",
    description:
      "An AI-powered waste classification application built with MobileNetV2 transfer learning to classify recyclable waste into five categories and provide Malaysian recycling bin guidance. Deployed on GitHub Pages using a quantized TensorFlow.js model running entirely in the browser, alongside a Python/Streamlit version.",
    problem:
      "Low public participation and uncertainty around waste separation-at-source lead to recyclable materials being discarded into general waste streams. An accessible, instant visual classification tool with clear bin-colour guidance helps households separate recyclables accurately.",
    solution:
      "Trained a MobileNetV2 transfer-learning CNN on 7,777 labeled waste images across five recyclable classes, then exported the trained Keras model to a float16-quantized TensorFlow.js Graph Model so anyone can classify images, video files, or live webcam feeds directly in the browser on GitHub Pages with zero backend latency.",
    objectives: [
      "Train and benchmark CNN transfer-learning architectures (MobileNetV2, VGG16, InceptionV3) across five core recyclable waste categories.",
      "Export the best-performing MobileNetV2 model to a lightweight TensorFlow.js graph model for zero-server browser inference on GitHub Pages.",
      "Support image upload, video file analysis, and real-time webcam classification with configurable confidence thresholding.",
      "Deliver actionable disposal guidance aligned with Malaysia's Blue, Brown, and Orange recycling bin standards and UN SDG 12.",
    ],
    technologies: [
      "TensorFlow.js",
      "TensorFlow",
      "Keras",
      "MobileNetV2",
      "CNN",
      "Python",
      "JavaScript",
      "HTML5 / CSS3",
      "Streamlit",
      "GitHub Pages",
    ],
    features: [
      "100% client-side TensorFlow.js (float16 quantized graph model) inference deployed statically on GitHub Pages",
      "Four interactive modes: About (architecture & metrics), Image Upload (JPG, PNG, WebP), Video File Upload (MP4, MOV, WebM), and Real-time Webcam Detection",
      "Five recyclable waste classes: Cardboard, Glass, Metal, Paper, and Plastic with full per-class probability bars",
      "Adjustable Confidence Threshold slider (default 0.60) flagging ambiguous predictions as Uncertain/Unknown",
      "Malaysian recycling bin disposal guidance: Blue Bin (Cardboard, Paper), Brown Bin (Glass), and Orange Bin (Plastic, Metal)",
      "Companion Python / Streamlit application (main.py) powered by the full MobileNetV2 Keras weights and OpenCV/streamlit-webrtc",
    ],
    implementationDetails: [
      "Dataset of 7,777 Kaggle images resized to 224×224 RGB ([0, 1] normalized) and split 70:20:10 (train/validation/test).",
      "Trained MobileNetV2 with learning rate 0.0002, batch size 32, and early stopping (patience 4) after benchmarking against VGG16 and InceptionV3.",
      "Browser pipeline uses an offscreen HTML5 Canvas for 224×224 preprocessing, WebGL/CPU shader warmup on load, and tf.tidy() memory management.",
      "Real-time video and webcam modes run throttled frame classification loops with live on-frame prediction overlays.",
    ],
    contributions: [
      "Prepared and structured the 7,777-image multi-class dataset and conducted transfer-learning experiments comparing MobileNetV2, VGG16, and InceptionV3.",
      "Trained and evaluated the final MobileNetV2 classifier achieving 92.61% testing accuracy and 0.94 average F1-score.",
      "Converted the Keras model into a float16-quantized TensorFlow.js Graph Model and built the static HTML/CSS/JavaScript web frontend for GitHub Pages.",
      "Developed the companion Streamlit + OpenCV application supporting image, video file, and real-time WebRTC classification.",
    ],
    metrics: [
      { label: "Testing Accuracy", value: "92.61%", note: "MobileNetV2 (70:20:10 split)" },
      { label: "Average F1-Score", value: "0.94", note: "Across 5 waste categories" },
      { label: "Lowest Test Loss", value: "0.2395", note: "Early stopping patience 4" },
      { label: "Dataset Size", value: "7,777", note: "224×224 RGB images" },
    ],
    results: [
      "Achieved 92.61% testing accuracy, 0.2395 lowest test loss, and 0.94 average F1-score using MobileNetV2 transfer learning.",
      "Successfully deployed as a serverless, client-side TensorFlow.js web application on GitHub Pages with real-time image, video, and webcam classification.",
    ],
    githubUrl: "https://github.com/Kazuhaxxx/Sortify",
    liveUrl: "https://kazuhaxxx.github.io/Sortify/",
    featured: true,
    imageColor: "#10b981",
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    title: "Workflow Automation Solutions",
    tagline: "Process Automation for Operational Efficiency",
    category: "Process Automation",
    filterCategory: "Automation & Cloud",
    status: "complete",
    description:
      "A collection of workflow automation solutions developed to reduce repetitive manual processes and improve operational efficiency. These solutions were built using Microsoft Power Automate, Power Query, and Node.js with Playwright, addressing common business automation requirements.",
    problem:
      "Repetitive manual tasks — such as data processing, report generation, and email notifications — consume significant time and are prone to human error. Automating these processes enables teams to focus on higher-value work.",
    objectives: [
      "Identify and automate high-frequency repetitive business processes.",
      "Reduce manual effort in data processing and reporting workflows.",
      "Improve reliability and consistency of business operations.",
      "Build reusable automation components that can be adapted for different use cases.",
    ],
    technologies: [
      "Microsoft Power Automate",
      "Power Query",
      "Microsoft Excel",
      "Node.js",
      "Playwright",
    ],
    features: [
      "Automated data extraction and processing pipelines",
      "Scheduled and trigger-based email notification workflows",
      "Automated document generation from structured data",
      "Web data extraction using browser automation",
      "Excel data transformation and reporting automation",
    ],
    contributions: [
      "Designed and implemented automation workflows in Power Automate.",
      "Built Power Query transformations for automated data processing.",
      "Developed Node.js scripts with Playwright for browser-based data extraction.",
      "Tested and validated automation workflows in a business environment.",
      "Documented automation processes for maintainability.",
    ],
    featured: false,
    imageColor: "#10b981",
  },
  {
    id: "customer-management",
    slug: "customer-management",
    title: "Customer Management Web Application",
    tagline: "Cloud-Based Contract Information Platform",
    category: "Full-Stack Development / Cloud",
    filterCategory: "Automation & Cloud",
    status: "complete",
    description:
      "A cloud-based web application developed to provide authorised users with structured access to customer contract information. The application incorporates enterprise-grade authentication, cloud database integration, and was deployed on a managed cloud platform.",
    problem:
      "Accessing customer contract information across a large enterprise requires a secure, role-appropriate interface that integrates with existing identity management systems. Manual or unstructured access methods are time-consuming and difficult to audit.",
    objectives: [
      "Build a web interface for authorised access to customer contract data.",
      "Integrate enterprise authentication using Firebase and Azure AD B2C.",
      "Store and retrieve data reliably using Firestore.",
      "Deploy the application to a scalable cloud environment.",
      "Support user acceptance testing and post-deployment improvements.",
    ],
    technologies: [
      "Firebase Authentication",
      "Azure AD B2C",
      "Firestore",
      "Google Cloud Run",
      "JavaScript",
      "GitHub",
    ],
    features: [
      "Secure authentication via Firebase and Azure AD B2C integration",
      "Role-based access control for authorised users",
      "Customer contract data retrieval from Firestore",
      "Cloud-deployed application hosted on Google Cloud Run",
      "Version-controlled codebase with GitHub",
    ],
    contributions: [
      "Developed front-end application components.",
      "Integrated Firebase Authentication and Azure AD B2C for user authentication.",
      "Configured Firestore for data storage and retrieval.",
      "Supported deployment configuration for Google Cloud Run.",
      "Participated in user acceptance testing and addressed identified issues.",
    ],
    featured: false,
    imageColor: "#8b5cf6",
  },
];
