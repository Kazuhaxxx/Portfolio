// ============================================================
// PROJECTS DATA
// ============================================================

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: "complete" | "in-progress";
  description: string;
  problem: string;
  objectives: string[];
  technologies: string[];
  features: string[];
  contributions: string[];
  results?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  imageColor: string; // accent color for placeholder visual
}

export const projects: Project[] = [
  {
    id: "sortify",
    slug: "sortify",
    title: "Sortify",
    tagline: "AI-Powered Waste Classification System",
    category: "Artificial Intelligence / Machine Learning",
    status: "complete",
    description:
      "An AI-powered image classification application developed to identify and categorise different types of recyclable waste using deep learning techniques. The system enables users to upload an image of waste material and receive an instant classification result.",
    problem:
      "Improper waste sorting remains a significant barrier to effective recycling. Many individuals are uncertain how to categorise different materials, resulting in recyclable waste being discarded incorrectly. An accessible, automated classification tool can help address this gap.",
    objectives: [
      "Develop an image classification model capable of distinguishing between common recyclable waste categories.",
      "Experiment with multiple transfer learning architectures to identify the most effective approach.",
      "Build an accessible web interface that allows users to submit images for classification.",
      "Deploy the application to a publicly accessible environment.",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "MobileNetV2",
      "VGG16",
      "InceptionV3",
      "Streamlit",
    ],
    features: [
      "Image upload and instant classification interface",
      "Support for five recyclable waste categories: Cardboard, Glass, Metal, Paper, and Plastic",
      "Transfer learning with multiple pre-trained architectures",
      "Model evaluation and comparison across training experiments",
      "Deployed as a publicly accessible Streamlit application",
    ],
    contributions: [
      "Prepared and structured the training dataset for classification.",
      "Implemented and evaluated multiple CNN architectures including MobileNetV2, VGG16, and InceptionV3.",
      "Built the classification interface using Streamlit.",
      "Conducted transfer learning experiments and compared model performance.",
      "Deployed the final application to Streamlit Cloud.",
    ],
    githubUrl: "https://github.com/Kazuhaxxx/sortifyyyy",
    liveUrl: "https://sortifyy.streamlit.app/",
    featured: true,
    imageColor: "#0ea5e9",
  },
  {
    id: "superstore-dashboard",
    slug: "superstore-dashboard",
    title: "Superstore Sales Analysis",
    tagline: "Interactive Business Intelligence Dashboard",
    category: "Business Intelligence / Data Analytics",
    status: "complete",
    description:
      "An interactive business intelligence project developed using Power BI to analyse retail sales performance across products, regions, and customer segments. The dashboard enables business stakeholders to explore sales trends and identify opportunities for improvement.",
    problem:
      "Raw retail transaction data contains valuable business insights that are difficult to identify without structured visualisation. Decision-makers require an accessible, interactive view of sales performance to support data-driven decisions.",
    objectives: [
      "Transform raw retail sales data into a structured analytical model.",
      "Develop interactive visualisations for sales performance, product analysis, and regional trends.",
      "Enable stakeholders to explore data across multiple dimensions.",
      "Apply DAX measures to derive meaningful business metrics.",
    ],
    technologies: ["Power BI", "DAX", "Power Query", "Microsoft Excel"],
    features: [
      "Sales performance overview with key KPIs",
      "Revenue trend analysis across time periods",
      "Product and category-level performance breakdown",
      "Regional and geographic sales comparisons",
      "Customer segment insights",
      "Interactive filtering and drill-down capabilities",
    ],
    contributions: [
      "Cleaned and transformed raw data using Power Query.",
      "Designed the data model and established relationships between tables.",
      "Developed DAX measures for key business metrics.",
      "Designed and built the interactive dashboard layout.",
      "Applied consistent visual formatting and clear labelling throughout.",
    ],
    featured: true,
    imageColor: "#f59e0b",
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    title: "Workflow Automation Solutions",
    tagline: "Process Automation for Operational Efficiency",
    category: "Process Automation",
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
    featured: true,
    imageColor: "#10b981",
  },
  {
    id: "customer-management",
    slug: "customer-management",
    title: "Customer Management Web Application",
    tagline: "Cloud-Based Contract Information Platform",
    category: "Full-Stack Development / Cloud",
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
    featured: true,
    imageColor: "#8b5cf6",
  },
];
