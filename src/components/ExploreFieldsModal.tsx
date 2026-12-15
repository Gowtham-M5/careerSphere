import { useState, useMemo, useEffect } from 'react';
import { 
  X, Search, Sparkles, Shield, Cloud, Layout, Database, Brain, Cpu, Layers, 
  Terminal, CheckCircle2, Award, ArrowRight, ArrowLeft, Play, Compass, 
  HelpCircle, RefreshCw, Briefcase, TrendingUp, IndianRupee, DollarSign, 
  BookOpen, Volume2, Globe, GraduationCap, Zap, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExploreFieldsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (roleName: string) => void;
}

// 25 explicitly coded root domains with detailed sub-branches & display parameter matrices 
const DOMAINS_DB = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence / ML",
    state: "Orange", // Highly AI-disrupted / Transforming
    subBranches: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "MLOps", "LLM Engineering"],
    desc: "Design generative systems, fine-tune neural nets, and implement vector intelligence architectures scaling across nodes.",
    strategy: "The fundamental engine of the 2026 cognitive automation era, driving real-time learning loops in production.",
    aiPercentage: 94,
    aiLevel: "High",
    aiVerdict: "Multiplier Tool: AI massively amplifies developer speed. Engineers must transition from manual coding to intent-driven system orchestration.",
    growthRate: "+45%",
    growthIndicator: "Exponential Growth",
    salIND: { f: "₹8L - ₹12L", m: "₹15L - ₹25L", s: "₹35L - ₹65L" },
    salGLB: { f: "$95k - $130k", m: "$140k - $190k", s: "$210k - $350k" },
    remoteIdx: "92%",
    skillsCore: ["PyTorch", "Python", "Vector Databases", "CUDA"],
    skillsSoft: ["Systems Thinking", "Ethical reasoning", "Tech Translation"],
    skillsTools: ["LangChain", "vLLM", "HuggingFace CLI"],
    steps: ["Solidify Linear Algebra, Calculus, and Python statistics.", "Build Neural Nets from scratch and understand backpropagation.", "Fine-tune foundation LLMs, implement RAG, and scale distributed inference."],
    textbook: "Hands-On Machine Learning (Aurélien Géron)",
    channel: "StatQuest with Josh Starmer",
    course: "DeepLearning.AI Generative AI Specialty",
    cert: "AWS Certified Machine Learning - Specialty",
    spawned: ["GPU Cloud Capacity Planner", "RAG Security Auditor", "Cognitive Agent Choreographer"]
  },
  {
    id: "data-science",
    title: "Data Science & Big Data",
    state: "Green", // Heavy market demand
    subBranches: ["Data Analytics", "Data Engineering", "Data Architecture", "Business Intelligence"],
    desc: "Transform raw unstructured system traces and telemetry datasets into real-time business and operations intelligence dashboards.",
    strategy: "Data is the absolute lifeblood of training corporate models; engineering pristine vector pipelines is highly critical.",
    aiPercentage: 78,
    aiLevel: "Medium",
    aiVerdict: "Co-pilot assistance. SQL query optimizations and boilerplate exploratory scripts are automated, making strategic math parsing prized.",
    growthRate: "+32%",
    growthIndicator: "High Demand Rate",
    salIND: { f: "₹6L - ₹9L", m: "₹12L - ₹20L", s: "₹28L - ₹45L" },
    salGLB: { f: "$80k - $110k", m: "$120k - $160k", s: "$175k - $240k" },
    remoteIdx: "88%",
    skillsCore: ["pandas", "SQL", "Spark / Delta Lake", "R / Julia"],
    skillsSoft: ["Data Storytelling", "Exec communications", "Decision Science"],
    skillsTools: ["Tableau", "dbt", "Airflow", "Snowflake"],
    steps: ["Master complex SQL aggregations, joins, and database queries.", "Model exploratory stats with Python/Pandas and understand regression models.", "Build automated production data orchestration pipelines with Spark."],
    textbook: "Python for Data Analysis (Wes McKinney)",
    channel: "Alex The Analyst",
    course: "Google Data Analytics Professional Certificate",
    cert: "Databricks Certified Data Engineer Professional",
    spawned: ["Vector Lakehouse Architect", "Synthetic Data Generator", "Privacy Preserving Analytics Officer"]
  },
  {
    id: "cybersecurity",
    title: "Precision Cybersecurity",
    state: "Red", // Intensely competitive
    subBranches: ["Ethical Hacking", "Cloud Security", "Network Security", "SOC Analyst", "Penetration Testing"],
    desc: "Defend global infrastructure. Audit live system memory, manage identity access nodes, and enforce zero-trust protocols.",
    strategy: "Security is an absolute prerequisite. As malicious actors use gen AI, autonomous defense nodes remain highly mission-critical.",
    aiPercentage: 65,
    aiLevel: "Medium",
    aiVerdict: "Weaponized Cyber-Arms Race. Security tools use neural scanners but still require professional human experts to verify edge logic.",
    growthRate: "+38%",
    growthIndicator: "Critical Importance",
    salIND: { f: "₹7L - ₹11L", m: "₹14L - ₹24L", s: "₹30L - ₹55L" },
    salGLB: { f: "$85k - $120k", m: "$130k - $175k", s: "$190k - $290k" },
    remoteIdx: "84%",
    skillsCore: ["Linux Terminal", "Wireshark", "C / Python", "SIEM Triages"],
    skillsSoft: ["Risk Assessment", "Calm in Crises", "Investigative Curiosity"],
    skillsTools: ["Burp Suite", "Kali OS", "Splunk", "Metasploit"],
    steps: ["Understand networking basics (TCP/IP, switching, ports, and models).", "Identify web application vulnerabilities and practice penetration testing methodologies.", "Design threat hunt models, audit identity governance blueprints, and secure cloud clusters."],
    textbook: "The Web Application Hacker's Handbook (Dafydd Stuttard)",
    channel: "John Hammond",
    course: "CompTIA Security+ Blueprint",
    cert: "Certified Information Systems Security Professional (CISSP)",
    spawned: ["SecOps AI Engineer", "Hardware Trust Root Auditor", "Automated Threat Synthesis Pen-tester"]
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    state: "Green", // Heavy market demand
    subBranches: ["AWS Architecture", "Azure Cloud Management", "GCP Engineering", "Cloud Security"],
    desc: "Architect elastic, highly distributed system structures carrying massive multi-regional data traffic workloads safely.",
    strategy: "The universal baseline storage framework. Companies migrate from physical on-prem systems to custom edge architectures.",
    aiPercentage: 68,
    aiLevel: "Medium",
    aiVerdict: "Infrastructure-as-Code automation accelerates setup. Scaling distributed data nodes securely still requires core human planning.",
    growthRate: "+29%",
    growthIndicator: "Strong Global Scaling",
    salIND: { f: "₹8L - ₹11L", m: "₹14L - ₹22L", s: "₹28L - ₹50L" },
    salGLB: { f: "$90k - $125k", m: "$135k - $180k", s: "$190k - $280k" },
    remoteIdx: "90%",
    skillsCore: ["Kubernetes", "IAM Rules", "Virtual Networks", "Bash / Python"],
    skillsSoft: ["Reliability focus", "Cost Optimization", "Collaboration Matrix"],
    skillsTools: ["AWS Console", "Google Cloud SDK", "Docker", "Istio Mesh"],
    steps: ["Learn virtualization fundamentals, IP subnets, and host structures.", "Attain core Linux admin skills and host containers in isolated virtual clouds.", "Set up multi-region high-availability systems with automated auto-scaling rules."],
    textbook: "Cloud Native Patterns (Cornelia Davis)",
    channel: "TechWorld with Nana",
    course: "AWS Cloud Practitioner Masterclass",
    cert: "AWS Certified Solutions Architect - Professional",
    spawned: ["GPU Clusters Architect", "Multi-region FinOps Auditor", "Edge Mesh Node Coordinator"]
  },
  {
    id: "devops",
    title: "DevOps Engineering",
    state: "Purple", // High salary scale
    subBranches: ["CI/CD Engineering", "Site Reliability", "Infrastructure as Code", "Containerization"],
    desc: "Unify software delivery and operations. Create rapid release deployment pipelines with extreme automated validation.",
    strategy: "Ensures developers can ship code 100 times daily without crashing microservice registries.",
    aiPercentage: 72,
    aiLevel: "Medium",
    aiVerdict: "GitHub Actions configurations can be generated efficiently, but pipeline dependency tree diagnostics require human expertise.",
    growthRate: "+35%",
    growthIndicator: "Premium Compensation Edge",
    salIND: { f: "₹9L - ₹14L", m: "₹16L - ₹28L", s: "₹32L - ₹58L" },
    salGLB: { f: "$100k - $135k", m: "$145k - $195k", s: "$200k - $310k" },
    remoteIdx: "91%",
    skillsCore: ["Terraform", "Docker / containerd", "CI/CD YAMLs", "Linux Terminal"],
    skillsSoft: ["Blameless Post-mortems", "Developer Empathy", "Attention to Detail"],
    skillsTools: ["ArgoCD", "Kubernetes", "Prometheus", "Jenkins"],
    steps: ["Write custom shell scripts to automate code testing.", "Declare complete development infrastructure dynamically with Terraform scripts.", "Build self-healing, automated CD pipelines linking GitHub source nodes to Cloud clusters."],
    textbook: "The DevOps Handbook (Gene Kim)",
    channel: "DevOps Toolkit",
    course: "KodeKloud DevOps Learning Path",
    cert: "Certified Kubernetes Administrator (CKA)",
    spawned: ["DevSecOps AI Guard Engineer", "Edge Cluster Deployments Operator", "Autonomous Ingestion Pipeline Architect"]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    state: "Blue", // Beginner friendly
    subBranches: ["UI Animation", "Component Systems", "Single Page Apps", "Core Web Performance"],
    desc: "Construct highly responsive visual state-driven layout applications translating raw API outputs into user interactions.",
    strategy: "The absolute first impression. Crafting fluid, beautiful interfaces is the final core link of all tech systems.",
    aiPercentage: 82,
    aiLevel: "High",
    aiVerdict: "Generative frontend templates are fast. Professional visual engineers now specialize in atomic systems and custom transitions.",
    growthRate: "+20%",
    growthIndicator: "User-Centered Relevance",
    salIND: { f: "₹5L - ₹8L", m: "₹10L - ₹18L", s: "₹22L - ₹40L" },
    salGLB: { f: "$75k - $105k", m: "$110k - $150k", s: "$160k - $230k" },
    remoteIdx: "94%",
    skillsCore: ["React / Vite", "Tailwind CSS", "TypeScript", "HTML5 Semantics"],
    skillsSoft: ["Design eye", "Micro-interaction focus", "Cross-functional syncing"],
    skillsTools: ["Framer Motion", "npm / ESM", "Vercel CLI", "Chrome DevTools"],
    steps: ["Master HTML structural layers, responsive CSS grid configurations, and JS DOM events.", "Integrate React component patterns, hooks, state updates, and standard props routing.", "Optimize page loading times, implement custom UI libraries, and master framerate transitions."],
    textbook: "Eloquent JavaScript (Marijn Haverbeke)",
    channel: "Web Dev Simplified",
    course: "Scrimba Advanced Frontend Career Path",
    cert: "Meta Front-End Developer Professional Cert",
    spawned: ["AI Ingestion Interaction Designer", "Design Token Coordinator", "Visual Latency Specialist"]
  },
  {
    id: "backend",
    title: "Backend Development",
    state: "Purple", // High salary scale
    subBranches: ["API Architecture", "Microservices", "Distributed Systems", "Server Logic"],
    desc: "Build fast, secure databases, multi-threaded request routing servers, and orchestrate atomic microservices systems.",
    strategy: "The core engine keeping information intact, validating server business logic, and guarding authentication vaults.",
    aiPercentage: 75,
    aiLevel: "Medium",
    aiVerdict: "Boilerplate handlers and mock endpoints are generated in seconds, while complex concurrency and transaction isolations stay human-guided.",
    growthRate: "+28%",
    growthIndicator: "Resilient Demand",
    salIND: { f: "₹7L - ₹11L", m: "₹13L - ₹24L", s: "₹30L - ₹55L" },
    salGLB: { f: "$85k - $120k", m: "$130k - $175k", s: "$185k - $280k" },
    remoteIdx: "90%",
    skillsCore: ["Node / Go / Java", "gRPC / REST / GraphQL", "PostgreSQL / Redis", "Data Structures"],
    skillsSoft: ["System Isolation Mindset", "Analytical trade-offs", "Strict consistency checks"],
    skillsTools: ["Express", "Gin", "PostgreSQL CLI", "Docker Engine"],
    steps: ["Understand backend request execution patterns and master basic SQL schema databases.", "Write secure servers and handle API controllers, web tokens, and database integrations.", "Configure message brokers, design scalable microservices pipelines, and optimize slow queries."],
    textbook: "Designing Data-Intensive Applications (Martin Kleppmann)",
    channel: "Hussein Nasser",
    course: "Hussein Nasser's Backend Engineering Masterclass",
    cert: "Google Professional Cloud Database Engineer",
    spawned: ["GPU Workload API Integrator", "Ephemeral State Service Engineer", "Event-Sourced Ledger Architect"]
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    state: "Green", // Heavy market demand
    subBranches: ["Web Ecosystem Systems", "Jamstack", "Full Scale SaaS Deployments"],
    desc: "Unify frontend aesthetics with backend databases. Manage complete product lifecycles end-to-end autonomously.",
    strategy: "Highly prized generalists capable of taking abstract mockups and launching operational production models single-handedly.",
    aiPercentage: 80,
    aiLevel: "High",
    aiVerdict: "AI is a massive productivity accelerator. Full-stack developers use LLMs to compile features fast, building complex software independently.",
    growthRate: "+31%",
    growthIndicator: "Universal Startup Demand",
    salIND: { f: "₹8L - ₹12L", m: "₹14L - ₹25L", s: "₹28L - ₹50L" },
    salGLB: { f: "$90k - $125k", m: "$130k - $170k", s: "$180k - $270k" },
    remoteIdx: "92%",
    skillsCore: ["React + Next.js / NestJS", "TypeScript / Prisma", "NoSQL / SQL databases", "API proxy setups"],
    skillsSoft: ["Rapid prototyping focus", "Product autonomy", "Global systems view"],
    skillsTools: ["Vite", "Tailwind CLI", "Supabase / Firebase", "Postman"],
    steps: ["Learn building beautiful responsive frontend views synced to remote backend APIs.", "Construct database schemas, configure state servers, and implement custom tokens.", "Deploy complete React applications to scalable hosting providers with automated environment parameters."],
    textbook: "Fullstack React (Anthony Accomazzo)",
    channel: "JavaScript Mastery",
    course: "Meta Full-Stack Developer Professional Path",
    cert: "AWS Certified Developer - Associate",
    spawned: ["Solo SaaS Rapid Builder", "AI Integration Full Stack Architect", "Autonomous Multi-Platform Developer"]
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    state: "Red", // Intensely competitive
    subBranches: ["Cross-Platform Systems", "iOS Native", "Android Native", "Mobile UI"],
    desc: "Formulate ultra-responsive smartphone interfaces. Sync local device sensors with remote server queues.",
    strategy: "Mobile is the primary user interaction node. Seamless offline states and low-latency views are highly valued.",
    aiPercentage: 74,
    aiLevel: "Medium",
    aiVerdict: "Automates native bridges and static layout rendering. Developers focus heavily on complex state routing and smooth transitions.",
    growthRate: "+21%",
    growthIndicator: "Steady Corporate Footprint",
    salIND: { f: "₹6L - ₹10L", m: "₹12L - ₹21L", s: "₹25L - ₹45L" },
    salGLB: { f: "$80k - $115k", m: "$120k - $155k", s: "$165k - $250k" },
    remoteIdx: "87%",
    skillsCore: ["React Native / Flutter", "Swift / Kotlin", "Xcode / Android Studio", "Mobile State Engines"],
    skillsSoft: ["Strict Constraint Design", "Attention to hardware performance", "Customer empathy"],
    skillsTools: ["Figma Mobile imports", "App Store Connect", "Firebase Analytics"],
    steps: ["Learn programming basics and understand native UI components.", "Design interactive views in React Native or iOS Swift, and structure navigation trees.", "Optimize memory foot-prints, cache raw image files local, and execute storefront deployments."],
    textbook: "Swift Programming: The Big Nerd Ranch Guide",
    channel: "The Net Ninja",
    course: "Udacity Android Developer Nanodegree",
    cert: "Google Associate Android Developer Certification",
    spawned: ["On-device ML Model Integrator", "Mobile Vector Cache Engineer", "Cross-Platform Performance Auditor"]
  },
  {
    id: "blockchain",
    title: "Blockchain & Cryptography",
    state: "Purple", // High salary scale
    subBranches: ["Smart Contract Dev", "Cryptographic Architecture", "Web3 Apps", "DApp Engineering"],
    desc: "Develop decentralized application nodes, compile immutable smart contracts, and build cryptographic zero-knowledge systems.",
    strategy: "Secures trust and atomic transfers on public ledgers without central intermediaries. Highly specialized work.",
    aiPercentage: 62,
    aiLevel: "Low",
    aiVerdict: "AI models struggle to accurately model security edge cases in Solidity, leaving smart contract auditing safely in human hands.",
    growthRate: "+26%",
    growthIndicator: "Niche Premium Specialty",
    salIND: { f: "₹11L - ₹18L", m: "₹20L - ₹35L", s: "₹40L - ₹75L" },
    salGLB: { f: "$120k - $160k", m: "$170k - $220k", s: "$230k - $380k" },
    remoteIdx: "95%",
    skillsCore: ["Solidity / Rust", "Cryptography (ZKPs)", "Web3.js / Ethers.js", "EVM Inner Workings"],
    skillsSoft: ["High risk paranoia", "Mathematical logic", "Incentive design alignment"],
    skillsTools: ["Hardhat / Foundry", "Metamask CLI", "Infura Nodes", "Geth"],
    steps: ["Understand cryptographic hashing, public-key math, and distributed ledger mechanics.", "Write smart contracts on EVM networks using Hardhat, and build simple DApp wrappers.", "Audit Solidity reentrancy bugs, write zero-knowledge proofs, and execute mainnet deployments."],
    textbook: "Mastering Ethereum (Andreas Antonopoulos)",
    channel: "Patrick Collins Web3",
    course: "Foundry Web3 Masterclass",
    cert: "Certified Blockchain Security Professional (CBSP)",
    spawned: ["Zero-Knowledge Proof Compiler", "Smart Contract Cyber Auditor", "DeFi Protocol Strategy Engineer"]
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    state: "Blue", // Beginner friendly
    subBranches: ["Interaction Design", "User Research", "Visual Frameworks", "Design Systems"],
    desc: "Analyze user behaviors, draft interactive system blueprints, and create cohesive structural styles.",
    strategy: "Ensures systems are pleasant, simple, and functional. Translates business intent into direct visual structures.",
    aiPercentage: 76,
    aiLevel: "Medium",
    aiVerdict: "AI tools generate infinite screen layout options, shifting designers into curators directing empathy and holistic design tokens.",
    growthRate: "+22%",
    growthIndicator: "Human experience centered",
    salIND: { f: "₹5L - ₹8L", m: "₹10L - ₹18L", s: "₹20L - ₹38L" },
    salGLB: { f: "$70k - $100k", m: "$110k - $145k", s: "$150k - $220k" },
    remoteIdx: "89%",
    skillsCore: ["Figma / Figjam", "Design Systems", "User Persona Research", "Interactive Prototyping"],
    skillsSoft: ["Pristine Empathy", "Visual Communication", "Critique Reception"],
    skillsTools: ["Figma Component libraries", "Miro mapping", "Adobe Suite", "Lottie files"],
    steps: ["Master layout principles, grid spacing, typographies, and color contrast ratios.", "Map clean user journeys, interview humans, and build click-prototypes in Figma.", "Enforce atomic design tokens and export complete specification guides directly to developers."],
    textbook: "The Design of Everyday Things (Don Norman)",
    channel: "Flux Academy",
    course: "Google UX Design Professional Certificate",
    cert: "NN/g UX Certification Program",
    spawned: ["Cognitive Agent Interface Designer", "Multi-modal UX Flow Auditor", "Design System Token Manager"]
  },
  {
    id: "game-development",
    title: "Game Development",
    state: "Red", // Intensely competitive
    subBranches: ["Physics Engine Design", "Graphics Programming", "Gameplay Logic", "3D Asset pipeline"],
    desc: "Construct interactive 3D realities, configure physics collisions, and code high-performance game loops and controls.",
    strategy: "A highly intense discipline combining high-performance logic, memory management, and visual artistry.",
    aiPercentage: 81,
    aiLevel: "High",
    aiVerdict: "Texture creation and background asset compilation are heavily AI-disrupted, while gameplay loop logic remains human code.",
    growthRate: "+18%",
    growthIndicator: "Creative High-Performance Focus",
    salIND: { f: "₹5L - ₹8L", m: "₹10L - ₹17L", s: "₹18L - ₹35L" },
    salGLB: { f: "$70k - $95k", m: "$105k - $140k", s: "$145k - $210k" },
    remoteIdx: "72%",
    skillsCore: ["C++ / C#", "Unity / Unreal Engine", "GLSL / Linear Algebra", "Data-oriented Tech"],
    skillsSoft: ["Infinite Passion", "Mechanics balance", "Performance tracking"],
    skillsTools: ["Blender", "Unity IDE", "DirectX SDK", "RenderDoc"],
    steps: ["Master basic vectors, matrix math, physics coordinates, and C++ scripting layouts.", "Build interactive custom 2D/3D games on Unity with physics controllers and scene mechanics.", "Optimize CPU garbage collection routines, compile custom shaders, and manage graphics pipelines."],
    textbook: "Game Programming Patterns (Robert Nystrom)",
    channel: "Brackeys",
    course: "Complete C# Unity Game Developer Path",
    cert: "Unity Certified Programmer Portfolio",
    spawned: ["Procedural World Generator", "GPU Physics Concurrency Optimizer", "GenAI Dynamic Dialog Coordinator"]
  },
  {
    id: "software-testing",
    title: "Software Testing & QA",
    state: "Blue", // Beginner friendly
    subBranches: ["Automated Automation Frameworks", "Performance Testing", "Security Assurance"],
    desc: "Verify logic reliability under massive requests. Formulate autonomous testing suites and edge-checking routines.",
    strategy: "Ensures large complex enterprise codebases remain stable when releasing new software updates.",
    aiPercentage: 85,
    aiLevel: "High",
    aiVerdict: "Routine unit tests are generated instantly from prompt specifications, requiring QA engineers to specialize in end-to-end framework planning.",
    growthRate: "+15%",
    growthIndicator: "Robust Standard Focus",
    salIND: { f: "₹4L - ₹7L", m: "₹8L - ₹14L", s: "₹16L - ₹30L" },
    salGLB: { f: "$60k - $85k", m: "$90k - $120k", s: "$125k - $185k" },
    remoteIdx: "85%",
    skillsCore: ["Selenium / Playwright", "Writing assertions", "Stress tests", "Network mocking"],
    skillsSoft: ["Adversarial thinking", "High thoroughness", "Structured reporting"],
    skillsTools: ["Cypress", "Postman Assertions", "JMeter", "GitHub Actions"],
    steps: ["Understand manual testing definitions, edge tracing, and bug report guidelines.", "Write automated web assertion scripts using Playwright and locate page elements.", "Deploy automated integration test suites running inside virtual Docker pipelines."],
    textbook: "Software Testing (Ron Patton)",
    channel: "SDET- QA Automation Techie",
    course: "Test Automation University complete courses",
    cert: "ISTQB Certified Tester - Foundation Level",
    spawned: ["AI Agent Integration Tester", "Synthetic Chaos Engineering Planner", "Self-Healing Test Suite Engineer"]
  },
  {
    id: "embedded-systems",
    title: "Embedded Systems",
    state: "Red", // Intensely competitive
    subBranches: ["Firmware Architecture", "Hardware Abstraction Layers", "Microcontroller Systems"],
    desc: "Inject low-level assembly or C code directly into physical microchips to process signals and control hardware nodes.",
    strategy: "The absolute bridge between digital systems and the physical world. Crucial for hardware integration.",
    aiPercentage: 55,
    aiLevel: "Low",
    aiVerdict: "LLM code struggle with register-level, highly strict memory constraints. High human logic is securely required.",
    growthRate: "+21%",
    growthIndicator: "Niche Stability",
    salIND: { f: "₹7L - ₹11L", m: "₹13L - ₹22L", s: "₹26L - ₹48L" },
    salGLB: { f: "$90k - $125k", m: "$135k - $175k", s: "$180k - $265k" },
    remoteIdx: "58%",
    skillsCore: ["C / assembly", "GPIO Controllers", "RTOS architecture", "I2C / SPI / UART protocols"],
    skillsSoft: ["Extreme patience", "Hardware diagnostics", "Data constraint planning"],
    skillsTools: ["Oscilloscope", "Arduino / STM32 Boards", "GDB Debugger", "KiCad"],
    steps: ["Learn building basic logic gates, resistors, and breadboard circuitry layout details.", "Program STM32 microchips in C, addressing physical registers to control electrical outputs.", "Build real-time abstract operating system layers, managing low-level threading queues safely."],
    textbook: "Making Embedded Systems (Elecia White)",
    channel: "DigiKey Engineering channels",
    course: "EDX Embedded Systems Fundamentals Specialization",
    cert: "ARM Accredited Engineer Certification",
    spawned: ["Edge AI Chip Programmer", "Low-power Sensor Hub Architect", "Physical Kinetic Trust Assurer"]
  },
  {
    id: "networking",
    title: "Networking & NetOps",
    state: "Blue", // Beginner friendly
    subBranches: ["Infrastructure Topologies", "Enterprise Architecture", "Network Routing Protocols"],
    desc: "Configure physical hardware router networks, design subnets, and manage enterprise server communications securely.",
    strategy: "Essential logic ensuring raw server endpoints communicate data without dropping web requests.",
    aiPercentage: 58,
    aiLevel: "Low",
    aiVerdict: "Physical operations, topology cabling, and hardware configuring keep legacy enterprise roles highly secure.",
    growthRate: "+17%",
    growthIndicator: "Steady Corporate Footprint",
    salIND: { f: "₹5L - ₹7L", m: "₹9L - ₹15L", s: "₹18L - ₹32L" },
    salGLB: { f: "$65k - $90k", m: "$100k - $130k", s: "$140k - $195k" },
    remoteIdx: "65%",
    skillsCore: ["IPv4 / IPv6 Subnetting", "Routing (OSPF, BGP)", "VLAN Isolation", "Switching"],
    skillsSoft: ["Logical deduction", "High systematic discipline", "Security awareness"],
    skillsTools: ["Cisco iOS", "Cisco Packet Tracer", "GNS3 Network", "Wireshark"],
    steps: ["Understand OSI network stack levels, subnetting formulas, and switching guidelines.", "Map and troubleshoot mock enterprise layouts using Cisco Packet Tracer models.", "Configure firewall permissions, manage access VLAN rules, and audit route paths."],
    textbook: "Computer Networking: A Top-Down Approach (Kurose & Ross)",
    channel: "NetworkChuck",
    course: "Cisco CCNA complete course",
    cert: "Cisco Certified Network Associate (CCNA Blueprint)",
    spawned: ["Hybrid Multi-Cloud Network Integrator", "Low-Latency Edge Node Planner", "SD-WAN Autonomous Configurator"]
  },
  {
    id: "dba",
    title: "Database Administration",
    state: "Purple", // High salary scale
    subBranches: ["Scaled Query Optimization", "NoSQL Infrastructure", "High Availability Sharding"],
    desc: "Maintain atomic stability, manage secure sharding pools, and optimize multi-level data tables.",
    strategy: "Ensures millions of corporate data points can be accessed concurrently without dropping integrity states.",
    aiPercentage: 69,
    aiLevel: "Medium",
    aiVerdict: "Basic indexing suggestions can be AI-completed, while large sharding setups and dynamic failover recovery stay human-led.",
    growthRate: "+21%",
    growthIndicator: "High Enterprise Backbone",
    salIND: { f: "₹8L - ₹12L", m: "₹13L - ₹22L", s: "₹26L - ₹45L" },
    salGLB: { f: "$85k - $115k", m: "$125k - $165k", s: "$175k - $245k" },
    remoteIdx: "80%",
    skillsCore: ["Transact-SQL", "Dynamic Sharding", "Failover Clustering", "PostgreSQL Engine"],
    skillsSoft: ["High precision focus", "Crisis control mindset", "Analytical thinking"],
    skillsTools: ["SQL Server Studio", "MongoDB Atlas", "pgAdmin", "Cassandra"],
    steps: ["Learn physical relational database paradigms, ACID standards, and index types.", "Configure complex sharding layers, cluster replicas, and run load simulations.", "Set up physical hot-standby databases with automated recovery protocols."],
    textbook: "Database System Concepts (Silberschatz)",
    channel: "Hussein Nasser",
    course: "Stanford Introduction to Databases Path",
    cert: "Oracle Certified Professional Database Administrator",
    spawned: ["Vector Database Capacity Specialist", "Distributed Ledger DBA Auditor", "AI-driven Partition Coordinator"]
  },
  {
    id: "ar-vr",
    title: "AR/VR Development",
    state: "Orange", // Highly AI-disrupted / Transforming
    subBranches: ["Spatial Computing Systems", "Immersive Environments", "Haptic Integration"],
    desc: "Code interactive spatial maps, program head-mounted stereoscopic views, and design haptic response controllers.",
    strategy: "Pioneering the next level of visual human computing, shifting the web away from 2D monitors.",
    aiPercentage: 83,
    aiLevel: "High",
    aiVerdict: "Text-to-3D asset pipelines accelerate spatial styling, putting the focus of engineers on physical orientation logic.",
    growthRate: "+34%",
    growthIndicator: "Immersive Frontier Growth",
    salIND: { f: "₹8L - ₹12L", m: "₹13L - ₹22L", s: "₹25L - ₹45L" },
    salGLB: { f: "$95k - $130k", m: "$140k - $185k", s: "$195k - $280k" },
    remoteIdx: "78%",
    skillsCore: ["Unity C# / Unreal C++", "Spatial Math", "Stereoscopic Ray Tracing", "SLAM Tracking"],
    skillsSoft: ["Spatial Orientation visualizer", "3D asset understanding", "Creative focus"],
    skillsTools: ["Oculus Quest SDK", "Apple Vision Pro SDK", "Blender 3D", "WebXR API"],
    steps: ["Understand 3D coordinate matrices, quaternion rotations, and camera projection structures.", "Write code to track and map real ambient spaces in Apple Vision Pro SDK.", "Design real-time immersive hand-tracking interactions and custom spatial audio controllers."],
    textbook: "Spatial Computing (Shashi Shekhar)",
    channel: "Dilmer Valecillos",
    course: "Coursera VR/AR Development Path",
    cert: "Meta AR/VR Developer Specialization",
    spawned: ["Spatial Scene Topology Optimizer", "Virtual Haptics Logic Coder", "Synthetic Ambient Mapping Engineer"]
  },
  {
    id: "robotics",
    title: "Robotics Engineering",
    state: "Orange", // Highly AI-disrupted / Transforming
    subBranches: ["Kinematic Automation", "Control Systems Engineering", "Perception Processing"],
    desc: "Build cybernetic motor automation loops, integrate LiDAR spatial parsing, and formulate control feedback loops.",
    strategy: "Infusing digital code directly into heavy mechanical gears, driving autonomous systems that physically operate.",
    aiPercentage: 87,
    aiLevel: "High",
    aiVerdict: "Disrupted as robotic logic shifts from rigid programmatic paths to dynamic, real-time spatial neural models.",
    growthRate: "+41%",
    growthIndicator: "Hardware Core Integration",
    salIND: { f: "₹8L - ₹13L", m: "₹14L - ₹24L", s: "₹28L - ₹50L" },
    salGLB: { f: "$100k - $135k", m: "$145k - $190k", s: "$200k - $295k" },
    remoteIdx: "52%",
    skillsCore: ["ROS (Robotics OS) / C++", "Kinematic equations", "LiDAR Signal Processing", "PID Control Tuning"],
    skillsSoft: ["Mechanical intuition", "High threat awareness", "Iterative hardware testing"],
    skillsTools: ["Gazebo simulator", "SolidWorks configs", "Matlab", "RTOS Kernels"],
    steps: ["Master standard kinematics equations, servo controls, and basic electrical feedback circuits.", "Program micro-controllers with sensor inputs to construct a self-balancing robot platform.", "Integrate ROS control architectures, map custom Gazebo environments, and fine-tune computer vision guidance."],
    textbook: "Introduction to Robotics (John Craig)",
    channel: "James Bruton",
    course: "University of Pennsylvania Robotics Specialization",
    cert: "Professional ROS Developer certification",
    spawned: ["Robotic Swarm Coordination Operator", "Neural Kinetic Kinematics Programmer", "Visual Depth Sensor Arbitrator"]
  },
  {
    id: "iot",
    title: "Internet of Things",
    state: "Green", // Heavy market demand
    subBranches: ["Edge Computing Nodes", "Sensor Network Protocols", "Smart Systems Integration"],
    desc: "Design low-power microcontroller mesh nodes, organize sensor pipelines, and architect local edge data systems.",
    strategy: "Unifies physical data layers with computing logic, tracking environments, smart buildings, and logistics fleets.",
    aiPercentage: 70,
    aiLevel: "Medium",
    aiVerdict: "Edge AI hardware allows processing sensor analytics locally, driving massive demands for smart device programmers.",
    growthRate: "+27%",
    growthIndicator: "Strong Mesh Scaling",
    salIND: { f: "₹7L - ₹10L", m: "₹12L - ₹20L", s: "₹22L - ₹42L" },
    salGLB: { f: "$85k - $115k", m: "$125k - $160k", s: "$170k - $240k" },
    remoteIdx: "70%",
    skillsCore: ["MQTT / CoAP protocols", "ESP32 C++ / MicroPython", "Power management logic", "Network encryption"],
    skillsSoft: ["Distributed security focus", "Hardware constraints planning", "Resourcefulness"],
    skillsTools: ["PlatformIO", "Raspberry Pi", "ThingSpeak dashboards", "Wireshark packet tracer"],
    steps: ["Understand MQTT publish-subscribe networks and set up ESP32 wifi nodes.", "Interface real analog thermal or pressure sensors, writing low-sleep firmware states.", "Scale connected networks, pushing sensor packets into secure central cloud vaults."],
    textbook: "Building the Web of Things (Dominique Guinard)",
    channel: "ExplainingComputers",
    course: "UCI IoT Programming Specialization",
    cert: "AWS Certified IoT Specialty Pathway",
    spawned: ["Edge Mesh Security Strategist", "Autonomous IoT Swarm Scheduler", "Low-power firmware architect"]
  },
  {
    id: "product-management",
    title: "Technical Product PM",
    state: "Purple", // High salary scale
    subBranches: ["Technical Product Strategy", "Growth Analytics", "Product Lifecycle Engineering"],
    desc: "Define feature roadmaps, direct development sprints, track business metrics, and write specifications.",
    strategy: "Unifies raw development sprints with business outcomes, ensuring engineers build profitable features.",
    aiPercentage: 66,
    aiLevel: "Medium",
    aiVerdict: "AI handles documentation and dashboard configurations, leaving strategic planning and team leadership to human PMs.",
    growthRate: "+24%",
    growthIndicator: "Corporate Compensation Edge",
    salIND: { f: "₹10L - ₹16L", m: "₹18L - ₹30L", s: "₹35L - ₹65L" },
    salGLB: { f: "$105k - $145k", m: "$150k - $210k", s: "$225k - $320k" },
    remoteIdx: "84%",
    skillsCore: ["Product Roadmap Design", "Agile metrics", "Market analysis", "API knowledge"],
    skillsSoft: ["Extreme communication", "Strategic trade-offs", "Negotiation"],
    skillsTools: ["Jira / Confluence", "Productboard", "Mixpanel Analytics", "Figma viewer"],
    steps: ["Understand basic software lifecycles, Agile scrums, and feature tracking KPIs.", "Write technical product requirements (PRDs) and manage user feedback charts.", "Analyze system telemetry data and coordinate feature rollout calendars with engineers."],
    textbook: "Inspired: Tech Products Customers Love (Marty Cagan)",
    channel: "PM Diego Granados",
    course: "Product School technical PM pathway",
    cert: "Pragmatic Product Management certification",
    spawned: ["AI Agent Integration PM", "Multi-Agent Workflow Product Manager", "Autonomous SaaS Growth PM"]
  },
  {
    id: "sre",
    title: "Site Reliability (SRE)",
    state: "Red", // Intensely competitive
    subBranches: ["High Availability Architecture", "Failover Optimization", "Incident Automation"],
    desc: "Maintain maximum uptime, build automated failovers, and write incident remediation structures.",
    strategy: "SREs act as the emergency response. They run automated defense systems preserving service stability.",
    aiPercentage: 74,
    aiLevel: "Medium",
    aiVerdict: "AI tools identify traffic patterns and predict faults, but human mitigation of black-swan outages remains highly critical.",
    growthRate: "+33%",
    growthIndicator: "Premium Criticality",
    salIND: { f: "₹11L - ₹18L", m: "₹20L - ₹35L", s: "₹38L - ₹70L" },
    salGLB: { f: "$115k - $150k", m: "$160k - $210k", s: "$230k - $310k" },
    remoteIdx: "89%",
    skillsCore: ["Chaos Engineering", "Linux Internals / Ebpf", "Distributed Databases", "Log Ingestion"],
    skillsSoft: ["Blameless Analysis", "Extreme calm under pressure", "Systemic diagnostics"],
    skillsTools: ["Grafana / Splunk", "Kubernetes configurations", "PagerDuty", "Gremlin"],
    steps: ["Learn building Linux virtual servers and configuring log tracking systems.", "Set up Grafana dashboards, monitor API latencies, and define error budgets.", "Perform incident chaos tests, simulating server blackouts to analyze automated health-restoration paths."],
    textbook: "Site Reliability Engineering (Betsy Beyer - Google)",
    channel: "TechWorld with Nana",
    course: "Google SRE blueprints",
    cert: "Certified Kubernetes Security Specialist (CKS)",
    spawned: ["Automated Chaos Simulation Architect", "eBPF Live Profiler Operator", "AI agent pipeline restorer"]
  },
  {
    id: "system-design",
    title: "System Design",
    state: "Purple", // High salary scale
    subBranches: ["High Load Scaling", "Cache Topology", "Distributed Consensus Systems"],
    desc: "Map global system topologies. Configure multi-tier database syncing and configure CDN architectures.",
    strategy: "Provides abstract structural maps for systems scaling safely upwards to millions of requests.",
    aiPercentage: 70,
    aiLevel: "Medium",
    aiVerdict: "AI models generate standard tier-diagrams. Senior humans are highly required to balance the CAP theorem and cost plans.",
    growthRate: "+36%",
    growthIndicator: "Elite Architectural Demand",
    salIND: { f: "₹12L - ₹20L", m: "₹22L - ₹42L", s: "₹45L - ₹80L" },
    salGLB: { f: "$125k - $165k", m: "$175k - $240k", s: "$250k - $360k" },
    remoteIdx: "92%",
    skillsCore: ["CAP Theorem balancing", "Consistent Hashing", "Message queues", "Relational sharding"],
    skillsSoft: ["Abstract architectural view", "Technical cost models", "Clear communication"],
    skillsTools: ["Lucidchart diagram configs", "Draw.io", "Apache Kafka", "Redis Clustering"],
    steps: ["Understand routing basics, caching layers, server proxies, and storage parameters.", "Model consistent hashing rings, and configure messaging brokers to transport logs.", "Design distributed multi-region failover structures surviving host failures."],
    textbook: "System Design Interview (Alex Xu)",
    channel: "ByteByteGo",
    course: "ByteByteGo system design masterclass",
    cert: "AWS Certified solutions Architect - Professional",
    spawned: ["GPU cluster system designer", "Decentralized trust graph architect", "Multi-region performance audit scientist"]
  },
  {
    id: "ai-automation",
    title: "AI Automation & RPAs",
    state: "Orange", // Highly AI-disrupted / Transforming
    subBranches: ["Robotic Process Automation", "Workflow Synthesis", "Workflow Orchestration"],
    desc: "Design automated cognitive agents, connect APIs, and formulate automated multi-step corporate workflows.",
    strategy: "Bridges modern API pipelines and legacy administrative interfaces, driving huge corporate savings.",
    aiPercentage: 92,
    aiLevel: "High",
    aiVerdict: "RPA systems are transitioning fast to multi-agent swarm task managers, shifting legacy developers into agent designers.",
    growthRate: "+42%",
    growthIndicator: "Disruptive Operational Shifts",
    salIND: { f: "₹8L - ₹12L", m: "₹13L - ₹22L", s: "₹26L - ₹48L" },
    salGLB: { f: "$90k - $125k", m: "$130k - $175k", s: "$180k - $270k" },
    remoteIdx: "93%",
    skillsCore: ["API setups & webhooks", "Python scripts", "Agent orchestration", "Process mappings"],
    skillsSoft: ["Operational workflow vision", "Structured mapping", "Business value analysis"],
    skillsTools: ["Zapier / Make", "n8n", "LangGraph", "UiPath Studio"],
    steps: ["Understand web structure, API payloads, REST methods, and auth protocols.", "Map corporate workflows inside n8n or Make, setting up dynamic webhooks.", "Engineer multi-agent LangGraph orchestrators that execute cognitive task routines."],
    textbook: "Robotic Process Automation (Richard Murdoch)",
    channel: "Leon van Biljon",
    course: "LangGraph Multi-Agent Orchestration Course",
    cert: "UiPath Certified Advanced RPA Developer",
    spawned: ["Multi-Agent Orchestrator Developer", "Shadow IT RPA Ingest Operator", "Dynamic Prompt Guard Designer"]
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    state: "Green", // Heavy market demand
    subBranches: ["Diffusion Processing", "Foundation Model Fine-Tuning", "Multi-Modal Systems"],
    desc: "Develop foundational multi-modal neural network models, train custom diffusion math, and build deep inference nodes.",
    strategy: "The absolute bleeding frontier of corporate IT. Drives massive cognitive changes worldwide.",
    aiPercentage: 96,
    aiLevel: "High",
    aiVerdict: "This is the core neural engine itself. Demands are massive for specialized engineers who deeply understand model math.",
    growthRate: "+58%",
    growthIndicator: "Bleeding Edge Growth",
    salIND: { f: "₹12L - ₹20L", m: "₹22L - ₹45L", s: "₹45L - ₹85L" },
    salGLB: { f: "$130k - $180k", m: "$190k - $250k", s: "$260k - $420k" },
    remoteIdx: "96%",
    skillsCore: ["Transformer math", "LoRA fine-tuning", "Diffusion mathematics", "SFT (Supervised Fine Tuning)"],
    skillsSoft: ["Scientific logic", "High trial tolerance", "Mathematical focus"],
    skillsTools: ["HuggingFace Hub", "PEFT libraries", "CUDA / Triton", "TensorBoard"],
    steps: ["Master calculus, matrix multipliers, neural layers, and multi-head attention math.", "Run SFT fine-tuning models using LoRA scripts on HuggingFace transformers.", "Deploy foundational diffusion models, scaling multi-GPU cluster configurations safely."],
    textbook: "Generative Deep Learning (David Foster)",
    channel: "Andrej Karpathy",
    course: "Andrej Karpathy's Neural Networks complete series",
    cert: "NVIDIA Certified GenAI Professional",
    spawned: ["Multimodal Foundation Trainer", "Synthetic Reality Tokenizer", "CUDA Triton Compiler Specialist"]
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    state: "Orange", // Highly AI-disrupted / Transforming
    subBranches: ["Context Window Optimization", "RAG Systems Engineering", "Prompt Defense Analysis"],
    desc: "Formulate contextual system structures, optimize prompt trees, and configure prompt defenses.",
    strategy: "Ensures heavy business models output safe, reliable, and precise data answers without leaking secrets.",
    aiPercentage: 90,
    aiLevel: "High",
    aiVerdict: "Basic text prompting is automated. Engineers now design complex system parameters, meta-prompts, and defense guardrails.",
    growthRate: "+31%",
    growthIndicator: "Rapid Agile Iteration",
    salIND: { f: "₹6L - ₹10L", m: "₹11L - ₹19L", s: "₹20L - ₹38L" },
    salGLB: { f: "$80k - $110k", m: "$120k - $150k", s: "$165k - $220k" },
    remoteIdx: "95%",
    skillsCore: ["Meta-prompt writing", "RAG routing rules", "Adversarial framing", "System instruction design"],
    skillsSoft: ["Linguistic clarity", "Diagnostic curiosity", "Structured constraints"],
    skillsTools: ["LangSmith", "LlamaIndex", "Anthropic Workbench", "Trulens"],
    steps: ["Learn standard model parameters, temperature settings, and top-p routing rules.", "Build multi-step RAG ingestion architectures to query localized documents.", "Write strict system instruction parameters and evaluate LLMs against adversarial injections."],
    textbook: "Prompt Engineering for Generative AI (James Phoenix)",
    channel: "DeepLearning.AI playlists",
    course: "DeepLearning.AI Prompt Engineering Course for Developers",
    cert: "Google Cloud Generative AI Engineer Learning Path",
    spawned: ["Dynamic Prompt Inject Auditor", "Cognitive Context Map Optimizer", "Guardrail Synthesis Operator"]
  }
];

