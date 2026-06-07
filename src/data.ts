/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost, FAQItem, Lead, SubAccount, FinancialPortfolio, Appointment, Goal, Document } from "./types";

export const INITIAL_ADVISORS = [
  {
    id: "advisor-1",
    name: "Marcus Sterling, CFP®",
    role: "Managing Partner, Senior Wealth Advisor",
    credentials: ["CFP®", "ChFC®"],
    bio: "Marcus has over 22 years of experience craft-tailoring wealth stewardship programs for business owners and high-net-worth families. Formerly a Managing Director at an institutional private bank, he left to form Apex as a pure fiduciary.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    linkedin: "https://linkedin.com",
    email: "msterling@apexadvisors.com"
  },
  {
    id: "advisor-2",
    name: "Elena Rostova, CFA, CPA",
    role: "Director of Tax Strategy & Wealth Management",
    credentials: ["CFA", "CPA"],
    bio: "Elena specializes in multi-tier tax mitigation, executive compensation structures, and private equity portfolio integration. She leads the Investment Committee and tax planning services.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    linkedin: "https://linkedin.com",
    email: "erostova@apexadvisors.com"
  },
  {
    id: "advisor-3",
    name: "Julian Vance, CFP®",
    role: "Senior Retirement Strategist",
    credentials: ["CFP®"],
    bio: "Julian concentrates on cash-flow optimization, social security strategy and estate planning for families making the transition into retirement. He manages over $250M in retiree portfolios.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    linkedin: "https://linkedin.com",
    email: "jvance@apexadvisors.com"
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "Optimizing High-Net-Worth Tax Strategies for the 2026 Sunset Clause",
    slug: "wealth-tax-strategies-2026",
    category: "Taxes",
    excerpt: "With key provisions of the Tax Cuts and Jobs Act set to sunset in December, discover critical estate and income tax strategies retirees and owners must act on now.",
    content: "The looming sunset of key Tax Cuts and Jobs Act (TCJA) provisions on December 31, 2025, represents one of the most critical tax planning nodes in a generation. For families and estate plans exceeding moderate limits, the federal estate tax exemption is slated to compress by approximately 50%.\n\n### Key Strategies to Consider Now\n\n1. **Maximize Lifetime Gifting**: Consider utilizing your lifetime gift tax exemptions now prior to any compression, potentially deploying Spousal Lifetime Access Trusts (SLATs) for estate depletion while maintaining indirect liquidity.\n\n2. **Roth Conversions**: Leveraging current historically low tax brackets via multi-year Roth conversion ladders is an excellent hedge against higher tax rates in 2026 and beyond.\n\n3. **Qualified Small Business Stock (QSBS)**: Business owners planning high-valuation exits should thoroughly audit eligibility under IRC Section 1202 to capture up to 100% tax exclusion benefits.\n\nBy engaging code structures proactively, families can retain high-tier assets and insulate generational wealth from unnecessary erosion.",
    authorName: "Elena Rostova, CFA, CPA",
    authorRole: "Director of Tax Strategy",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    publishedAt: "2026-05-18",
    readTime: "7 min read",
    featured: true
  },
  {
    id: "post-2",
    title: "The Advanced Guide to Fiduciary Retirement Allocation Ladders",
    slug: "retirement-allocation-ladders",
    category: "Retirement",
    excerpt: "Ditch the static 60/40. Learn how custom-tailored liquidity buckets and dividend ladders insulate retiree portfolios from market corrections during initial drawdown phases.",
    content: "One of the most devastating elements of any retirement plan is 'sequence of returns risk'—the impact of encountering a significant market downturn immediately prior to or following active retirement drawdowns.\n\n### Moving Beyond Static Asset Allocation\nAt Apex Advisors, we structuralize client assets using a **Three-Tier Liquidity Bucket Model**:\n\n- **Bucket 1: The Liquidity Core (0-2 Years)**: Short-term cash equivalents, high-yield treasuries, and money market assets. High stability, zero market risk, dedicated to funding active monthly cash flow.\n- **Bucket 2: Defensive Income (3-7 Years)**: Investment-grade bonds, high-yielding corporate paper, and dividend-growth equities. Replenishes Bucket 1 during positive cycles and acts as a buffer during market corrections.\n- **Bucket 3: Wealth compounders (8+ Years)**: Solid-growth domestic equities, global core assets, and alternative asset allocations. Compounds continuously over multi-year cycles, completely insulated from short-term drawdowns.\n\nThis structure offers peace of mind and robust security to face market volatility with supreme confidence.",
    authorName: "Julian Vance, CFP®",
    authorRole: "Senior Retirement Strategist",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    publishedAt: "2026-06-01",
    readTime: "5 min read"
  },
  {
    id: "post-3",
    title: "A Strategic Roadmap for Business Exit Planning and Wealth Transition",
    slug: "business-exit-roadmap",
    category: "Business Ownership",
    excerpt: "For business owners, your enterprise is your largest asset. Discover the timeline required to structure a tax-efficient transition while securing your family's financial freedom.",
    content: "A successful business exit doesn't happen in the boardroom overnight. It is the culmination of meticulous financial, legal, and operational planning. The difference between an ad-hoc sale and a structured transition can represent millions of dollars in unnecessary tax erosion.\n\nWhether preparing for a third-party acquisition, a management buy-out (MBO), or a family succession, owners should begin structuring the transition at least **three to five years** prior to target departure.\n\nWe coordinate corporate valuations, tax mitigation structures, post-exit liquid assets projections, and trust systems to ensure your hard work results in guaranteed, multi-generational family independence.",
    authorName: "Marcus Sterling, CFP®",
    authorRole: "Managing Partner",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150",
    publishedAt: "2026-04-12",
    readTime: "9 min read"
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What does it mean that Apex Advisors acts as a 'Fiduciary'?",
    answer: "As an independent, Registered Investment Advisor (RIA) bound by the Fiduciary Standard, we are legally and ethically obligated to put your interests ahead of our own at all times. Unlike brokers or product sales reps, we do not earn commissions on proprietary investment products, mutual funds, or insurance wrappers. This completely eliminates conflicts of interest, aligning our recommendations purely with your wealth objectives.",
    category: "Financial Planning"
  },
  {
    id: "faq-2",
    question: "How are your advisory fees structured?",
    answer: "We believe in total cost transparency. Our services are billed on a flat, transparent Assets Under Management (AUM) fee starting at 1.00% annually for portfolios under $1M, scaling down progressively with household assets size. For standalone complex tax strategies or deep business exits plans, we also offer flat retainer-based models. We never charge hidden fees, transaction markups, or receive third-party kickbacks.",
    category: "Fees"
  },
  {
    id: "faq-3",
    question: "Do you have a minimum account size for management?",
    answer: "Typically, we specialize in serving households and institutions with at least $500,000 in investable assets. However, we also support emerging high-earning professionals, next-generation business owners, or children of existing clients through flat advisory retainer models. Our focus is on the fit and complexity rather than rigid limits.",
    category: "Investment Management"
  },
  {
    id: "faq-4",
    question: "How often will we hold wealth progress reviews?",
    answer: "We design review cadences around your lifestyle. Typically, we host formal comprehensive tax, portfolio, and goals reviews semi-annually or annually. However, you maintain real-time absolute visibility via your secure Client Portal. Additionally, our advisors are always available via secure-chat, phone, or instant meeting booking for any emergent questions.",
    category: "Client Portal"
  },
  {
    id: "faq-5",
    question: "What is your investment philosophy?",
    answer: "We build evidence-based, tax-loss harvested, globally diversified portfolios. Rather than seeking speculative short-term stock picks or speculative fads, we focus on institutional-grade factor exposure, low-cost institutional funds, passive-active pairing, and intensive asset-location strategies to shelter distributions from high taxes.",
    category: "Investment Management"
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: "lead-1",
    name: "Robert Grayson",
    email: "robert.g@techcorp.com",
    phone: "(415) 555-8291",
    serviceInterest: "Tax Strategy & Stock Options",
    source: "Google Search (Local Fiduciary Advisor)",
    pipelineStage: "New Lead",
    notes: "Executive at high-growth developer firm. Holds substantial non-qualified options set to vest, seeking advanced multi-tier tax shield suggestions.",
    createdAt: "2026-06-03T11:20:00Z",
    lastContacted: "2026-06-04T15:30:00Z",
    estimatedAum: 1450000
  },
  {
    id: "lead-2",
    name: "Sarah and David Miller",
    email: "sd.miller@gmail.com",
    phone: "(312) 555-0104",
    serviceInterest: "Retirement Planning",
    source: "Referral from existing client",
    pipelineStage: "Qualified",
    notes: "Looking to retire over the next 18 months. Need sequence of returns insulation and custom social security calculation comparison.",
    createdAt: "2026-05-29T14:15:00Z",
    lastContacted: "2026-05-30T09:00:00Z",
    estimatedAum: 2100000
  },
  {
    id: "lead-3",
    name: "Arthur Pendelton",
    email: "arthur@pendeltonmfg.com",
    phone: "(617) 555-9271",
    serviceInterest: "Business Owner Exit & Transition",
    source: "Insights Portal (Sunset Tax Article)",
    pipelineStage: "Consultation Scheduled",
    notes: "Owner of industrial manufacturing company. Exploring generational buyout or third party exit. Aiming for late 2027 closing target.",
    createdAt: "2026-05-25T10:05:00Z",
    lastContacted: "2026-06-02T13:45:00Z",
    estimatedAum: 5000000
  },
  {
    id: "lead-4",
    name: "Dr. Evelyn Vance",
    email: "evance.md@cardioassoc.org",
    phone: "(917) 555-3341",
    serviceInterest: "Investment Management",
    source: "LinkedIn",
    pipelineStage: "Proposal Sent",
    notes: "Chief of Cardiology at major hospital network. Currently self-directing via Vanguard. Intrigued by tax-optimized alternative real asset pools.",
    createdAt: "2026-05-12T08:30:00Z",
    lastContacted: "2026-06-05T16:15:00Z",
    estimatedAum: 3750000
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "appt-1",
    clientName: "Arthur Pendelton",
    clientEmail: "arthur@pendeltonmfg.com",
    clientPhone: "(617) 555-9271",
    advisorName: "Marcus Sterling, CFP®",
    date: "2026-06-12",
    time: "10:00 AM",
    serviceInterest: "Business Owner Exit & Transition",
    status: "Confirmed",
    remindersSent: true,
    notes: "Introductory 30-min call focusing on corporate valuation frameworks.",
    createdAt: "2026-05-25T10:05:00Z"
  },
  {
    id: "appt-2",
    clientName: "Eleanor & Christopher Vance",
    clientEmail: "ev@vancefamilylaw.com",
    clientPhone: "(312) 555-2244",
    advisorName: "Elena Rostova, CFA, CPA",
    date: "2026-06-15",
    time: "02:00 PM",
    serviceInterest: "Tax Strategy & Advanced Trust Structures",
    status: "Confirmed",
    remindersSent: false,
    notes: "Annual complex partnership review. Setting up Irrevocable Life Insurance Trusts (ILITs).",
    createdAt: "2026-06-01T09:30:00Z"
  }
];

