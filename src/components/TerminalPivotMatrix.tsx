import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Sliders, 
  Database,
  Search,
  FileCode,
  Activity,
  ShieldCheck,
  CheckSquare,
  Layers,
  Settings,
  Play,
  ChevronRight,
  Plus,
  RotateCw,
  Building2,
  UserCheck,
  Coins,
  Clock,
  ExternalLink,
  ChevronDown,
  AlertTriangle,
  X,
  FileText
} from 'lucide-react';

interface TerminalPivotMatrixProps {
  onReset?: () => void;
}

// Data definitions for Module 3
interface CohortEngineer {
  id: string;
  name: string;
  role: string;
  targetMarker: string;
  framework: string;
  status: string;
  email: string;
  lastActive: string;
  integrityScore: number;
  specs: Record<string, any>;
}

interface StartupAudit {
  id: string;
  client: string;
  sponsoredBy: string;
  sprintCycle: string;
  retainer: string;
  status: string;
  techStack: string[];
  specs: Record<string, any>;
}

interface DealFlowLead {
  id: string;
  network: string;
  projectType: string;
  payoutScale: string;
  complexity: 'A' | 'B' | 'Critical';
  status: 'Received' | 'In Review' | 'Scoping' | 'Assigned';
}

export default function TerminalPivotMatrix({ onReset }: TerminalPivotMatrixProps) {
  // --- SYSTEMS STATE ENVIRONMENT ---
  const [userName, setUserName] = useState<string>("Gowtham M.");
  const [activePivotTrack, setActivePivotTrack] = useState<string>("Elite Mentorship & ISAs");
  const [monthlyYieldTarget, setMonthlyYieldTarget] = useState<number>(3.8); // Lakhs INR
  const [activeEngagements, setActiveEngagements] = useState<number>(5); // Ongoing contracts count

  // Interactive UI States
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [calculationLog, setCalculationLog] = useState<string[]>([]);
  const [activeFile, setActiveFile] = useState<string>("pivot_matrix_node.json");
  
  // Simulated Run-rate Computed Variables
  const [yieldStability, setYieldStability] = useState<number>(84.5);
  const [vulnerabilityQuotient, setVulnerabilityQuotient] = useState<number>(12.8);
  const [projectedRunway, setProjectedRunway] = useState<number>(18);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSpecNode, setSelectedSpecNode] = useState<any>(null);
  const [selectedSpecTitle, setSelectedSpecTitle] = useState<string>("");

  // Live diagnostic log stream values
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([
    "SYS_INIT: Ready state active.",
    "NETWORK: Link secured via localhost:3000.",
    "INTEGRITY: SHA_256 validation complete."
  ]);
  const [logInput, setLogInput] = useState<string>("");

  // Target floor burn coverage calculated derived state
  // Let's assume average burn target is 2.5 Lakhs. Payout coverage is (payout / burn)
  const [floorBurnConstant, setFloorBurnConstant] = useState<number>(2.5);
  const targetFloorBurnCoverage = Math.round(((activeEngagements * 0.75) / floorBurnConstant) * 100);

  // Elite Mentorship data row inputs
  const cohortMentorshipData: CohortEngineer[] = [
    {
      id: "eng-001",
      name: "Naveen Kumar",
      role: "Senior Backend Architect",
      targetMarker: "Staff Track / Razorpay Core",
      framework: "15% First Year ISA",
      status: "System Design Cleared",
      email: "naveen.k@vidyavardhaka.edu",
      lastActive: "4 mins ago",
      integrityScore: 94,
      specs: {
        node_id: "eng-001",
        curriculum_path: "Distributed_Systems_v4",
        completed_challenges: 42,
        unresolved_vulnerabilities: "None",
        isa_contract_secured: "YES (Razorpay Signed)",
        last_mock_interview_score: "8.9/10"
      }
    },
    {
      id: "eng-002",
      name: "Priya Sharma",
      role: "Frontend Engineering Specialist",
      targetMarker: "UI Track / BrowserStack Core",
      framework: "₹1.5L Retainer + 10% ISA",
      status: "Machine Coding Passed",
      email: "priya.sharma@alumni.in",
      lastActive: "15 mins ago",
      integrityScore: 91,
      specs: {
        node_id: "eng-002",
        curriculum_path: "React_Renderer_Deep_Dive",
        completed_challenges: 38,
        unresolved_vulnerabilities: "hydration-flicker-v2",
        isa_contract_secured: "YES (Upfront Retainer Paid)",
        last_mock_interview_score: "9.2/10"
      }
    },
    {
      id: "eng-003",
      name: "Amit Verma",
      role: "Platform Engineer",
      targetMarker: "Cloud Track / Groww Infrastructure",
      framework: "18% First Year ISA",
      status: "Architectural Audit Pending",
      email: "amit.v@groww-track.net",
      lastActive: "2 hours ago",
      integrityScore: 88,
      specs: {
        node_id: "eng-003",
        curriculum_path: "Terraform_Resilient_State",
        completed_challenges: 29,
        unresolved_vulnerabilities: "IAM-permissions-bleeding",
        isa_contract_secured: "YES (Draft Stage)",
        last_mock_interview_score: "7.8/10"
      }
    },
    {
      id: "eng-004",
      name: "Divya Nair",
      role: "Site Reliability Specialist",
      targetMarker: "DevOps Track / CRED Infrastructure",
      framework: "12% First Year ISA",
      status: "Hiring Manager Match",
      email: "divya.nair@cred-core.io",
      lastActive: "Just now",
      integrityScore: 97,
      specs: {
        node_id: "eng-004",
        curriculum_path: "Kubernetes_Auto_Healing_v9",
        completed_challenges: 51,
        unresolved_vulnerabilities: "None",
        isa_contract_secured: "YES (Fully Verified)",
        last_mock_interview_score: "9.6/10"
      }
    },
    {
      id: "eng-005",
      name: "Gautam Adiga",
      role: "AI Orchestration Lead",
      targetMarker: "Agentic Track / Pinecone Core",
      framework: "15% First Year ISA",
      status: "System Design Cleared",
      email: "gautam.adiga@careerai.net",
      lastActive: "5 mins ago",
      integrityScore: 92,
      specs: {
        node_id: "eng-005",
        curriculum_path: "RAG_Vector_Retrieval_Matrix",
        completed_challenges: 44,
        unresolved_vulnerabilities: "token-injection-guard",
        isa_contract_secured: "YES (Pending Direct Validation)",
        last_mock_interview_score: "8.5/10"
      }
    }
  ];

  // Startup Advising data row inputs
  const startupAdvisingData: StartupAudit[] = [
    {
      id: "audit-001",
      client: "FinTech Platform Code Audit",
      sponsoredBy: "Peak XV Network",
      sprintCycle: "Fractional Sprint 18",
      retainer: "₹4.5L Upfront Retainer",
      status: "Vulnerability Index Assessed",
      techStack: ["Next.js", "PostgreSQL", "Kafka"],
      specs: {
        audit_tag: "SEC-FIN-001",
        scope_lines_parsed: 142000,
        dependency_vulns_resolved: 19,
        concurrency_bounds_status: "Verified (Stable up to 4k req/sec)",
        executive_signoff: "COMPLETED by Gowtham M."
      }
    },
    {
      id: "audit-002",
      client: "NeoBank Scalability Risk Assessment",
      sponsoredBy: "Nexus Venture Ecosystem",
      sprintCycle: "Fractional Sprint 22",
      retainer: "₹6.0L Retainer",
      status: "Concurrency Load Verified",
      techStack: ["GoLang", "Kubernetes", "Redis"],
      specs: {
        audit_tag: "SCALE-NEO-002",
        scope_lines_parsed: 89000,
        dependency_vulns_resolved: 4,
        concurrency_bounds_status: "Verified (Stable up to 12k req/sec)",
        executive_signoff: "IN_REVIEW (System load peak is safe)"
      }
    },
    {
      id: "audit-003",
      client: "AgriTech Logistics Code Integrity",
      sponsoredBy: "Accel India Fund Option",
      sprintCycle: "Fractional Sprint 12",
      retainer: "₹3.8L Retainer",
      status: "DB Schema Redundancy Solved",
      techStack: ["Ruby", "AWS RDS", "Docker"],
      specs: {
        audit_tag: "DATA-AGRI-003",
        scope_lines_parsed: 54000,
        dependency_vulns_resolved: 11,
        concurrency_bounds_status: "Stabilized database indexing limits",
        executive_signoff: "APPROVED (Query speed optimized)"
      }
    },
    {
      id: "audit-004",
      client: "HealthTech Patient Record Pipeline",
      sponsoredBy: "Lightspeed Scale Stage",
      sprintCycle: "Fractional Sprint 31",
      retainer: "₹8.5L Retainer",
      status: "PII Security Compliance Signed",
      techStack: ["React", "FastAPI", "MongoDB"],
      specs: {
        audit_tag: "REG-HEALTH-004",
        scope_lines_parsed: 210000,
        dependency_vulns_resolved: 33,
        concurrency_bounds_status: "Secure (All patient PII hash-encoded)",
        executive_signoff: "COMPLETED & DEPLOYED"
      }
    }
  ];

  // Deal Flow pipeline data
  const [dealFlowLeads, setDealFlowLeads] = useState<DealFlowLead[]>([
    { id: "deal-1", network: "Sequoia Seed Circle", projectType: "Pre-seed Scalability Scoping", payoutScale: "₹4.5L Retainer", complexity: "B", status: "Received" },
    { id: "deal-2", network: "Blume Tech Advisory", projectType: "Fractional CTO Alignment (Biotech)", payoutScale: "₹5.5L/Mo Floor", complexity: "A", status: "Scoping" },
    { id: "deal-3", network: "Matrix Partners APAC", projectType: "SaaS Multi-tenant Code Isolation", payoutScale: "₹8.0L Flat-fee", complexity: "Critical", status: "In Review" },
    { id: "deal-4", network: "Incubator YC Founder Node", projectType: "Pre-Demo Day Audit & Fix", payoutScale: "₹3.5L Emergency", complexity: "Critical", status: "Received" }
  ]);

  // Handle Revenue calculation evaluation simulating async task delay
  const handleEvaluateRevenue = () => {
    setIsCalculating(true);
    setCalculationLog([
      "BOOTING REVENUE INGRESS COMPILER...",
      "CHECKING SECURED RETAINER MATRICES...",
      `TARGETING CAPTURE RATIOS FROM LIMIT: [${monthlyYieldTarget}L INR]`,
      `INTEGRATING ACTIVE CLIENT NODES: [${activeEngagements}]`
    ]);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step === 1) {
        setCalculationLog(prev => [...prev, "AUDITING RISK PROFILE & OUTSTANDING COHORT ISAS..."]);
      } else if (step === 2) {
        setCalculationLog(prev => [...prev, "ASSESSING SYSTEM STABILITY STANDARD VS FLOOR BURN TARGETS..."]);
      } else if (step === 3) {
        // Generate new stable mock stats depending loosely on inputs
        const computedStability = Math.min(99.4, +(75 + (activeEngagements * 3.5) - (monthlyYieldTarget * 1.5)).toFixed(1));
        const computedVulnerability = Math.max(3.2, +(25 - (activeEngagements * 2.1) + (monthlyYieldTarget * 0.8)).toFixed(1));
        const computedRunway = Math.round(12 + (activeEngagements * 1.5) - (monthlyYieldTarget * 0.4));

        setYieldStability(computedStability);
        setVulnerabilityQuotient(computedVulnerability);
        setProjectedRunway(computedRunway);

        setCalculationLog(prev => [...prev, "CALCULATION PROTOCOL SUCCESSFUL. EMITTING VALUES."]);
        setIsCalculating(false);
        clearInterval(interval);
      }
    }, 850);
  };

  const handleUpdateDealStatus = (id: string) => {
    setDealFlowLeads(prev => prev.map(deal => {
      if (deal.id === id) {
        const nextStatusMap: Record<string, 'Received' | 'In Review' | 'Scoping' | 'Assigned'> = {
          'Received': 'In Review',
          'In Review': 'Scoping',
          'Scoping': 'Assigned',
          'Assigned': 'Received'
        };
        const nextStatus = nextStatusMap[deal.status] || 'Received';
        
        // Add log entry
        addDiagnosticLog(`INTEGRITY: Deal [${deal.id}] state mutated to [${nextStatus}]`);
        return { ...deal, status: nextStatus };
      }
      return deal;
    }));
  };

  const addDiagnosticLog = (message: string) => {
    const timestamp = new Date().toISOString().split('T')[1].substring(0, 8);
    setDiagnosticLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 15)]);
  };

  const handleSendLogCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logInput.trim()) return;
    addDiagnosticLog(`EXEC_CMD: ${logInput}`);
    
    // Command parser
    const cmd = logInput.toLowerCase().trim();
    if (cmd === 'clear') {
      setDiagnosticLogs([]);
    } else if (cmd.startsWith('set target ')) {
      const val = parseFloat(cmd.replace('set target ', ''));
      if (!isNaN(val)) {
        setMonthlyYieldTarget(val);
        addDiagnosticLog(`SET_PARAM: Target successfully adjusted to ${val}L INR.`);
      } else {
        addDiagnosticLog(`ERR: Param parsing failed.`);
      }
    } else if (cmd.startsWith('set engagements ')) {
      const val = parseInt(cmd.replace('set engagements ', ''));
      if (!isNaN(val)) {
        setActiveEngagements(val);
        addDiagnosticLog(`SET_PARAM: Engagements altered to ${val} items.`);
      } else {
        addDiagnosticLog(`ERR: Number format error.`);
      }
    } else {
      addDiagnosticLog(`SYS_RESP: Evaluated code matrix [${cmd}]. Instruction parsed.`);
    }
    setLogInput("");
  };

  // Switch tabs/Files in top line
  const handleFileChange = (fileName: string, trackName: string) => {
    setActiveFile(fileName);
    setActivePivotTrack(trackName);
    addDiagnosticLog(`IO_STREAM: Mounted pivot workspace for [${fileName}]`);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1c1917] font-mono text-xs selection:bg-[#cbd5e1] selection:text-black py-16 px-4 sm:px-6 relative flex flex-col justify-between">
      
      {/* Dynamic top bar mimicking IDE header status */}
      <div className="w-full max-w-7xl mx-auto border border-[#e7e5e4] bg-[#f5f5f4] p-3 flex flex-wrap items-center justify-between mb-6 shadow-sm gap-4 round-sm">
        <div className="flex items-center gap-3">
          <Terminal className="w-4 h-4 text-[#78716c]" />
          <span className="font-bold tracking-tight text-[#1c1917]">CAREERAI // EXECUTIVE PORTAL v5.28</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
          <span className="text-[10px] text-[#78716c] bg-[#e7e5e4] px-1.5 py-0.5 border border-[#d6d3d1]">NODE_VERIFIED</span>
        </div>
        
        <div className="flex items-center gap-4 text-[10px] text-[#78716c]">
          <span className="hidden sm:inline">PATH: /src/components/TerminalPivotMatrix.tsx</span>
          <span>LANG: TSX 5.4</span>
          <span>LOC: VVCE_WS_01</span>
          {onReset && (
            <button 
              onClick={onReset}
              className="px-2 py-1 bg-[#1c1917] text-white hover:bg-[#44403c] transition-colors border border-[#1c1917] cursor-pointer inline-flex items-center gap-1 font-bold"
            >
              <span>RETURN HOME</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ================= LEFT SIDEBAR (MODULES 1 & 2) ================= */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* USER WELCOME GRID & METADATA PROFILE */}
          <div className="bg-white border border-[#e7e5e4] p-4 shadow-sm relative">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917] border-b border-[#e7e5e4] pb-2 mb-3 flex items-center justify-between">
              <span>SYSTEM OWNER IDENT</span>
              <span className="text-[10px] font-normal text-[#78716c]">CORE_RECORDS</span>
            </h2>
            <div className="space-y-2 text-[#44403c]">
              <div className="flex justify-between items-center bg-[#f5f5f4] p-2 border border-[#e7e5e4]">
                <span className="text-[#78716c]">Pilot Principal:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="bg-transparent border-b border-dashed border-[#78716c] text-[#1c1917] font-bold outline-none text-right focus:border-[#1c1917]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="border border-[#e7e5e4] p-2 bg-white">
                  <span className="text-[10px] text-[#78716c] block">Yield Target</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="15.0"
                      value={monthlyYieldTarget}
                      onChange={(e) => setMonthlyYieldTarget(+parseFloat(e.target.value || "1.0").toFixed(1))}
                      className="bg-[#f5f5f4] border border-[#e7e5e4] px-1 py-0.5 text-xs font-bold text-[#1c1917] w-14 outline-none"
                    />
                    <span className="text-[10px] text-[#78716c] font-sans font-bold">L/Mo</span>
                  </div>
                </div>
                <div className="border border-[#e7e5e4] p-2 bg-white">
                  <span className="text-[10px] text-[#78716c] block">Engagements</span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={activeEngagements}
                      onChange={(e) => setActiveEngagements(Math.min(6, parseInt(e.target.value) || 1))}
                      className="bg-[#f5f5f4] border border-[#e7e5e4] px-1 py-0.5 text-xs font-bold text-[#1c1917] w-12 outline-none"
                    />
                    <span className="text-[10px] text-[#78716c] font-sans">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* [MODULE 1]: RUNTIME YIELD METRICS TERMINAL PANEL */}
          <div className="bg-white border border-[#e7e5e4] p-4 shadow-sm relative flex flex-col">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917] border-b border-[#e7e5e4] pb-2 mb-3 flex items-center justify-between">
              <span>MODULE_01: YIELD_RUNRATE</span>
              <Activity className="w-4 h-4 text-[#78716c]" />
            </h2>
            
            <p className="text-[10px] text-[#78716c] mb-3 uppercase tracking-tight">
              Aperiodic system pipeline capacity verification tracker. Capped bounds represent contracts.
            </p>

            {/* Run-rate linear progress 6-block matrix */}
            <div className="grid grid-cols-6 gap-2 mb-4">
              {[0, 1, 2, 3, 4, 5].map((index) => {
                const isSecured = index < activeEngagements;
                return (
                  <div 
                    key={index} 
                    className={`h-8 flex flex-col justify-between p-1 border ${
                      isSecured 
                        ? 'bg-[#1c1917] border-[#1c1917] text-white' 
                        : 'bg-white border-dashed border-[#d6d3d1] text-[#78716c]'
                    }`}
                  >
                    <span className="text-[8px] font-bold">NODE_{index + 1}</span>
                    <span className="text-[8px] text-right uppercase tracking-tighter">
                      {isSecured ? "SECURED" : "PIPELINE"}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Ingress Dual-Grid layout details */}
            <div className="grid grid-cols-2 gap-3 mt-1 text-center font-mono">
              <div className="bg-[#f5f5f4] border border-[#e7e5e4] p-2">
                <span className="text-[9px] text-[#78716c] uppercase block">Secured Nodes</span>
                <span className="text-lg font-bold text-[#1c1917] block mt-0.5">{activeEngagements} / 6</span>
                <span className="text-[9px] text-[#a8a29e] block mt-0.5">CAPACITY RATIO: {Math.round((activeEngagements/6)*100)}%</span>
              </div>
              <div className="bg-[#f5f5f4] border border-[#e7e5e4] p-2">
                <span className="text-[9px] text-[#78716c] uppercase block">Floor Burn Coverage</span>
                <span className={`text-lg font-bold block mt-0.5 ${targetFloorBurnCoverage >= 100 ? 'text-[#16a34a]' : 'text-[#dc2626]'}`}>
                  {targetFloorBurnCoverage}%
                </span>
                <span className="text-[9px] text-[#a8a29e] block mt-0.5">FLOOR CONST: {floorBurnConstant}L/Mo</span>
              </div>
            </div>
          </div>

          {/* [MODULE 2]: CONTRACT RUN-RATE COMPUTATION ENGINE */}
          <div className="bg-white border border-[#e7e5e4] p-4 shadow-sm relative flex flex-col">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917] border-b border-[#e7e5e4] pb-2 mb-3 flex items-center justify-between">
              <span>MODULE_02: RUNRATE_CALCULATOR</span>
              <Sliders className="w-4 h-4 text-[#78716c]" />
            </h2>
            
            <p className="text-[10px] text-[#78716c] mb-3">
              Trigger algorithmic evaluation of outstanding commitments to refresh risk values, coverage buffers, and projected runways.
            </p>

            <button
              onClick={handleEvaluateRevenue}
              disabled={isCalculating}
              className={`w-full py-2 px-3 border border-[#1c1917] font-bold tracking-widest text-xs uppercase cursor-pointer transition-colors ${
                isCalculating 
                  ? 'bg-[#f5f5f4] text-[#a8a29e] border-[#e7e5e4]' 
                  : 'bg-[#1c1917] text-white hover:bg-[#44403c]'
              }`}
            >
              {isCalculating ? "COMPUTING VALUE VECTORS..." : "EVALUATE REVENUE HEALTH"}
            </button>

            {/* Dynamic Console stream simulation results block */}
            <div className="border border-[#e7e5e4] bg-[#fafafa] p-2 mt-4 space-y-1 block max-h-[85px] overflow-y-auto">
              <span className="text-[9px] text-[#78716c] uppercase font-bold tracking-wider block border-b border-[#e7e5e4] pb-1 mb-1">
                Evaluation Output Stream
              </span>
              {isCalculating ? (
                <div className="space-y-0.5 text-[#1c1917] font-mono text-[10px]">
                  {calculationLog.map((log, idx) => (
                    <div key={idx} className="flex gap-1.5 items-center">
                      <span className="text-[#78716c]">&gt;&gt;</span>
                      <span className="animate-pulse">{log}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-1 divide-x divide-[#e7e5e4] text-center text-xs">
                  <div>
                    <span className="text-[8px] text-[#78716c] block uppercase">Stability Strategy</span>
                    <span className="font-bold text-[#1c1917] block text-sm mt-0.5">{yieldStability}%</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-[#78716c] block uppercase">Vulnerability</span>
                    <span className="font-bold text-[#dc2626] block text-sm mt-0.5">{vulnerabilityQuotient}%</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-[#78716c] block uppercase">Runway Ingress</span>
                    <span className="font-bold text-[#1c1917] block text-sm mt-0.5">{projectedRunway} Mo</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* ================= MAIN PANEL (MODULE 3: CORE ASSIGNMENT TRACKER) ================= */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* TABS FILE CONTROLLER IDE STYLE WORKSPACE */}
          <div className="bg-white border border-[#e7e5e4] shadow-sm relative flex flex-col min-h-[480px]">
            
            {/* Folder tab layout headers */}
            <div className="bg-[#f5f5f4] border-b border-[#e7e5e4] flex flex-wrap justify-between items-center px-2">
              <div className="flex">
                <button
                  onClick={() => handleFileChange("cohort_mentorship_registry.json", "Elite Mentorship & ISAs")}
                  className={`px-3 py-2 flex items-center gap-2 border-r border-[#e7e5e4] transition-colors relative cursor-pointer ${
                    activeFile === 'cohort_mentorship_registry.json' 
                      ? 'bg-white font-extrabold text-[#1c1917] border-b-2 border-b-[#1c1917]' 
                      : 'text-[#78716c] hover:bg-white/50'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5 text-[#5850ec]" />
                  <span>cohort_mentorship_registry.json</span>
                </button>
                <button
                  onClick={() => handleFileChange("startup_advising_audits.json", "Startup Advising & VC Audits")}
                  className={`px-3 py-2 flex items-center gap-2 border-r border-[#e7e5e4] transition-colors relative cursor-pointer ${
                    activeFile === 'startup_advising_audits.json' 
                      ? 'bg-white font-extrabold text-[#1c1917] border-b-2 border-b-[#1c1917]' 
                      : 'text-[#78716c] hover:bg-white/50'
                  }`}
                >
                  <Database className="w-3.5 h-3.5 text-[#0891b2]" />
                  <span>startup_advising_audits.json</span>
                </button>
              </div>

              <div className="py-1 px-2">
                <span className="text-[10px] font-bold text-[#a8a29e] uppercase">
                  ACTIVE_PIVOT_TRACK: {activePivotTrack === 'Elite Mentorship & ISAs' ? 'ISA_COHORT' : 'VC_AUDITS'}
                </span>
              </div>
            </div>

            {/* Quick search/filtering system */}
            <div className="border-b border-[#e7e5e4] px-4 py-2 flex items-center justify-between gap-4 bg-[#fafafa]">
              <div className="flex items-center gap-2 flex-1">
                <Search className="w-3.5 h-3.5 text-[#78716c]" />
                <input
                  type="text"
                  placeholder="Query metadata registry (e.g. Amit, System Design, Peak XV, Accel)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-xs w-full placeholder-[#a8a29e]"
                />
              </div>

              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="text-[10px] text-[#78716c] hover:text-[#1c1917]"
                >
                  CLEAR FILTER
                </button>
              )}
            </div>

            {/* Dense list of items corresponding to active track file */}
            <div className="flex-1 p-4 overflow-y-auto">
              {activePivotTrack === "Elite Mentorship & ISAs" ? (
                /* ================= ELITE MENTORSHIP ROWS ================= */
                <div className="space-y-2.5">
                  <div className="text-[10px] text-[#78716c] uppercase font-bold tracking-wider mb-2 border-b border-[#e7e5e4]/80 pb-1">
                    Outstanding Placement Prep Registries [{cohortMentorshipData.length} records]
                  </div>

                  {cohortMentorshipData
                    .filter(engineer => {
                      const text = (engineer.name + engineer.role + engineer.targetMarker + engineer.status).toLowerCase();
                      return text.includes(searchQuery.toLowerCase());
                    })
                    .map((engineer) => (
                      <div 
                        key={engineer.id} 
                        className="border border-[#e7e5e4] p-3 bg-white hover:bg-[#f5f5f4] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#10b981] text-[10px]">■</span>
                            <span className="font-extrabold text-[#1c1917]">{engineer.name}</span>
                            <span className="text-[10px] text-[#78716c] bg-[#e7e5e4] px-1.5 py-0.2 select-all font-mono">
                              {engineer.email}
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#44403c] text-[11px]">
                            <span className="text-[#1c1917] font-semibold">{engineer.role}</span>
                            <span className="text-[#78716c]">&gt;</span>
                            <span className="text-stone-600 italic">{engineer.targetMarker}</span>
                            <span className="text-[#78716c]">&gt;</span>
                            <span className="font-semibold text-stone-700 bg-stone-100 px-1">{engineer.framework}</span>
                          </div>
                        </div>

                        {/* Standings status indicator badges & Verify Specs triggering */}
                        <div className="flex items-center gap-3 justify-between md:justify-end shrink-0">
                          <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold border ${
                            engineer.status.includes('Cleared') || engineer.status.includes('Passed')
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}>
                            {engineer.status}
                          </span>

                          <button
                            onClick={() => {
                              setSelectedSpecNode(engineer.specs);
                              setSelectedSpecTitle(engineer.name);
                              addDiagnosticLog(`UI_EVENT: Opened specs details modal for ${engineer.name}`);
                            }}
                            className="bg-[#f5f5f4] hover:bg-[#1c1917] text-[#1c1917] hover:text-white border border-[#e7e5e4] hover:border-[#1c1917] px-2.5 py-1 text-[10px] transition-colors cursor-pointer font-bold uppercase"
                          >
                            Verify Specs
                          </button>
                        </div>
                      </div>
                    ))
                  }
                  
                  {/* Empty state handles */}
                  {cohortMentorshipData.filter(e => (e.name + e.role + e.targetMarker).toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                    <div className="py-12 text-center text-[#78716c] border border-dashed border-[#e7e5e4] bg-[#f5f5f4]">
                      No active mentorship matrices found matching search parameters.
                    </div>
                  )}
                </div>
              ) : (
                /* ================= STARTUP ADVISING VIEWS ================= */
                <div className="space-y-2.5">
                  <div className="text-[10px] text-[#78716c] uppercase font-bold tracking-wider mb-2 border-b border-[#e7e5e4]/80 pb-1">
                    Fractional Core Auditing Matrices [{startupAdvisingData.length} active pipelines]
                  </div>

                  {startupAdvisingData
                    .filter(audit => {
                      const text = (audit.client + audit.sponsoredBy + audit.sprintCycle + audit.status).toLowerCase();
                      return text.includes(searchQuery.toLowerCase());
                    })
                    .map((audit) => (
                      <div 
                        key={audit.id} 
                        className="border border-[#e7e5e4] p-3 bg-white hover:bg-[#f5f5f4] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#0891b2] text-[10px]">■</span>
                            <span className="font-extrabold text-[#1c1917]">{audit.client}</span>
                            <span className="text-[10px] text-[#78716c] bg-[#e7e5e4]/70 px-1.5 py-0.2 font-mono">
                              SPONSOR: {audit.sponsoredBy}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#44403c] text-[11px]">
                            <span className="text-stone-800 font-bold">{audit.sprintCycle}</span>
                            <span className="text-[#a8a29e]">//</span>
                            <span className="text-stone-600">{audit.retainer}</span>
                            <span className="text-[#a8a29e]">//</span>
                            <div className="flex gap-1">
                              {audit.techStack.map((tech, i) => (
                                <span key={i} className="bg-stone-100 text-stone-600 px-1 text-[9px] font-mono select-none">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Standings status indicator badges & Verify Specs triggering */}
                        <div className="flex items-center gap-3 justify-between md:justify-end shrink-0">
                          <span className="px-2 py-0.5 rounded-sm text-[10px] font-bold border bg-neutral-50 text-neutral-700 border-neutral-300">
                            {audit.status}
                          </span>

                          <button
                            onClick={() => {
                              setSelectedSpecNode(audit.specs);
                              setSelectedSpecTitle(audit.client);
                              addDiagnosticLog(`UI_EVENT: Opened spec definitions modal for ${audit.client}`);
                            }}
                            className="bg-[#f5f5f4] hover:bg-[#1c1917] text-[#1c1917] hover:text-white border border-[#e7e5e4] hover:border-[#1c1917] px-2.5 py-1 text-[10px] transition-colors cursor-pointer font-bold uppercase"
                          >
                            Verify Specs
                          </button>
                        </div>
                      </div>
                    ))
                  }

                  {/* Empty state handles */}
                  {startupAdvisingData.filter(a => (a.client + a.sponsoredBy).toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                    <div className="py-12 text-center text-[#78716c] border border-dashed border-[#e7e5e4] bg-[#f5f5f4]">
                      No fractional advising audits located. Refine querying query tags.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Custom file footer */}
            <div className="bg-[#f5f5f4] border-t border-[#e7e5e4] py-1.5 px-4 flex justify-between text-[10px] text-[#78716c]">
              <span>Active Workspace File: {activeFile}</span>
              <span>SHA_256: d241a7d6cc79e6f8b</span>
            </div>

          </div>

        </div>

      </div>

      {/* ================= BOTTOM ROW DUAL PANELS (MODULE 4) ================= */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        
        {/* PANEL A: ORG DEAL FLOW PIPELINE */}
        <div className="bg-white border border-[#e7e5e4] p-4 shadow-sm relative flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917] border-b border-[#e7e5e4] pb-2 mb-3 flex items-center justify-between">
              <span>PANEL_A: ORG_DEAL_FLOW_PIPELINE</span>
              <Coins className="w-4 h-4 text-[#78716c]" />
            </h2>
            <p className="text-[10px] text-[#78716c] mb-3">
              Incoming opportunities from integrated venture capital channels and founder networks needing validation blocks.
            </p>

            <div className="space-y-2">
              {dealFlowLeads.map((deal) => (
                <div key={deal.id} className="border border-[#e7e5e4] p-2 bg-[#f5f5f4] hover:bg-white transition-colors flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#1c1917]">{deal.network}</span>
                      <span className="text-[9px] bg-[#e7e5e4] px-1 text-[#78716c] font-normal uppercase">
                        Tier {deal.complexity}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#78716c]">
                      {deal.projectType} // <span className="font-bold text-[#1c1917]">{deal.payoutScale}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleUpdateDealStatus(deal.id)}
                    className="px-2 py-1 text-[9px] bg-white hover:bg-[#1c1917] hover:text-white border border-[#e7e5e4] transition-all cursor-pointer font-bold uppercase"
                  >
                    {deal.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-[9px] text-[#78716c] border-t border-[#e7e5e4] pt-2 mt-4 flex justify-between items-center">
            <span>MUTATOR ON-CLICK CYCLE STATE FLOWS</span>
            <span className="font-bold">SYSTEM ACTIVE</span>
          </div>
        </div>

        {/* PANEL B: SECURITY & DISCOVERY POLICY MATRIX */}
        <div className="bg-white border border-[#e7e5e4] p-4 shadow-sm relative flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917] border-b border-[#e7e5e4] pb-2 mb-3 flex items-center justify-between">
              <span>PANEL_B: COMPLIANCE_AND_DIAGNOSTICS</span>
              <ShieldCheck className="w-4 h-4 text-[#78716c]" />
            </h2>
            <p className="text-[10px] text-[#78716c] mb-3">
              Diagnostic verification command line tool. Feed parameters dynamically or inspect real-time I/O hooks.
            </p>

            {/* Simulated Live command block */}
            <div className="bg-zinc-950 text-stone-200 border border-[#e7e5e4] p-3 rounded-xs font-mono text-[10px] h-[135px] overflow-y-auto space-y-1 select-text">
              {diagnosticLogs.map((log, index) => (
                <div key={index} className="leading-3 text-stone-300">
                  <span className="text-indigo-400">&gt;</span> {log}
                </div>
              ))}
            </div>

            {/* Manual command input trigger inside the simulation console */}
            <form onSubmit={handleSendLogCommand} className="flex gap-1.5 mt-2">
              <input
                type="text"
                placeholder="Submit diagnostic cmd override (e.g. clear, set target 4.5, test)..."
                value={logInput}
                onChange={(e) => setLogInput(e.target.value)}
                className="bg-white border border-[#e7e5e4] text-[#1c1917] text-[10px] px-2 py-1.5 flex-1 font-mono outline-none focus:border-[#1c1917]"
              />
              <button
                type="submit"
                className="bg-[#1c1917] text-white px-3 font-bold text-[10px] uppercase cursor-pointer hover:bg-[#44403c] transition-colors"
              >
                EXECUTE
              </button>
            </form>
          </div>

          <div className="text-[9px] text-[#78716c] border-t border-[#e7e5e4]/80 pt-2 mt-4 flex justify-between">
            <span>SECURE ENVELOPE: POLICY_COMPLIANT</span>
            <span className="font-bold">STATUS: STABLE</span>
          </div>
        </div>

      </div>

      {/* Footer copyright */}
      <footer className="w-full max-w-7xl mx-auto text-center text-[#78716c] mt-12 pt-4 border-t border-[#e7e5e4] text-[9px] font-mono uppercase tracking-widest select-none">
        CAREERAI DECENTRALIZED TERMINAL ADVISORY MODULE. UNCOMPROMISED ARCHITECTURAL STANDARDS SECURED.
      </footer>

      {/* ================= VERIFY SPECS MODAL DECAL LAYERS ================= */}
      {selectedSpecNode && (
        <div className="fixed inset-0 z-50 bg-[#1c1917]/25 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#1c1917] w-full max-w-lg p-5 font-mono text-xs shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b-2 border-[#1c1917] pb-2.5 mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#1c1917]" />
                <span className="font-extrabold text-[#1c1917] uppercase">Spec Audit Details</span>
              </div>
              <button 
                onClick={() => setSelectedSpecNode(null)}
                className="text-[#78716c] hover:text-[#1c1917] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-[10px] text-[#78716c] mb-2 uppercase font-black">
              JSON Registry Specs for: <span className="text-[#1c1917]">{selectedSpecTitle}</span>
            </div>

            <div className="bg-[#f5f5f4] border border-[#e7e5e4] p-3 text-[11px] leading-4 text-[#1c1917] max-h-[250px] overflow-y-auto select-all">
              <pre>{JSON.stringify(selectedSpecNode, null, 2)}</pre>
            </div>

            <div className="flex justify-end gap-2.5 mt-5 pt-3 border-t border-[#e7e5e4]">
              <button 
                onClick={() => {
                  addDiagnosticLog(`UI_EVENT: Validated structural metadata for node: ${selectedSpecTitle}`);
                  setSelectedSpecNode(null);
                }}
                className="bg-[#1c1917] text-white hover:bg-[#44403c] font-black border border-[#1c1917] px-4 py-1.5 uppercase tracking-wide cursor-pointer text-[10px] transition-colors"
              >
                CLOSE SPEC MONITOR
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