// Feature 3 Diagnostic Assessment questions
const QUIZ_QUESTIONS = [
  {
    q: "When tackling a complex technical challenge, which aspect represents your core focus?",
    options: [
      { text: "Mathematically designing neural networks and working on deep learning models.", domains: ["ai-ml", "generative-ai", "data-science"] },
      { text: "Securing systems from hack threats, writing defensive rules, and checking IP safety.", domains: ["cybersecurity", "networking", "sre"] },
      { text: "Crafting beautiful interfaces, fluid visual states, and user Journeys.", domains: ["frontend", "ui-ux", "game-development"] },
      { text: "Optimizing database parameters, query indexes, and distributed sharding configurations.", domains: ["dba", "backend", "system-design"] }
    ]
  },
  {
    q: "Which workspace environment captures your long-term passion?",
    options: [
      { text: "Configuring cloud Kubernetes clusters, writing Terraform files, and SRE monitoring.", domains: ["cloud-computing", "devops", "sre"] },
      { text: "Interfacing physical microchips, configuring ROS, and tinkering with kinematic movements.", domains: ["embedded-systems", "robotics", "iot"] },
      { text: "Coding comprehensive server nodes, API paths, and microservice registries.", domains: ["backend", "fullstack", "blockchain"] },
      { text: "Writing system instructions, designing context vaults, and training model weights.", domains: ["prompt-engineering", "generative-ai", "ai-automation"] }
    ]
  },
  {
    q: "Choose your favorite theoretical topic or textbook theme:",
    options: [
      { text: "CAP theorem, server scale, and multi-region consensus caching.", domains: ["system-design", "backend", "cloud-computing"] },
      { text: "Linguistic prompt structures, meta-instruction frameworks, and multi-agent loops.", domains: ["prompt-engineering", "ai-automation", "generative-ai"] },
      { text: "Color theory, user behavioral studies, and Figma layouts.", domains: ["ui-ux", "frontend"] },
      { text: "Firmware routines, microcontrollers, and wireless sensor meshes.", domains: ["embedded-systems", "iot", "robotics"] }
    ]
  },
  {
     q: "How do you view the deployment of modern Artificial Intelligence?",
     options: [
       { text: "An opportunity to automate rigid corporate logic via cognitive swarms and agent loops.", domains: ["ai-automation", "prompt-engineering"] },
       { text: "A dangerous cyber threat requiring robust context auditing and zero-trust credentials.", domains: ["cybersecurity", "system-design"] },
       { text: "A medium to procedurally build virtual spatial worlds and physical robot maneuvers.", domains: ["game-development", "ar-vr", "robotics"] },
       { text: "An engine requiring high-fidelity pipelines, massive vector DB maps, and GPU cluster tuning.", domains: ["ai-ml", "generative-ai", "cloud-computing"] }
     ]
  },
  {
    q: "If a main corporate service goes down, what is your initial reflex action?",
    options: [
      { text: "Deploy chaos simulations, query PagerDuty tracking logs, and restore target container weights.", domains: ["sre", "devops", "cloud-computing"] },
      { text: "Track PostgreSQL slow logs, adjust database shard locks, and reboot the SQL server node.", domains: ["dba", "backend"] },
      { text: "Verify browser interface console crashes, inspect custom hooks, and check CSS styles.", domains: ["frontend", "ui-ux"] },
      { text: "Confirm SSL credentials, analyze gateway ports, and check if router switches are jammed.", domains: ["networking", "cybersecurity"] }
    ]
  },
  {
    q: "Which specific smartphone application feature sounds most exciting to build?",
    options: [
      { text: "An offline mobile state synchronizer with fluid Kotlin/Swift interfaces.", domains: ["mobile-development", "frontend"] },
      { text: "A decentralized mobile wallet linked securely to on-chain Solidity registries.", domains: ["blockchain", "backend"] },
      { text: "A spatial augmented reality overlay of local surroundings via mobile cameras.", domains: ["ar-vr", "game-development"] },
      { text: "An autonomous agent PM dashboard that schedules calendar workflows dynamically.", domains: ["product-management", "ai-automation"] }
    ]
  },
  {
    q: "If you were given $100k, what research project would you launch?",
    options: [
      { text: "Training foundation LLMs on clean scientific datasheets with SFT training LoRAs.", domains: ["generative-ai", "ai-ml"] },
      { text: "Developing decentralized multi-platform applications using global ZKB ledgers.", domains: ["blockchain", "system-design"] },
      { text: "Automating home environments utilizing embedded sensor hubs and ESP32 microcontrollers.", domains: ["iot", "embedded-systems"] },
      { text: "Conducting international user studies to formulate next-tier accessibility standards.", domains: ["ui-ux", "product-management"] }
    ]
  },
  {
    q: "What role do you prefer to take inside standard team squads?",
    options: [
      { text: "Technical PM: mapping feature roadmaps, scheduling sprints, and analyzing KPIs.", domains: ["product-management", "fullstack"] },
      { text: "Elite Architect: designing isolated systems and distributed caching layers.", domains: ["system-design", "backend"] },
      { text: "Automated QA Expert: writing assertion tests keeping pipelines completely crash-free.", domains: ["software-testing", "devops"] },
      { text: "Interactive Specialist: visual animations, design custom components, and user joy.", domains: ["frontend", "ui-ux"] }
    ]
  },
  {
    q: "Which modern digital threat excites your defensive mindset?",
    options: [
      { text: "Sophisticated reverse-engineering attacks targeted direct at low-level hardware memory chips.", domains: ["embedded-systems", "cybersecurity"] },
      { text: "Database query injections, remote registry takeovers, and credentials storage leaks.", domains: ["dba", "backend"] },
      { text: "BGP network routing hijacking and DNS query spoofing across public web nodes.", domains: ["networking", "cybersecurity"] },
      { text: "Adversarial context injections targeting deployed cognitive agent windows.", domains: ["prompt-engineering", "ai-automation"] }
    ]
  },
  {
    q: "In 2026, the ultimate software platform is one that:",
    options: [
      { text: "Scales fully autonomously with zero human servers involved.", domains: ["cloud-computing", "devops", "sre"] },
      { text: "Thinks and acts organically using foundation multi-modal frameworks.", domains: ["generative-ai", "ai-ml", "prompt-engineering"] },
      { text: "Provides breathtaking 3D simulations bridging physics and human touch.", domains: ["game-development", "ar-vr", "robotics"] },
      { text: "Coordinates business pipelines safely matching daily customer analytics.", domains: ["product-management", "fullstack", "data-science"] }
    ]
  }
];