export const INITIAL_CLIENTS_DATA = [
  {
    id: "client-1",
    email: "sd.miller@gmail.com",
    name: "Sarah & David Miller",
    phone: "(312) 555-0104",
    advisorName: "Julian Vance, CFP®",
    city: "Chicago, IL",
    occupation: "Senior Systems Architect / Educator",
    assets: 2315000,
    activeSince: "2023",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "client-2",
    email: "ev@vancefamilylaw.com",
    name: "Eleanor & Christopher Vance",
    phone: "(312) 555-2244",
    advisorName: "Elena Rostova, CFA, CPA",
    city: "Boston, MA",
    occupation: "Senior Corporate Partner / Retired Judge",
    assets: 4890000,
    activeSince: "2021",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "client-3",
    email: "owner.al@graysonforge.com",
    name: "Albert Henderson",
    phone: "(617) 555-1100",
    advisorName: "Marcus Sterling, CFP®",
    city: "Seattle, WA",
    occupation: "Founder, Grayson Forge Inc.",
    assets: 8400000,
    activeSince: "2019",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  }
];

export const INITIAL_PORTFOLIOS: { [clientId: string]: FinancialPortfolio } = {
  "client-1": {
    clientId: "client-1",
    netWorth: 2315000,
    cash: 185000,
    investments: 1680000,
    realEstate: 450000,
    liabilities: 0,
    subAccounts: [
      { id: "sub-1", institution: "Charles Schwab (Apex Trust)", accountType: "Traditional Rollover IRA", accountNumber: "• • • • 9012", balance: 940000, lastSynced: "Real-time" },
      { id: "sub-2", institution: "Charles Schwab (Apex Trust)", accountType: "Roth Conversion IRA", accountNumber: "• • • • 1142", balance: 420000, lastSynced: "Real-time" },
      { id: "sub-3", institution: "Fidelity Investments", accountType: "Corporate 403(b) Account", accountNumber: "• • • • 6678", balance: 320000, lastSynced: "Real-time" },
      { id: "sub-4", institution: "Charles Schwab (Apex Trust)", accountType: "Joint High Yield Trust Account", accountNumber: "• • • • 4410", balance: 185000, lastSynced: "Real-time" }
    ],
    assetAllocation: [
      { name: "US Large Cap Factors", value: 35, color: "#0b1f3a" },
      { name: "Global Developed Equity", value: 20, color: "#20406e" },
      { name: "Emerging Markets Elite", value: 10, color: "#4a638a" },
      { name: "Municipal Tax-Free Bonds", value: 20, color: "#c9a227" },
      { name: "Sovereign Treasuries", value: 10, color: "#ecc74f" },
      { name: "Liquid Core Cash", value: 5, color: "#1f8a4d" }
    ],
    monthlyChanges: [
      { month: "Jan 26", netWorth: 2240000, portfolioGrowth: 1.8 },
      { month: "Feb 26", netWorth: 2265000, portfolioGrowth: 1.1 },
      { month: "Mar 26", netWorth: 2280000, portfolioGrowth: 0.7 },
      { month: "Apr 26", netWorth: 2291000, portfolioGrowth: 0.5 },
      { month: "May 26", netWorth: 2307000, portfolioGrowth: 1.4 },
      { month: "Jun 26", netWorth: 2315000, portfolioGrowth: 1.2 }
    ]
  },
  "client-2": {
    clientId: "client-2",
    netWorth: 4890000,
    cash: 240000,
    investments: 3450000,
    realEstate: 1200000,
    liabilities: 0,
    subAccounts: [
      { id: "sub-5", institution: "Charles Schwab Custody", accountType: "Joint Trust Managed", accountNumber: "• • • • 7741", balance: 2210000, lastSynced: "Real-time" },
      { id: "sub-6", institution: "Charles Schwab Custody", accountType: "Irrevocable Spousal SLAT", accountNumber: "• • • • 8820", balance: 1240000, lastSynced: "Real-time" },
      { id: "sub-7", institution: "SVB Cash Management", accountType: "High Yield Core Vault", accountNumber: "• • • • 0092", balance: 240000, lastSynced: "Real-time" }
    ],
    assetAllocation: [
      { name: "US Growth Factor", value: 30, color: "#0b1f3a" },
      { name: "International Dividend", value: 15, color: "#20406e" },
      { name: "Private Real Estate Fund", value: 20, color: "#c9a227" },
      { name: "Municipal Bonds Core", value: 25, color: "#4a638a" },
      { name: "Alternatives Group", value: 5, color: "#ecc74f" },
      { name: "Cash Cushion", value: 5, color: "#1f8a4d" }
    ],
    monthlyChanges: [
      { month: "Jan 26", netWorth: 4790000, portfolioGrowth: 1.2 },
      { month: "Feb 26", netWorth: 4810000, portfolioGrowth: 0.4 },
      { month: "Mar 26", netWorth: 4835000, portfolioGrowth: 0.9 },
      { month: "Apr 26", netWorth: 4842000, portfolioGrowth: 0.2 },
      { month: "May 26", netWorth: 4870000, portfolioGrowth: 1.6 },
      { month: "Jun 26", netWorth: 4890000, portfolioGrowth: 1.1 }
    ]
  },
  "client-3": {
    clientId: "client-3",
    netWorth: 8400000,
    cash: 650000,
    investments: 5250000,
    realEstate: 2500000,
    liabilities: 0,
    subAccounts: [
      { id: "sub-8", institution: "Morgan Stanley Private", accountType: "Corporate Controlled Account", accountNumber: "• • • • 4481", balance: 3600000, lastSynced: "Real-time" },
      { id: "sub-9", institution: "Charles Schwab Custody", accountType: "Individual Fiduciary Brokerage", accountNumber: "• • • • 5109", balance: 1650000, lastSynced: "Real-time" },
      { id: "sub-10", institution: "First Republic Capital", accountType: "Cash Sweep", accountNumber: "• • • • 1172", balance: 650000, lastSynced: "Real-time" }
    ],
    assetAllocation: [
      { name: "US Growth Equity", value: 40, color: "#0b1f3a" },
      { name: "Global Markets Blend", value: 15, color: "#20406e" },
      { name: "Sovereign Debt", value: 15, color: "#4a638a" },
      { name: "Venture/PE Pools", value: 15, color: "#c9a227" },
      { name: "Direct Property Portfolio", value: 10, color: "#ecc74f" },
      { name: "Liquid Assets", value: 5, color: "#1f8a4d" }
    ],
    monthlyChanges: [
      { month: "Jan 26", netWorth: 8180000, portfolioGrowth: 2.1 },
      { month: "Feb 26", netWorth: 8220000, portfolioGrowth: 0.8 },
      { month: "Mar 26", netWorth: 8290000, portfolioGrowth: 1.5 },
      { month: "Apr 26", netWorth: 8310000, portfolioGrowth: 0.3 },
      { month: "May 26", netWorth: 8365000, portfolioGrowth: 1.1 },
      { month: "Jun 26", netWorth: 8400000, portfolioGrowth: 0.9 }
    ]
  }
};