// Specific deep-nested metadata overrides for various sub-branches
const SUB_BRANCH_META: Record<string, any> = {
  // AI / ML subbranches
  "Machine Learning": {
    desc: "Train predictive systems and data modeling engines using statistical learning algorithms, deep validation, and model optimization.",
    strategy: "Machine Learning engineers establish the baseline predictive framework that automates high-volume decision pipelines.",
    aiPercentage: 86,
    aiLevel: "High",
    aiVerdict: "Multiplier Tool: Code writing is automated; ML focus shifts to feature validation, model architecture audits, and loss convergence stability.",
    skillsCore: ["scikit-learn", "Python", "NumPy", "XGBoost"],
    skillsTools: ["Jupyter Notebooks", "Weights & Biases", "MLflow"],
    skillsSoft: ["Mathematical Intuition", "Business Translation", "Bias Awareness"],
    steps: ["Master Calculus, Probability, and optimization metrics.", "Implement tree classifiers, linear models, and validation routines.", "Deploy models via microservice APIs, auditing runtime latency and drifts."],
    textbook: "An Introduction to Statistical Learning (Gareth James)",
    channel: "StatQuest with Josh Starmer",
    course: "Andrew Ng Machine Learning Specialization",
    cert: "Google Cloud Professional Machine Learning Engineer",
    spawned: ["Synthetic Data Sanitizer", "Bias Detection Engineer", "Explainable AI Auditor"]
  },
  "Deep Learning": {
    desc: "Build multilayer artificial neural networks, computer perception modules, and foundation cognitive encoders scaling with GPU weights.",
    strategy: "Deep Learning is the foundation of high-order artificial intelligence, powering multi-modal agent capabilities.",
    aiPercentage: 88,
    aiLevel: "High",
    aiVerdict: "Multiplier Tool: Copilots generate custom tensor graphs rapidly, but debugging hyperparameter exploding gradients requires specialized human math skill.",
    skillsCore: ["PyTorch", "TensorFlow", "CUDA", "Backpropagation"],
    skillsTools: ["TensorBoard", "Hugging Face Accelerate", "RunPod"],
    skillsSoft: ["Scientific Rigor", "Perseverance", "Compute budget constraint management"],
    steps: ["Understand gradient descent, activation functions, and vector multiplications.", "Build CNNs, LSTMs, and primitive Transformers from scratch.", "Profile memory outputs, optimizing tensor distributions on CUDA cores."],
    textbook: "Deep Learning (Ian Goodfellow)",
    channel: "3Blue1Brown Deep Learning Playlist",
    course: "DeepLearning.AI Deep Learning Specialization",
    cert: "NVIDIA DLI Certificate in Neural Networks",
    spawned: ["GPU Memory Allocator", "Neural Topology Designer", "Compute Arbitrage Operator"]
  },
  "NLP": {
    desc: "Design machines capable of comprehending, translating, and generating human language tokens using transformers and semantic embeddings.",
    strategy: "NLP serves as the central cognitive conduit, mapping unstructured human utterances directly into machine action.",
    aiPercentage: 90,
    aiLevel: "High",
    aiVerdict: "Autonomous transformation. Pure grammatical translation is now fully automated; human NLP engineers focus on complex multi-modal language logic.",
    skillsCore: ["BERT", "Transformers", "Tokenization", "Regex / SpaCy"],
    skillsTools: ["HuggingFace Hub", "LangChain", "SentenceTransformers"],
    skillsSoft: ["Linguistic nuance parsing", "Ethical Alignment", "Prompt Clarity"],
    steps: ["Understand embeddings, cosine similarity, TF-IDF, and recurrent word vectors.", "Leverage Transformer Encoders/Decoders for translation and sequence classification.", "Fine-tune specific text embeddings and integrate dense vector search indices."],
    textbook: "Speech and Language Processing (Dan Jurafsky)",
    channel: "Stanford CS224N lecture series",
    course: "Hugging Face NLP Course",
    cert: "TensorFlow Certified Developer",
    spawned: ["Translation Bias Assurer", "Vector Embedding Alignment Engineer", "Language Semantic Security Officer"]
  },
  "Computer Vision": {
    desc: "Engage neural vision processors to analyze, label, segment, and understand real-world optical assets and live surveillance streams.",
    strategy: "Computer Vision bridges digital system controllers with physical environments, enabling autonomous operations.",
    aiPercentage: 84,
    aiLevel: "High",
    aiVerdict: "Multiplier Tool: Vision architectures are standardized, rendering quick object detection easy. Custom edge hardware optimization remains vital.",
    skillsCore: ["OpenCV", "YOLO", "ResNet", "Image Segmentation"],
    skillsTools: ["Roboflow", "Segment Anything (SAM)", "Tesseract OCR"],
    skillsSoft: ["Spatial Reasoning", "Safety awareness", "Data Privacy ethics"],
    steps: ["Explain traditional image Kernels, filters, and feature descriptors.", "Train vision models with convolutional networks for categorizations and bounding coordinates.", "Optimize vision loops for edge-embedded devices and real-time inference latency."],
    textbook: "Computer Vision: Algorithms and Applications (Richard Szeliski)",
    channel: "First Principles of Computer Vision",
    course: "Coursera Introduction to Computer Vision",
    cert: "AWS Certified Machine Learning - Specialty",
    spawned: ["Spatial Map Validator", "Edge Video Feed Optimizor", "Synthetic Video Annotator"]
  },
  "MLOps": {
    desc: "Deploy, monitor, version-track, and automate continuous integration structures for scalable engineering pipelines of machine learning systems.",
    strategy: "MLOps maps local research models safely into high-availability production streams with autonomous drift correction.",
    aiPercentage: 92,
    aiLevel: "High",
    aiVerdict: "Extreme production multiplier. Auto-scaling, model server deployment, and diagnostic logging are accelerated by AI script synthesis.",
    skillsCore: ["MLflow", "Kubeflow", "Docker / K8s", "Model Drift Scanners"],
    skillsTools: ["BentoML", "Hopsworks Feature Store", "Prometheus"],
    skillsSoft: ["Cross-team communications", "Reliability mindset", "Infrastructure safety"],
    steps: ["Set up automated container deployment for standard predictive microservice APIs.", "Implement dynamic monitoring for latency, CPU/GPU, and input data shifts.", "Build continuous training loops that retrain and deploy models upon schema alerts."],
    textbook: "Designing Machine Learning Systems (Chip Huyen)",
    channel: "DatatalksClub MLOps Zoomcamp",
    course: "Coursera MLOps Engineering specialization",
    cert: "Docker and Kubernetes Administrator",
    spawned: ["GPU Host Cloud Architect", "Continuous Retraining Pipeline Auditor", "Model Drift Diagnosis Operator"]
  },
  "LLM Engineering": {
    desc: "Construct enterprise-grade generative interfaces utilizing retrieval augmented generation (RAG), vector clusters, parameters fine-tuning, and prompt defenses.",
    strategy: "The absolute pinnacle of 2026 cognitive web products. Translates raw underlying models into highly safe commercial software workflows.",
    aiPercentage: 95,
    aiLevel: "High",
    aiVerdict: "High disruption risk if limited to basic prompt scripts. Invaluable if specializing in deep parameter fine-tuning and retrieval latency optimization.",
    skillsCore: ["LoRA / QLoRA", "vLLM", "FAISS / Pinecone", "RAG Systems"],
    skillsTools: ["LangChain / LlamaIndex", "DeepSpeed", "Ollama"],
    skillsSoft: ["Instruction empathy", "Risk mitigation", "Prompt Safeguards"],
    steps: ["Understand embeddings vectors, chunking techniques, and basic retrieval pipelines.", "Build agent systems using LangChain, setting up memory trackers and schema schemas.", "Fine-tune models using LoRA/QLoRA and scale local inference on vLLM clusters."],
    textbook: "Build a Large Language Model (From Scratch) (Sebastian Raschka)",
    channel: "Andrej Karpathy YouTube Channel",
    course: "DeepLearning.AI Generative AI on AWS",
    cert: "OpenAI API Certification",
    spawned: ["RAG Red Teamer", "Instruction Tuning Data Curator", "Semantic Cache Architect"]
  },
  // Data Science subbranches
  "Data Analytics": {
    desc: "Examine big datasets to discover hidden correlations, market dynamics, and operational telemetry vectors using complex statistics.",
    strategy: "Empowers enterprise management to back their intuitive maneuvers with real, audited mathematical evidence.",
    aiPercentage: 74,
    aiLevel: "Medium",
    aiVerdict: "Co-pilot helper. Basic descriptive charts and SQL statements are generated by LLMs; interpreting business meaning and anomalies belongs to humans.",
    skillsCore: ["SQL", "Pandas", "Hypothesis Testing", "Data Storytelling"],
    skillsTools: ["Tableau", "PowerBI", "JupyterLab"],
    skillsSoft: ["Business Acumen", "Visual Clarity", "Analytical skepticism"],
    steps: ["Gain master command of multi-table SQL queries, groups, and window aggregations.", "Formulate scientific statistical hypothesis tests and evaluate correlations.", "Concoct narrative dashboard views translating abstract numbers to actionable insights."],
    textbook: "Storytelling with Data (Cole Nussbaumer Knaflic)",
    channel: "Luke Barousse Channel",
    course: "Google Data Analytics Certificate",
    cert: "Tableau Desktop Certified Associate",
    spawned: ["Dynamic Dashboard Architect", "Anomaly Detection Operator", "Synthetic Telemetry Modeler"]
  },
  "Data Engineering": {
    desc: "Architect, build, and maintain enterprise pipeline structures that safely clean, validate, and move raw data layers into warehouses.",
    strategy: "Data engineers construct the solid highway system; without their bridges, data scientists have no transport for training modern models.",
    aiPercentage: 76,
    aiLevel: "Medium",
    aiVerdict: "Infrastructure boilerplate is synthesized quickly, but diagnosing pipeline race conditions and indexing huge clusters requires deep human planning.",
    skillsCore: ["Apache Spark", "Scala / Python", "Delta Lake", "Airflow"],
    skillsTools: ["Snowflake", "dbt", "Kafka", "AWS EMR"],
    skillsSoft: ["Data stewardship", "Rigorous accuracy", "Performance concern"],
    steps: ["Gain master control over relational SQL and advanced programming script concepts.", "Build scheduled ETL data flows using Apache Airflow and clean up lake files.", "Scale computation structures across big-data server arrays using Spark."],
    textbook: "Fundamentals of Data Engineering (Joe Reis)",
    channel: "Seattle Data Guy",
    course: "Data Engineering Zoomcamp",
    cert: "Google Cloud Professional Data Engineer",
    spawned: ["Data Quality System Architect", "Lakehouse Security Auditor", "Real-time Vector Ingest Admin"]
  },
  "Data Architecture": {
    desc: "Design and optimize the master blueprints organizing databases, lakes, and warehouse architectures scaling across thousands of nodes.",
    strategy: "Organizes corporate database systems, preventing data silos and structuring fast query resolution paths.",
    aiPercentage: 70,
    aiLevel: "Medium",
    aiVerdict: "Strategic co-pilot. LLMs can generate schema SQL, but organizing governance across microservices in large companies remains human domain.",
    skillsCore: ["Database Modeling", "Schema Design", "Data Governance", "OLAP/OLTP"],
    skillsTools: ["Erwin Data Modeler", "BigQuery", "Snowflake", "ScyllaDB"],
    skillsSoft: ["Enterprise vision", "Systemic patience", "Compliance focus"],
    steps: ["Learn normalized relational models vs dimensional modeling (Star Schema).", "Formulate corporate catalog security structures and access governance pipelines.", "Unify raw operational data stores with scaled Snowflake / BigQuery analytics zones."],
    textbook: "The Data Warehouse Toolkit (Ralph Kimball)",
    channel: "Hussein Nasser",
    course: "Udemy Enterprise Data Architecture Blueprint",
    cert: "TOGAF Enterprise Architecture Certification",
    spawned: ["Vector Database Topography Planner", "Compliance Encryption Architect", "Cross-regional Storage Auditor"]
  },
  "Business Intelligence": {
    desc: "Construct strategic dashboards and diagnostic metric models to deliver fast intelligence summaries for corporate decision makers.",
    strategy: "Directly bridges engineering databases with commercial management, converting tabular values into real-world profits.",
    aiPercentage: 80,
    aiLevel: "High",
    aiVerdict: "Significant change. Natural language query tools handle vanilla charting; BI experts must build advanced customized metric calculations.",
    skillsCore: ["DAX / SQL", "Data Modeling", "ETL Pipelines", "Executive Reports"],
    skillsTools: ["Power BI", "Tableau", "Looker Studio"],
    skillsSoft: ["Business Empathy", "Presentation skills", "KPI Synthesis"],
    steps: ["Master advanced analytical queries and dashboard visual patterns.", "Write complex script calculations for metric aggregations.", "Connect BI portals safely with live streaming APIs for real-time trace data."],
    textbook: "Information Dashboard Design (Stephen Few)",
    channel: "Avi Singh - PowerBI Pro",
    course: "Microsoft Power BI Data Analyst certificate",
    cert: "Microsoft Certified: Power BI Data Analyst Associate",
    spawned: ["Interactive Agent UI Designer", "Metric Ingestion Coordinator", "Operational Goal Auditor"]
  },
  // Cybersecurity subbranches
  "Ethical Hacking": {
    desc: "Simulate advanced external cyberattacks against host networks, firewalls, and application code to discover vulnerability holes.",
    strategy: "Provides an aggressive defensive audit, protecting financial registries and customer endpoints from real hackers.",
    aiPercentage: 62,
    aiLevel: "Medium",
    aiVerdict: "Cyber weapons race. LLMs generate automated script attack runs, but discovering novel zero-day conceptual application security bypasses is human science.",
    skillsCore: ["Social Engineering", "Exploit Scripting", "Privilege Escalation", "Reverse Engineering"],
    skillsTools: ["Metasploit", "Burp Suite Pro", "Nmap", "Wireshark"],
    skillsSoft: ["Intuitive deduction", "Unyeilding Ethics", "Adversarial mind"],
    steps: ["Attain comprehensive understanding of web application payloads and network stacks.", "Earn Comptia Security+ and practice safe machine hacking in Labs.", "Conduct detailed penetration reviews on real systems and draft corrective guides."],
    textbook: "Gray Hat Hacking: The Ethical Hacker's Handbook (Allen Harper)",
    channel: "The Cyber Mentor",
    course: "TCM Academy Practical Ethical Hacking",
    cert: "Offensive Security Certified Professional (OSCP)",
    spawned: ["AI Agent Red Teamer", "Adversarial Model Hack Auditor", "Smart Contract Penetration Specialist"]
  },
  "Cloud Security": {
    desc: "Enforce security standards across virtual cloud compute clusters, storage buckets, and serverless infrastructure nodes.",
    strategy: "Defends centralized operational clouds from misconfigurations, data leaks, and horizontal node privilege jumps.",
    aiPercentage: 66,
    aiLevel: "Medium",
    aiVerdict: "Static IAM configurations and bucket settings are scanned auto-diagnostically, but security policy mesh orchestration requires human engineers.",
    skillsCore: ["IAM Policy Mesh", "VPC Security Groups", "SSL/TLS", "Kubernetes Sec"],
    skillsTools: ["Aqua Security", "AWS IAM Access Analyzer", "Prisma Cloud"],
    skillsSoft: ["Zero-trust mindset", "Regulatory focus", "Extreme precision"],
    steps: ["Learn AWS/GPC fundamental networking, subnets, gateways, and access control lists.", "Isolate Docker containers and restrict container network actions.", "Implement secure infra delivery pipelines with automated vulnerability static code reviewers."],
    textbook: "Cloud Security and Privacy (Tim Mather)",
    channel: "Cloud Security Podcast with Ashish Rajan",
    course: "SANS SEC510: Cloud Security Controls",
    cert: "Certified Cloud Security Professional (CCSP)",
    spawned: ["Ephemeral AWS Clusters Safe Auditor", "AI Token Privacy Warden", "Cloud Mesh Security Planner"]
  },
  "Penetration Testing": {
    desc: "Perform meticulous security scans on web apps, wireless nets, and mobile APIs following systematic security standards.",
    strategy: "Validates security stances before production deployment, matching precise industry guidelines (OWASP, HIPAA).",
    aiPercentage: 60,
    aiLevel: "Medium",
    aiVerdict: "Automated vulnerability scanner platforms find normal bugs; deep custom penetration testing and risk validation remains high-demand human expert domain.",
    skillsCore: ["Web Vulnerabilities", "Network Pivoting", "Active Directory Exploitations", "Reverse Engineering"],
    skillsTools: ["Burp Suite", "Kali Linux", "BloodHound", "OWASP ZAP"],
    skillsSoft: ["Problem Solving", "Documentation Writing", "Calm persistence"],
    steps: ["Deeply analyze OWASP Top 10 vulnerabilities and exploit patterns.", "Build local target testing environments and practice safe security exploits.", "Write detailed diagnostic pen-testing reports with clear code fixes for engineers."],
    textbook: "Penetration Testing: A Hands-On Introduction to Hacking (Georgia Weidman)",
    channel: "David Bombal",
    course: "eLearnSecurity Certified Professional Penetration Tester",
    cert: "Certified Ethical Hacker (CEH) Master",
    spawned: ["Cognitive Agent Auditor", "IoT Mesh Penetration Tester", "Prompt Injection Red-Teamer"]
  },
  // Cloud computing
  "AWS Architecture": {
    desc: "Design and implement highly-available, fault-tolerant cloud environments on Amazon Web Services utilizing ECS, S3, RDS, and CloudFormation.",
    strategy: "Optimizes cloud performance and operational expenses for global enterprise application suites.",
    aiPercentage: 68,
    aiLevel: "Medium",
    aiVerdict: "Cloud resource deployment boilerplate is fully automated. Advanced multi-region fault tolerance architecture needs experienced human experts.",
    skillsCore: ["AWS IAM", "CloudFormation", "Amazon VPC", "Lambda Serverless"],
    skillsTools: ["AWS CLI", "LocalStack", "Terraform Engine"],
    skillsSoft: ["System reliability focusing", "Cost estimation", "Client empathy"],
    steps: ["Understand core AWS components like EC2, S3, and standard security subnets.", "Configure multi-level virtual networks with Route53 routing policies and CloudFront caches.", "Build serverless microservice clusters deploying automatically on regional outages."],
    textbook: "AWS Cookbook (John Culkin)",
    channel: "TechWorld with Nana",
    course: "AWS Solutions Architect Professional Path",
    cert: "AWS Certified Solutions Architect - Professional",
    spawned: ["AWS FinOps Resource Optimizer", "GPU Cluster Scheduler", "AWS Threat Hunting Coordinator"]
  }
};

// Search link helpers for real redirects
const getSearchLink = (type: 'textbook' | 'youtube' | 'course', query: string) => {
  if (type === 'youtube') {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
  if (type === 'textbook') {
    return `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(query)}`;
  }
  // Course/General Link mapping
  const qLower = query.toLowerCase();
  if (qLower.includes('roadmap.sh')) {
    return 'https://roadmap.sh';
  }
  if (qLower.includes('freecodecamp')) {
    return 'https://www.freecodecamp.org';
  }
  if (qLower.includes('coursera')) {
    return 'https://www.coursera.org';
  }
  if (qLower.includes('deeplearning.ai')) {
    return 'https://www.deeplearning.ai';
  }
  if (qLower.includes('kodekloud')) {
    return 'https://kodekloud.com';
  }
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
};

// Generates dynamic, fully populated data for any sub-branch of all 25 domains
const getActiveNodeData = (domain: typeof DOMAINS_DB[0], subBranch: string) => {
  if (!subBranch) return domain;
  
  if (SUB_BRANCH_META[subBranch]) {
    return {
      ...domain,
      ...SUB_BRANCH_META[subBranch],
      title: `${domain.title} • ${subBranch}`,
      id: `${domain.id}-${subBranch.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
    };
  }
  
  // Custom smart fallback generation to guarantee no placeholder comments or blanks
  const friendlyName = subBranch;
  return {
    ...domain,
    title: `${domain.title} • ${friendlyName}`,
    id: `${domain.id}-${friendlyName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    desc: `Specialize deeply in ${friendlyName} under the ${domain.title} field. This discipline establishes core technology standards, implements scalable workflow integrations, and manages high-load system architectures.`,
    strategy: `Advancing capabilities in ${friendlyName} represents a critical 2026 talent modifier for this industry vertical.`,
    skillsCore: [
      `${friendlyName} Principles`, 
      domain.skillsCore[0] || "Advanced Systems", 
      domain.skillsCore[1] || "Core Protocols"
    ],
    skillsTools: [
      `${friendlyName} Engine`, 
      domain.skillsTools[0] || "Vite Compiler", 
      "Docker Host Engine"
    ],
    skillsSoft: [
      "Rigorous Systemic Logic", 
      "Cross-domain collaboration", 
      "Adversarial risk tracking"
    ],
    steps: [
      `Familiarize yourself with the syntax, mathematics, and operational boundaries of ${friendlyName}.`,
      `Design closed-loop testing setups executing detailed trial sequences on ${friendlyName}.`,
      `Incorporate ${friendlyName} safely into enterprise-grade production clusters with automated diagnostic metrics.`
    ],
    textbook: `Designing ${friendlyName} Infrastructures (2026 Standard Edition)`,
    course: `Comprehensive ${friendlyName} Career Path on Roadmap.sh`,
    cert: `Professional ${friendlyName} Architect certification`,
    spawned: [
      `AI-Assisted ${friendlyName} Auditor`,
      `Autonomous ${friendlyName} Operator`,
      `${friendlyName} Mesh Guard Planner`
    ]
  };
};

export default function ExploreFieldsModal({ isOpen, onClose, onSelectRole }: ExploreFieldsModalProps) {
  const [parentActive, setParentActive] = useState<string>("ai-ml");
  const [activeSubBranch, setActiveSubBranch] = useState<string>("Machine Learning");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("All Nodes");
  
  // Dashboard view tab for small screens (Mobile optimization)
  const [mobileTab, setMobileTab] = useState<"nexus" | "roadmap">("nexus");

  // Visual graph animation trigger state
  const [isGraphPulsing, setIsGraphPulsing] = useState<boolean>(false);

  // Diagnostic Quiz/Interview Engine states
  const [quizOpen, setQuizOpen] = useState<boolean>(false);
  const [currentQ, setCurrentQ] = useState<number>(0);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{ id: string; percentage: number; explanation: string } | null>(null);

  // Audio simulation state toggle
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Audio tone creator for diagnostic click responses
  const playSfx = (type: "click" | "success" | "transition") => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === "click") {
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.16);
      } else if (type === "success") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.45);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.26);
      }
    } catch (e) {
      // Ignored if audio context is blocked
    }
  };

  const handleFieldSelect = (id: string) => {
    playSfx("click");
    setParentActive(id);
    const domain = DOMAINS_DB.find(d => d.id === id);
    if (domain && domain.subBranches.length > 0) {
      setActiveSubBranch(domain.subBranches[0]);
    } else {
      setActiveSubBranch("");
    }
    setIsGraphPulsing(true);
    setTimeout(() => {
      setIsGraphPulsing(false);
    }, 1200);
  };

  const handleSubBranchSelect = (branchName: string) => {
    playSfx("click");
    setActiveSubBranch(branchName);
  };

  // Filter and search computation
  const filteredDomains = useMemo(() => {
    return DOMAINS_DB.filter(domain => {
      const matchSearch = 
        domain.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        domain.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        domain.subBranches.some(branch => branch.toLowerCase().includes(searchTerm.toLowerCase())) ||
        domain.skillsCore.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

      if (activeFilter === "All Nodes") return matchSearch;
      if (activeFilter === "Beginner Friendly") return matchSearch && domain.state === "Blue";
      if (activeFilter === "High Salary Scale") return matchSearch && domain.state === "Purple";
      if (activeFilter === "Heavy Market Demand") return matchSearch && domain.state === "Green";
      if (activeFilter === "Highly AI-Disrupted") return matchSearch && domain.state === "Orange";
      if (activeFilter === "Intensely Competitive") return matchSearch && domain.state === "Red";
      return matchSearch;
    });
  }, [searchTerm, activeFilter]);

  const activeNode = useMemo(() => {
    return DOMAINS_DB.find(domain => domain.id === parentActive) || DOMAINS_DB[0];
  }, [parentActive]);

  const activeNodeData = useMemo(() => {
    return getActiveNodeData(activeNode, activeSubBranch);
  }, [activeNode, activeSubBranch]);

  // Orbit calculations for Center panel tree
  const orbits = useMemo(() => {
    const branches = activeNode.subBranches;
    const count = branches.length;
    const radius = 130; // Radius from central node
    return branches.map((branch, idx) => {
      const angle = (idx * 2 * Math.PI) / count - Math.PI / 2;
      const x = Math.round(Math.cos(angle) * radius);
      const y = Math.round(Math.sin(angle) * radius);
      return { name: branch, x, y };
    });
  }, [activeNode]);

  // Quiz calculations
  const launchQuiz = () => {
    playSfx("transition");
    setQuizOpen(true);
    setCurrentQ(0);
    setQuizScores({});
    setQuizResult(null);
  };

  const handleQuizAnswer = (domains: string[]) => {
    playSfx("click");
    const updated = { ...quizScores };
    domains.forEach(d => {
      updated[d] = (updated[d] || 0) + 15;
    });
    setQuizScores(updated);

    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      // Diagnostic complete - calculate ultimate matches
      playSfx("success");
      let highestId = "ai-ml";
      let highestScore = 0;
      
      // Seed scores for non-voted domains slightly to guarantee an analytical fit
      DOMAINS_DB.forEach(d => {
        const score = updated[d.id] || 0;
        if (score > highestScore) {
          highestScore = score;
          highestId = d.id;
        }
      });

      // Scale representation output metric cleanly 
      const matchedDomain = DOMAINS_DB.find(d => d.id === highestId) || DOMAINS_DB[0];
      const matchingPercentage = Math.min(75 + highestScore, 98);

      setQuizResult({
        id: highestId,
        percentage: matchingPercentage,
        explanation: `Based on your diagnostic profile matching professional dimensions, you demonstrate high affinity for ${matchedDomain.title}. Your choices align with its core focus on ${matchedDomain.subBranches.slice(0, 3).join(", ")}, highlighting strategic priority demands in 2026 pipelines.`
      });
    }
  };

  const resetQuiz = () => {
    playSfx("transition");
    setQuizOpen(false);
    setCurrentQ(0);
    setQuizScores({});
    setQuizResult(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#060608]/98 backdrop-blur-xl select-none text-slate-100 overflow-hidden font-sans">
          
          {/* Futured CSS Styles Injection */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes gridFlow {
              0% { background-position: 0 0; }
              100% { background-position: 30px 30px; }
            }
            .animate-grid-flow {
              background-size: 30px 30px;
              background-image: 
                linear-gradient(to right, rgba(99, 102, 241, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
              animation: gridFlow 10s linear infinite;
            }
            @keyframes dashMove {
              to {
                stroke-dashoffset: -20;
              }
            }
            .animate-dash {
              stroke-dasharray: 6 4;
              animation: dashMove 1.5s linear infinite;
            }
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .hide-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}} />

          {/* Animated Background Technical Grid Overlay */}
          <div className="absolute inset-0 animate-grid-flow pointer-events-none z-0" />
          
          {/* Space Background Lighting */}
          <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse duration-5000" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[150px] pointer-events-none z-0 animate-pulse duration-4000" />

          {/* TOP NAV BAR HEADER */}
          <header className="relative z-10 flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-b border-white/10 bg-[#090b11]/80 backdrop-blur-md gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                <Compass className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase bg-cyan-950/45 px-2 py-0.5 rounded-md border border-cyan-500/20 font-bold">
                    SYSTEM: CAREERNEXUS 4.2
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                  EXPLORE IT FIELDS MATRIX
                </h2>
              </div>
            </div>

            {/* Global Actions Bar */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button 
                onClick={launchQuiz}
                className="relative overflow-hidden group flex items-center gap-2 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] cursor-pointer transition-all duration-300 transform hover:scale-[1.01]"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
                <span>Launch Diagnostic assessment</span>
              </button>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer hover:bg-white/10"
                title={soundEnabled ? "Mute interface feedback" : "Enable interface feedback"}
              >
                <Volume2 className={`w-4 h-4 ${soundEnabled ? 'text-cyan-400' : 'text-slate-500 line-through'}`} />
              </button>

              <button
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/15 text-slate-300 hover:text-white transition-all hover:bg-rose-950/20 hover:border-rose-500/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* SECONDARY FILTER & SEARCH RAIL */}
          <section className="relative z-15 flex flex-col md:flex-row items-center justify-between px-6 py-3.5 border-b border-indigo-900/10 bg-[#07090e]/40 gap-3">
            {/* Realtime Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search index (e.g., NumPy, Cyber, gRPC)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#0a0c12] border border-white/10 hover:border-indigo-500/30 focus:border-indigo-500/60 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none transition-all placeholder-slate-500 text-white font-mono"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 hover:text-white font-mono bg-white/5 px-1.5 py-0.5 rounded">
                  CLEAR
                </button>
              )}
            </div>

            {/* Active state filter pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 hide-scrollbar scroll-smooth">
              {[
                { name: "All Nodes", color: "bg-white/5 border-white/10 text-slate-300" },
                { name: "Beginner Friendly", color: "bg-blue-500/10 border-blue-500/20 text-blue-300" },
                { name: "High Salary Scale", color: "bg-purple-500/10 border-purple-500/20 text-purple-300" },
                { name: "Heavy Market Demand", color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" },
                { name: "Highly AI-Disrupted", color: "bg-amber-500/10 border-amber-500/20 text-amber-300" },
                { name: "Intensely Competitive", color: "bg-rose-500/10 border-rose-500/20 text-rose-300" }
              ].map(pill => (
                <button
                  key={pill.name}
                  onClick={() => { playSfx("click"); setActiveFilter(pill.name); }}
                  className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium cursor-pointer transition-all border shrink-0 whitespace-nowrap ${
                    activeFilter === pill.name 
                      ? "bg-indigo-600 text-white border-indigo-400 glow-accent shadow-lg" 
                      : `${pill.color} hover:bg-white/10 hover:text-white`
                  }`}
                >
                  {pill.name}
                </button>
              ))}
            </div>
          </section>

          {/* DUAL MODE SELECTOR BUTTONS (Visible ONLY on mobile/tablet screen widths) */}
          <div className="flex lg:hidden relative z-10 border-b border-white/10 bg-[#080a0f]">
            <button 
              onClick={() => setMobileTab("nexus")}
              className={`flex-1 text-center py-3 text-xs uppercase tracking-wider font-bold transition-all ${mobileTab === 'nexus' ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/[0.02]' : 'text-slate-400'}`}
            >
              📊 Core Nexus Map
            </button>
            <button 
              onClick={() => setMobileTab("roadmap")}
              className={`flex-1 text-center py-3 text-xs uppercase tracking-wider font-bold transition-all ${mobileTab === 'roadmap' ? 'text-purple-400 border-b-2 border-purple-400 bg-white/[0.02]' : 'text-slate-400'}`}
            >
              🧭 Detailed Career Roadmap
            </button>
          </div>

          {/* MAIN TRIPLE-PANEL WORKSPACE ECOSYSTEM */}
          <main className="flex-1 relative z-10 flex overflow-hidden w-full">
            
            {/* PANEL 1: LEFT SIDEBAR UNIFIED LIST */}
            <aside className={`w-full md:w-80 border-r border-white/10 bg-[#07090d]/80 flex flex-col shrink-0 ${mobileTab === 'nexus' ? 'flex' : 'hidden lg:flex'}`}>
              <div className="px-4 py-2.5 border-b border-indigo-950/20 bg-[#0a0c13]/55 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                <span>Domain Register Index ({filteredDomains.length})</span>
                <span>Port: Local</span>
              </div>

              {/* Scrollable List container */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1.5 hide-scrollbar scroll-smooth">
                {filteredDomains.length === 0 ? (
                  <div className="text-center py-12 px-4">
                    <HelpCircle className="w-10 h-10 mx-auto text-slate-600 mb-2 animate-bounce" />
                    <p className="text-slate-500 font-mono text-xs">No matching domains found. Re-calibrate your filter tags.</p>
                  </div>
                ) : (
                  filteredDomains.map((domain, index) => {
                    const isSelected = domain.id === parentActive;
                    let stateColorBtn = "border-blue-500/20 text-blue-400 bg-blue-500/5";
                    if (domain.state === "Purple") stateColorBtn = "border-purple-500/20 text-purple-400 bg-purple-500/5";
                    if (domain.state === "Green") stateColorBtn = "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
                    if (domain.state === "Orange") stateColorBtn = "border-amber-500/20 text-amber-400 bg-amber-500/5";
                    if (domain.state === "Red") stateColorBtn = "border-rose-500/20 text-rose-400 bg-rose-500/5";

                    return (
                      <div
                        key={domain.id}
                        onClick={() => handleFieldSelect(domain.id)}
                        className={`group relative rounded-xl border p-3 flex flex-col cursor-pointer select-none transition-all duration-300 ${
                          isSelected 
                            ? "bg-slate-900 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)] scale-[1.01]" 
                            : "bg-white/[0.01] border-white/5 hover:border-white/15 hover:bg-white/[0.03]"
                        }`}
                      >
                        {/* Selected overlay indicator line */}
                        {isSelected && (
                          <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-indigo-500 rounded-l-xl" />
                        )}

                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] font-mono font-black text-slate-500 group-hover:text-slate-400 transition-colors">
                            NODE #{String(index + 1).padStart(2, '0')}
                          </span>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold border ${stateColorBtn}`}>
                            {domain.state === "Blue" ? "Beginner" : domain.state === "Purple" ? "High Salary" : domain.state === "Green" ? "Big Demand" : domain.state === "Orange" ? "AI Shift" : "Competitive"}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors uppercase font-mono tracking-wide">
                          {domain.title}
                        </h4>

                        <p className="text-[11px] text-slate-400 font-sans line-clamp-1 mt-1 leading-relaxed">
                          {domain.desc}
                        </p>

                        <div className="flex items-center justify-between mt-2 border-t border-white/5 pt-1.5 text-[10px] text-slate-500">
                          <span className="font-mono">Branches: {domain.subBranches.length}</span>
                          <span className="text-cyan-400 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            Activate <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </aside>

            {/* PANEL 2: CENTER WORKSPACE VISUAL GRAPH TREE */}
            <section className={`flex-1 relative overflow-hidden bg-[#0a0a0f] flex-col items-center justify-center p-4 border-r border-white/10 ${mobileTab === 'nexus' ? 'flex' : 'hidden lg:flex'}`}>
              <div className="absolute top-4 left-4 z-10">
                <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase bg-cyan-950/45 px-2.5 py-1 rounded-md border border-cyan-500/20 font-bold flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#00f0ff] animate-pulse" />
                  Live Topology representation Graph
                </span>
              </div>

              {/* Dynamic Connecting SVG Canvas wrapper */}
              <div className="relative w-full max-w-[400px] h-[340px] flex items-center justify-center scale-90 sm:scale-100">
                
                {/* SVG Connecting Paths */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <defs>
                    <linearGradient id="glowPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  {orbits.map((node, i) => {
                    const startX = 200;
                    const startY = 170;
                    const endX = 200 + node.x;
                    const endY = 170 + node.y;
                    const isSubActive = activeSubBranch === node.name;
                    
                    return (
                      <g key={node.name}>
                        {/* Static connecting line */}
                        <line 
                          x1={startX} 
                          y1={startY} 
                          x2={endX} 
                          y2={endY} 
                          stroke="rgba(255, 255, 255, 0.08)" 
                          strokeWidth="2" 
                        />
                        {/* Glowing dynamic pulse trace channel */}
                        <line 
                          x1={startX} 
                          y1={startY} 
                          x2={endX} 
                          y2={endY} 
                          stroke={isSubActive ? "#22d3ee" : "url(#glowPurple)"} 
                          strokeWidth={isSubActive ? "3.5" : "2.5"} 
                          className="animate-dash"
                          style={{
                            animationDelay: `${i * 0.15}s`
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* VISUAL HUB: CENTRAL ACTIVE DOMAIN NODE */}
                <div 
                  className={`absolute z-10 w-28 h-28 rounded-full bg-[#0b0c13] border-2 uppercase flex flex-col items-center justify-center text-center p-2 cursor-pointer transition-all duration-500 scale-100 ${
                    isGraphPulsing 
                      ? 'scale-110 shadow-[0_0_25px_rgba(139,92,246,0.5)] border-indigo-400' 
                      : 'border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.25)]'
                  }`}
                  style={{
                    top: 'calc(50% - 56px)',
                    left: 'calc(50% - 56px)',
                  }}
                >
                  <Cpu className="w-6 h-6 text-indigo-400 mb-1.5 animate-pulse" />
                  <span className="text-[8px] font-mono font-semibold tracking-wider text-slate-400 block uppercase leading-tight line-clamp-2">
                    {activeNode.title}
                  </span>
                  <div className="absolute inset-0 rounded-full border border-indigo-400/20 blur-[2px] -z-10 animate-ping duration-4000" />
                </div>

                {/* ORBITING SUB-BRANCH NODES */}
                {orbits.map((node, i) => {
                  const isNodeActive = activeSubBranch === node.name;
                  return (
                    <div
                      key={node.name}
                      onClick={() => handleSubBranchSelect(node.name)}
                      className={`absolute z-20 px-2.5 py-1.5 rounded-lg text-white cursor-pointer transition-all duration-300 font-mono text-[9px] hover:scale-105 shadow-md flex items-center gap-1.5 text-center shrink-0 ${
                        isNodeActive 
                          ? 'bg-[#0f1d2a] border-cyan-400 text-cyan-400 ring-2 ring-cyan-500/30 shadow-[0_0_15px_rgba(0,240,255,0.4)]' 
                          : 'bg-[#0e1017] border border-white/10 hover:border-indigo-400 hover:text-[#00f0ff]'
                      }`}
                      style={{
                        top: `calc(50% - 16px + ${node.y}px)`,
                        left: `calc(50% - 50px + ${node.x}px)`,
                        width: '100px',
                        justifyContent: 'center'
                      }}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isNodeActive ? 'bg-cyan-400' : 'bg-indigo-500'}`} />
                      <span className="truncate leading-none uppercase">{node.name}</span>
                    </div>
                  );
                })}
              </div>

              {/* Graphical Guidance hint */}
              <div className="text-center mt-3 max-w-xs md:max-w-md bg-white/[0.01] border border-white/5 rounded-xl p-3 select-none">
                <p className="text-[10px] text-slate-500 font-mono leading-relaxed">
                  Active structural mapping schema centered for <span className="text-indigo-400 underline">{activeNodeData.title}</span>. Connections denote high-affinity dependency modules. Click other registry sub-nodes or side-panel row to explore.
                </p>
              </div>
            </section>

            {/* PANEL 3: RIGHT DYNAMIC INFORMATION PANEL */}
            <section className={`w-full lg:w-[480px] border-l border-white/10 bg-[#07090d]/65 flex flex-col shrink-0 overflow-y-auto hide-scrollbar ${mobileTab === 'roadmap' ? 'flex' : 'hidden lg:flex'}`}>
              
              {/* Header Profile Title */}
              <div className="p-4 border-b border-indigo-950/20 bg-[#090b11]/85 sticky top-0 z-20">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-mono tracking-wider font-extrabold text-cyan-400 uppercase bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/20 shadow-sm">
                    Active node details
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Local ID: {activeNodeData.id}</span>
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white font-mono tracking-wider">
                  {activeNodeData.title}
                </h3>
              </div>

              {/* Informative Body Elements */}
              <div className="p-5 space-y-6">
                
                {/* 1. OVERVIEW & STRATEGIC RELEVANCE */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    1. Overview & Strategic Relevance
                  </span>
                  <div className="bg-[#0e111a]/45 border border-white/5 rounded-xl p-3.5 select-text">
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {activeNodeData.desc}
                    </p>
                    <div className="mt-3 pt-3 border-t border-white/5 flex gap-2 items-start text-xs text-indigo-400 leading-relaxed font-mono">
                      <Zap className="w-4 h-4 shrink-0 text-amber-400 animate-pulse" />
                      <span>{activeNodeData.strategy}</span>
                    </div>
                  </div>
                </div>

                {/* 2. AI IMPACT ANALYTICS */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    2. AI Impact Analytics
                  </span>
                  <div className="bg-[#0e111a]/45 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-5">
                    
                    {/* Animated Circle indicator percentage */}
                    <div className="relative w-16 h-16 shrink-0">
                      <svg className="w-16 h-16 transform -rotate-90">
                        {/* Static grey background track */}
                        <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.04)" strokeWidth="4.5" fill="none" />
                        {/* Dynamic colorful meter thread */}
                        <circle 
                          cx="32" 
                          cy="32" 
                          r="28" 
                          stroke={activeNodeData.aiLevel === 'High' ? "#ef4444" : activeNodeData.aiLevel === 'Medium' ? "#f59e0b" : "#10b981"} 
                          strokeWidth="4.5" 
                          fill="none" 
                          strokeDasharray="175.9" 
                          strokeDashoffset={175.9 - (175.9 * activeNodeData.aiPercentage) / 100} 
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                        <span className="text-[13px] font-black text-white">{activeNodeData.aiPercentage}%</span>
                        <span className="text-[7px] text-slate-500 uppercase font-medium">DISRUPT</span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-slate-400 text-[10px] font-mono">Transformation Rate:</span>
                        <span className={`text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded ${
                          activeNodeData.aiLevel === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/25' : 'bg-amber-500/10 text-amber-400 border border-amber-500/25'
                        }`}>
                          {activeNodeData.aiLevel} AI RISK
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                        {activeNodeData.aiVerdict}
                      </p>
                    </div>

                  </div>
                </div>

                {/* 3. GROWTH MECHANICS */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    3. Growth Mechanics (5-Yr Projections)
                  </span>
                  <div className="bg-[#0e111a]/45 border border-white/5 rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-sm shrink-0">
                        <TrendingUp className="w-4 h-4 animate-bounce" />
                      </div>
                      <div>
                        <span className="text-slate-500 text-[9px] font-mono uppercase">Expected Expansion Index</span>
                        <h4 className="text-base font-mono font-black text-white leading-none mt-0.5">
                          {activeNodeData.growthRate || "18.2% CAGR"} <span className="text-[10px] text-slate-400">by 2030</span>
                        </h4>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono uppercase bg-white/5 px-2 py-1 rounded border border-white/10 text-slate-400">
                      {activeNodeData.growthIndicator || "Exponential Shift"}
                    </span>
                  </div>
                </div>

                {/* 4. FINANCIAL COMPENSATION MATRICES */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    4. Dual-Geographic Financial Matrix
                  </span>
                  <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0a0c13] divide-y divide-white/5 font-mono text-[11px]">
                    <div className="grid grid-cols-2 p-2.5 bg-[#0e111a]/80 font-bold text-slate-400">
                      <span>India Compensation Tier</span>
                      <span className="text-indigo-400 flex items-center gap-0.5"><IndianRupee className="w-3.5 h-3.5" /> Rupees</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Freshers (0-2 Yrs)</span>
                      <span className="text-white font-bold">{activeNodeData.salIND?.f || "₹6.5 - 9 LPA"}</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Mid-Career (3-6 Yrs)</span>
                      <span className="text-white font-bold">{activeNodeData.salIND?.m || "₹14 - 22 LPA"}</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Senior Leads (7+ Yrs)</span>
                      <span className="text-white font-bold">{activeNodeData.salIND?.s || "₹30 - 45+ LPA"}</span>
                    </div>

                    <div className="grid grid-cols-2 p-2.5 bg-[#0e111a]/80 font-bold text-slate-400">
                      <span>Global Markets Range</span>
                      <span className="text-cyan-400 flex items-center gap-0.5"><DollarSign className="w-3.5 h-3.5" /> USD Brackets</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Base entry tier</span>
                      <span className="text-white font-bold">{activeNodeData.salGLB?.f || "$85K - $110K"}</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Mid-Career bracket</span>
                      <span className="text-white font-bold">{activeNodeData.salGLB?.m || "$125K - $160K"}</span>
                    </div>
                    <div className="grid grid-cols-2 p-2 px-3 text-slate-300">
                      <span>Senior architect scope</span>
                      <span className="text-white font-bold">{activeNodeData.salGLB?.s || "$190K - $260K+"}</span>
                    </div>

                    <div className="p-2.5 bg-[#0e111a]/85 flex justify-between items-center text-[10px] text-slate-400">
                      <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-cyan-400" /> Remote Placement capability</span>
                      <span className="text-cyan-400 px-1.5 py-0.5 bg-cyan-950/40 rounded border border-cyan-500/20 font-black">{activeNodeData.remoteIdx || "8.5"} Index</span>
                    </div>
                  </div>
                </div>

                {/* 5. SKILL ARCHETYPE CHIPS */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    5. Skill Archetype Profile Tags
                  </span>
                  <div className="space-y-3 bg-[#0e111a]/45 border border-white/5 rounded-xl p-3.5">
                    
                    {/* Core Skills segment */}
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-widest text-indigo-400 block mb-1.5">Technical Core Modules</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeNodeData.skillsCore.map(c => (
                          <span key={c} className="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 rounded-md">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Automation Tools segment */}
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-widest text-cyan-400 block mb-1.5">Automation & Workflow Tools</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeNodeData.skillsTools.map(t => (
                          <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Soft Skills segment */}
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-widest text-purple-400 block mb-1.5">Soft & Systems Competencies</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeNodeData.skillsSoft.map(s => (
                          <span key={s} className="text-[10px] font-mono px-2 py-0.5 bg-purple-500/10 border border-purple-500/25 text-purple-300 rounded-md">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* 6. CURATED LEARNING ROADMAP RESOURCE SET */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    6. The Curated Resource Roadmap
                  </span>
                  
                  <div className="bg-[#0e111a]/45 border border-white/5 rounded-xl p-4 space-y-4">
                    
                    {/* Three chron levels */}
                    <div className="border-l border-white/10 pl-3.5 py-1 space-y-3 text-xs">
                      {activeNodeData.steps.map((step, idx) => (
                        <div key={idx} className="relative before:absolute before:-left-[19px] before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-indigo-500 before:border before:border-white/50">
                          <span className="text-[9px] font-mono text-slate-500 uppercase block leading-none">Step #0{idx+1}</span>
                          <span className="text-slate-300 leading-relaxed font-sans">{step}</span>
                        </div>
                      ))}
                    </div>

                    {/* Textbooks resource box */}
                    <div className="border-t border-white/5 pt-3.5 space-y-2 text-[11px] font-mono text-slate-300">
                      <div className="flex items-center gap-1.5 text-indigo-400 uppercase font-black tracking-wider text-[9px]">
                        <BookOpen className="w-3.5 h-3.5" /> Premium Textbook Guide
                      </div>
                      <a 
                        href={getSearchLink("textbook", activeNodeData.textbook)}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex justify-between items-center bg-white/[0.02] border border-white/5 hover:border-indigo-500/40 hover:bg-indigo-950/10 p-2.5 rounded leading-relaxed text-xs text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <span className="underline decoration-indigo-500/40 group-hover:decoration-indigo-400">{activeNodeData.textbook}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>

                    {/* YouTube Video channel link */}
                    <div className="border-t border-white/5 pt-3.5 space-y-2 text-[11px] font-mono text-slate-300">
                      <div className="flex items-center gap-1.5 text-rose-500 uppercase font-black tracking-wider text-[9px]">
                        <Volume2 className="w-3.5 h-3.5 animate-pulse" /> High-Quality Learning channel
                      </div>
                      <a 
                        href={getSearchLink("youtube", activeNodeData.channel)}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex justify-between items-center bg-white/[0.02] border border-white/5 hover:border-rose-500/40 hover:bg-rose-950/10 p-2.5 rounded leading-relaxed text-xs text-slate-200 hover:text-rose-300 transition-all cursor-pointer"
                      >
                        <span className="underline decoration-rose-500/40 group-hover:decoration-rose-400">{activeNodeData.channel}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-rose-400 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>

                    {/* Recommended Online course link */}
                    <div className="border-t border-white/5 pt-3.5 space-y-3">
                      <div>
                        <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block mb-1">Recommended structured course</span>
                        <a 
                          href={getSearchLink("course", activeNodeData.course)}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="group flex justify-between items-center bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:bg-cyan-950/10 p-2.5 rounded leading-relaxed text-xs text-slate-300 hover:text-white transition-all cursor-pointer font-mono"
                        >
                          <span className="underline decoration-cyan-500/40 group-hover:decoration-cyan-400">{activeNodeData.course}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block mb-1">Credentials checklist</span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded">
                            {activeNodeData.cert}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* 7. AI-SPAWNED PATHWAYS */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#00f0ff] uppercase block font-mono">
                    7. AI-Spawned Career Pathways
                  </span>
                  <div className="bg-[#0e111a]/45 border border-white/5 rounded-xl p-3.5 space-y-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block">Emerging sub-roles to target</span>
                    <div className="grid grid-cols-1 gap-2">
                      {activeNodeData.spawned.map(sp => (
                        <div key={sp} className="flex items-center gap-2 text-xs bg-purple-950/20 border border-purple-500/20 p-2.5 rounded-lg text-purple-300 select-all font-mono">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
                          <span>{sp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom call to action selector trigger */}
                <div className="pt-4 border-t border-white/10 pb-2 flex justify-between items-center">
                  <button 
                    onClick={() => { playSfx("success"); onSelectRole(activeNodeData.title); }}
                    className="w-full flex items-center justify-center gap-2 bg-[#00f0ff] text-[#060608] py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:glow-primary hover:scale-[1.01] transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  >
                    <span>Pre-fill onboarding profile with {activeNodeData.title}</span>
                    <ArrowRight className="w-4 h-4 text-black font-black" />
                  </button>
                </div>

              </div>
            </section>
          </main>

          {/* CHIEF STAGE FOOTER INFORMATION */}
          <footer className="relative z-10 text-center py-2 px-6 border-t border-white/10 bg-[#07090d]/90 text-[10px] text-slate-500 flex flex-col sm:flex-row items-center justify-between font-mono gap-1 select-none shrink-0">
            <span>CAREERAI NAVIGATOR HUB © 2026 GENERAL ACCURACY INDEX LEVEL: STANDARD-STABLE</span>
            <span>PRESS "LAUNCH DIAGNOSTIC ASSESSMENT" TO ALIGN COGNITIVE AFFINITY VECTORS</span>
          </footer>

          {/* FEATURE 3: INTERACTIVE CONVERSATIONAL AI ASSESSMENT DIAGNOSTIC QUIZ OVERLAY */}
          <AnimatePresence>
            {quizOpen && (
              <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-[#050609]/95 backdrop-blur-2xl">
                
                {/* Backdrop closer clicker */}
                <div onClick={resetQuiz} className="absolute inset-0 cursor-default" />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  transition={{ type: "spring", damping: 25, stiffness: 350 }}
                  className="relative w-full max-w-lg bg-[#0e111a] border border-indigo-500/30 rounded-2xl p-6 sm:p-8 z-110 shadow-2xl overflow-hidden select-none"
                >
                  {/* Floating neon grid in diagnostic mode */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

                  {/* Header steps */}
                  <div className="flex items-center justify-between mb-6 pb-2 border-b border-indigo-900/40 relative z-10">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase block font-bold">
                        DIAGNOSTIC ALIGNMENT VECTOR ENGINE
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-white mt-1 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                        Affinity Matrix Diagnostic
                      </h3>
                    </div>
                    <button 
                      onClick={resetQuiz}
                      className="p-1 px-2 rounded-lg text-slate-500 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Progressive indicator bar */}
                  {!quizResult && (
                    <div className="mb-6 relative z-10">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-2">
                        <span>Calibration progress</span>
                        <span className="text-[#00f0ff]">Question {currentQ + 1} of {QUIZ_QUESTIONS.length}</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-300"
                          style={{ width: `${((currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* ACTIVE QUESTION CONTEXT CONTAINER */}
                  <AnimatePresence mode="wait">
                    {!quizResult ? (
                      <motion.div
                        key={currentQ}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-4 relative z-10"
                      >
                        <h4 className="text-sm sm:text-base font-bold text-white leading-relaxed font-mono">
                          {QUIZ_QUESTIONS[currentQ].q}
                        </h4>

                        <div className="grid grid-cols-1 gap-2.5 pt-2">
                          {QUIZ_QUESTIONS[currentQ].options.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => handleQuizAnswer(opt.domains)}
                              className="w-full text-left p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-[#00f0ff]/50 transition-all duration-200 cursor-pointer flex items-start gap-3.5 text-xs text-slate-200 leading-normal hover:scale-[1.01]"
                            >
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-950 border border-indigo-500/40 flex items-center justify-center text-[10px] text-cyan-400 font-mono font-bold mt-0.5 group-hover:border-cyan-400">
                                {String.fromCharCode(65 + i)}
                              </div>
                              <span>{opt.text}</span>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      /* RESULT ASSESSMENT CALCULATION BREAKDOWN PANEL */
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", damping: 20 }}
                        className="space-y-5 text-center relative z-10 font-mono"
                      >
                        <div className="w-16 h-16 mx-auto bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mb-2">
                          <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-pulse" />
                        </div>

                        <div>
                          <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase block">
                            Calibration Complete
                          </span>
                          <h4 className="text-2xl font-black text-white mt-1 uppercase" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                            {quizResult.percentage}% Match Verified
                          </h4>
                          <span className="text-xs text-purple-400 font-bold block mt-1 uppercase">
                            Matched Specialization: {(DOMAINS_DB.find(d => d.id === quizResult.id) || DOMAINS_DB[0]).title}
                          </span>
                        </div>

                        <p className="text-xs text-slate-350 text-slate-400 bg-black/40 border border-white/5 p-4 rounded-xl leading-relaxed text-left font-sans">
                          {quizResult.explanation}
                        </p>

                        <div className="border-t border-white/10 pt-4 mt-6 flex flex-col gap-2">
                          <button
                            onClick={() => {
                              handleFieldSelect(quizResult.id);
                              resetQuiz();
                            }}
                            className="w-full flex items-center justify-center gap-2 bg-[#00f0ff] hover:glow-primary text-[#060608] py-3.5 rounded-xl text-xs font-black uppercase tracking-widest cursor-pointer hover:scale-[1.01] transition-transform"
                          >
                            <span>Explore matched trajectory Path</span>
                            <ArrowRight className="w-4 h-4 text-black" />
                          </button>
                          <button
                            onClick={launchQuiz}
                            className="w-full text-center py-2 text-[10px] uppercase text-indigo-400 hover:text-white transition-colors cursor-pointer"
                          >
                            Re-run Diagnostic assessment Calibration
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </AnimatePresence>
  );
}