export const INITIAL_GOALS: Goal[] = [
  {
    id: "goal-1",
    clientId: "client-1",
    title: "Secure Early Retirement Comfort Goal",
    category: "Retirement",
    targetAmount: 2500000,
    currentAmount: 2315000,
    targetDate: "2027-12",
    setDate: "2023-01",
    status: "On Track"
  },
  {
    id: "goal-2",
    clientId: "client-1",
    title: "Grandchildren Estate Gifting Multiplier",
    category: "Estate Offer",
    targetAmount: 500000,
    currentAmount: 420000,
    targetDate: "2032-06",
    setDate: "2024-03",
    status: "Ahead of Schedule"
  },
  {
    id: "goal-3",
    clientId: "client-2",
    title: "Vance Generation Trust Allocation",
    category: "Estate Offer",
    targetAmount: 5000000,
    currentAmount: 4890000,
    targetDate: "2028-01",
    setDate: "2021-05",
    status: "On Track"
  },
  {
    id: "goal-4",
    clientId: "client-3",
    title: "Grayson Forge Business Exit Safety Target",
    category: "Business Exit",
    targetAmount: 10000000,
    currentAmount: 8400000,
    targetDate: "2027-10",
    setDate: "2019-11",
    status: "On Track"
  }
];

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: "doc-1",
    name: "2025_Joint_Tax_Return_Filed_Federal.pdf",
    category: "Tax Return",
    size: "4.2 MB",
    uploadedBy: "Client",
    uploadedAt: "2026-04-14T11:20:00Z",
    url: "#",
    sharedWithId: "client-1"
  },
  {
    id: "doc-2",
    name: "Q1_2026_Apex_Fiduciary_Stewardship_Report.pdf",
    category: "Investment Statement",
    size: "1.8 MB",
    uploadedBy: "Advisor",
    uploadedAt: "2026-04-05T09:00:00Z",
    url: "#",
    sharedWithId: "client-1"
  },
  {
    id: "doc-3",
    name: "Miller_Generational_Health_Care_Proxy_Draft.pdf",
    category: "Estate Plan",
    size: "820 KB",
    uploadedBy: "Advisor",
    uploadedAt: "2025-11-18T14:30:00Z",
    url: "#",
    sharedWithId: "client-1"
  },
  {
    id: "doc-4",
    name: "Vance_Master_SLAT_Agreement_Fully_Executed.pdf",
    category: "Agreement",
    size: "12.4 MB",
    uploadedBy: "Advisor",
    uploadedAt: "2025-12-19T10:00:00Z",
    url: "#",
    sharedWithId: "client-2"
  },
  {
    id: "doc-5",
    name: "Annual_Tax_Sunsetting_Review_June_2026.pdf",
    category: "Advisor Letter",
    size: "310 KB",
    uploadedBy: "Advisor",
    uploadedAt: "2026-06-05T16:15:00Z",
    url: "#",
    sharedWithId: "client-2"
  }
];

export const INITIAL_MESSAGES = [
  {
    id: "msg-1",
    senderId: "advisor-3",
    senderName: "Julian Vance, CFP®",
    senderRole: "Advisor" as const,
    receiverId: "client-1",
    content: "Hi Sarah and David, I have reviewed the social security calculations for you both. There is a detailed PDF draft in your Document Vault. Let's discuss it next Tuesday during our check-in.",
    timestamp: "2026-06-05T10:30:00Z",
    read: true
  },
  {
    id: "msg-2",
    senderId: "client-1",
    senderName: "Sarah & David Miller",
    senderRole: "Client" as const,
    receiverId: "advisor-3",
    content: "Thanks Julian! We received the alert and looked at the charts. The lifetime deferral model looks fantastic and makes perfect sense for David's timeline.",
    timestamp: "2026-06-05T14:45:00Z",
    read: true
  },
  {
    id: "msg-3",
    senderId: "advisor-2",
    senderName: "Elena Rostova, CFA, CPA",
    senderRole: "Advisor" as const,
    receiverId: "client-2",
    content: "Eleanor, regarding your partnership distributions, we have successfully drafted the trust allocations. Let me know when you can review.",
    timestamp: "2026-06-06T09:12:00Z",
    read: false
  }
];
