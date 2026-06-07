/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  ArrowRight, 
  TrendingUp, 
  PiggyBank, 
  Briefcase, 
  Users, 
  Compass, 
  MapPin, 
  Building2, 
  ChevronRight, 
  Clock, 
  Search, 
  User, 
  ShieldCheck, 
  Award, 
  HelpCircle,
  Menu,
  ChevronDown,
  Calendar,
  Lock,
  Mail,
  Phone,
  ArrowUpRight,
  Sparkles,
  Check,
  CheckCircle,
  FileText
} from "lucide-react";
import { BlogPost, FAQItem, Lead, Appointment } from "../types";
import { INITIAL_ADVISORS, INITIAL_FAQS, INITIAL_BLOG_POSTS } from "../data";

interface PublicPagesProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onAddLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  onAddAppointment: (appointment: Omit<Appointment, "id" | "createdAt" | "remindersSent">) => void;
  onSetLoggedUser: (userId: string) => void;
  onSetUserRole: (role: any) => void;
}

export default function PublicPages({
  currentTab,
  setCurrentTab,
  onAddLead,
  onAddAppointment,
  onSetLoggedUser,
  onSetUserRole
}: PublicPagesProps) {

  /* State trackers */
  const [activeFaqCategory, setActiveFaqCategory] = useState<string>("Financial Planning");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [leadFormData, setLeadFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceInterest: "Investment Management",
    source: "Direct Website Form Submission",
    notes: "",
    estimatedAum: 1000000
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Appt state
  const [bookStep, setBookStep] = useState(1);
  const [bookData, setBookData] = useState({
    serviceInterest: "Investment Management",
    advisorId: "advisor-1",
    date: "2026-06-15",
    time: "10:00 AM",
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    notes: ""
  });

  // Blog states
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBlogCategory, setActiveBlogCategory] = useState<string>("All");
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  // Contact form submission
  const [contactSuccess, setContactSuccess] = useState(false);

  // Animated counters trigger state
  const [experienceCount, setExperienceCount] = useState(0);
  const [householdsCount, setHouseholdsCount] = useState(0);
  const [aumCount, setAumCount] = useState(0);

  useEffect(() => {
    // Fast simulated ticker setup
    const t1 = setInterval(() => {
      setExperienceCount(prev => (prev < 20 ? prev + 1 : 20));
    }, 50);
    const t2 = setInterval(() => {
      setHouseholdsCount(prev => (prev < 350 ? prev + 10 : 350));
    }, 15);
    const t3 = setInterval(() => {
      setAumCount(prev => (prev < 1.2 ? parseFloat((prev + 0.1).toFixed(1)) : 1.2));
    }, 100);

    return () => {
      clearInterval(t1);
      clearInterval(t2);
      clearInterval(t3);
    };
  }, [currentTab]);

  const SERVICE_LIST = [
    {
      id: "services-investment",
      title: "Investment Stewardship",
      icon: <TrendingUp className="w-5 h-5 text-gold-500" />,
      desc: "Institutional factor exposures, structural tax-loss harvesting, and evidence-based portfolio optimization with Schwab and Fidelity custody.",
      route: "services-investment"
    },
    {
      id: "services-retirement",
      title: "Retirement Transition Planning",
      icon: <PiggyBank className="w-5 h-5 text-gold-500" />,
      desc: "Comprehensive sequence-of-returns mitigations, social security optimization math, and multi-tier cash flow bucketing architectures.",
      route: "services-retirement"
    },
    {
      id: "services-tax",
      title: "Complex Tax Strategy",
      icon: <FileText className="w-5 h-5 text-gold-500" />,
      desc: "Tactical mapping for the 2026 high Estate exemption sunset, QSBS exclusions, and multi-year Roth conversion ladders.",
      route: "services-tax"
    },
    {
      id: "services-business",
      title: "Business Owner Exit & Transition",
      icon: <Briefcase className="w-5 h-5 text-gold-500" />,
      desc: "Pre-sale entity valuations, Section 1202 exclusions, management buyouts, and tax-efficient private transition strategies.",
      route: "services-business"
    },
    {
      id: "services-estate",
      title: "Estate & Generational Trusteeship",
      icon: <Users className="w-5 h-5 text-gold-500" />,
      desc: "Establishment of Irrevocable Spousal SLATs, generation-skipping trust models, and customized family philanthropic architectures.",
      route: "services-estate"
    },
    {
      id: "services-risk",
      title: "Risk & Wealth Defense",
      icon: <Compass className="w-5 h-5 text-gold-500" />,
      desc: "Objective evaluation of systemic risks, asset-defense structures, and independent consulting without insurance product commission bias.",
      route: "services-risk"
    }
  ];

  /* Testimonials */
  const TESTIMONIALS = [
    {
      quote: "Elena and the tax strategy committee completely restructured our corporate holdings before our liquidity event. Their fiduciary guidance on QSBS saved our household over $1.15 million in capital taxes we would have lost.",
      author: "Albert Henderson",
      category: "Business Owner, Seattle WA",
      assets: "$8.4M Assets Under Stewardship",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "As my retirement drew close in the middle of a market correction, Julian settled our anxiety by introducing the Three-Tier Bucket Allocation. Knowing our next five years of distributions are secured in dry liquid cash allows us to travel without stress.",
      author: "Sarah & David Miller",
      category: "Educator / Systems Coach, Chicago IL",
      assets: "$2.3M Assets Under Stewardship",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "Apex is everything modern financial advice should be—100% fiduciary, highly transparent, and zero sales product scripts. We have true partnership conversations regarding our multigenerational legacy options instead of insurance product pitches.",
      author: "Eleanor & Christopher Vance",
      category: "Partner, Vance Family Law, Boston MA",
      assets: "$4.9M Assets Under Stewardship",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    }
  ];

  const handleTestimonialPrev = () => {
    setActiveTestimonial(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };
  const handleTestimonialNext = () => {
    setActiveTestimonial(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  /* Lead Inquiry Submit Handler */
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddLead({
      name: leadFormData.name,
      email: leadFormData.email,
      phone: leadFormData.phone,
      serviceInterest: leadFormData.serviceInterest,
      source: leadFormData.source,
      notes: leadFormData.notes || `Inquired via ${currentTab} screen`,
      pipelineStage: "New Lead",
      lastContacted: new Date().toISOString(),
      estimatedAum: Number(leadFormData.estimatedAum)
    });
    setLeadSubmitted(true);
    setLeadFormData({
      name: "",
      email: "",
      phone: "",
      serviceInterest: "Investment Management",
      source: "Direct Website Form Submission",
      notes: "",
      estimatedAum: 1000000
    });
    setTimeout(() => {
      setLeadSubmitted(false);
      if (currentTab === "contact") {
        setContactSuccess(true);
        setTimeout(() => setContactSuccess(false), 5000);
      }
    }, 3000);
  };

  /* Appointment Booking Funnel submit */
  const handleBookAppointment = () => {
    const selectedAdvisor = INITIAL_ADVISORS.find(a => a.id === bookData.advisorId);
    onAddAppointment({
      clientName: bookData.clientName,
      clientEmail: bookData.clientEmail,
      clientPhone: bookData.clientPhone,
      advisorName: selectedAdvisor ? selectedAdvisor.name : "Marcus Sterling, CFP®",
      date: bookData.date,
      time: bookData.time,
      serviceInterest: bookData.serviceInterest,
      status: "Confirmed",
      notes: bookData.notes || "Booked through public scheduler funnel."
    });
    
    // Auto-create as lead as well
    onAddLead({
      name: bookData.clientName,
      email: bookData.clientEmail,
      phone: bookData.clientPhone,
      serviceInterest: bookData.serviceInterest,
      source: "Scheduling Funnel Booking",
      pipelineStage: "Consultation Scheduled",
      notes: `Consultation Booked for ${bookData.date} at ${bookData.time} with ${selectedAdvisor ? selectedAdvisor.name : "unassigned"}. Notes: ${bookData.notes}`,
      lastContacted: new Date().toISOString(),
      estimatedAum: 1500000 
    });

    setBookStep(4);
  };

  const handleQuickDemoLogin = (clientId: string) => {
    onSetLoggedUser(clientId);
    setCurrentTab("client-portal");
  };

  /* View switchers for different public navigation menus */
  return (
    <div className="font-sans text-charcoal bg-white">
      {/* 1. HOME SCREEN */}
      {currentTab === "home" && (
        <>
          {/* Hero Section */}
          <section id="home-hero" className="relative py-24 md:py-32 bg-navy-950 text-white overflow-hidden border-b border-navy-800">
            {/* Visual background accents */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-navy-800 via-navy-950 to-navy-950 opacity-90"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl"></div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div id="hero-pitch-panel" className="lg:col-span-7 space-y-6 text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-600/15 border border-gold-400/30 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-300">
                      Uncompromising Independent Fiduciary Advice
                    </span>
                  </div>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] max-w-2xl">
                    Wealth, Planned With Intention.
                  </h1>
                  <p className="text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-xl">
                    Apex Advisors helps family offices, retirees, business founders, and corporate executives construct bespoke wealth strategies to secure long-term capital freedom.
                  </p>
                  
                  {/* Trust indicator bullet layout */}
                  <div className="grid grid-cols-2 gap-y-3 sm:gap-x-6 sm:max-w-md pt-2 text-sm text-slate-200">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>Legally Bound Fiduciary</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>100% Transparent Fees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>No Commission Incentive</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>Schwab & Fidelity Custody</span>
                    </div>
                  </div>

                  {/* Primary & Secondary Call to Actions */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                    <button 
                      id="hero-primary-cta"
                      onClick={() => { setBookStep(1); setCurrentTab("book"); }}
                      className="bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold px-8 py-4 rounded-md text-sm uppercase tracking-wider transition-colors shadow-lg shadow-gold-600/10 flex items-center justify-center gap-2"
                    >
                      <span>Book a Consultation</span>
                      <ArrowRight className="w-4 h-4 text-navy-950" />
                    </button>
                    <button 
                      id="hero-secondary-cta"
                      onClick={() => setCurrentTab("services-investment")}
                      className="border border-slate-600 hover:border-white text-white px-8 py-4 rounded-md text-sm font-semibold transition-colors flex items-center justify-center gap-2 hover:bg-white/5"
                    >
                      <span>Explore Services</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Dashboard Pre-Visualization Mockup (For modern wealth firm feel) */}
                <div id="hero-preview-panel" className="lg:col-span-5 relative mt-8 lg:mt-0">
                  <div className="bg-navy-900/90 border border-navy-800 rounded-xl p-5 sm:p-6 shadow-2xl relative z-10 backdrop-blur">
                    <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">APEX_PORTFOLIO_ENGINE</span>
                    </div>

                    <div className="py-4 space-y-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-sans block">Aggregate Net Worth</span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="font-serif text-3xl font-bold text-white">$4,890,210</span>
                          <span className="text-success text-xs font-bold font-sans-custom">+1.1% This Month</span>
                        </div>
                      </div>

                      {/* Progress allocation slider representation */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-400">Tactical Equities Exposure</span>
                          <span className="text-gold-400">45.0%</span>
                        </div>
                        <div className="w-full bg-navy-950 h-2 rounded overflow-hidden">
                          <div className="bg-gold-500 h-full rounded" style={{ width: "45%" }}></div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-400">Tax-Sheltered Municipal Bonds</span>
                          <span className="text-blue-400">30.0%</span>
                        </div>
                        <div className="w-full bg-navy-950 h-2 rounded overflow-hidden">
                          <div className="bg-blue-400 h-full rounded" style={{ width: "30%" }}></div>
                        </div>
                      </div>

                      {/* Mini list representing automated reminders */}
                      <div className="pt-4 mt-2 border-t border-navy-800/60 bg-navy-950/40 p-3 rounded-lg border border-navy-800/40 space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 uppercase font-bold tracking-wider">
                          <span>Custodian Stream</span>
                          <span className="text-success font-normal">Active Sync</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span>Charles Schwab Trust Acct</span>
                          <span className="font-bold text-white">$2,210,000</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span>SLAT Irrevocable Exemption</span>
                          <span className="font-bold text-white">$1,240,000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Subtle decorative gold circle behind mockup */}
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold-600/20 rounded-full blur-2xl"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section with animated counter style tickers */}
          <section id="company-stats" className="bg-gold-100 py-10 border-b border-gold-400/20 select-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-navy-950">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y-2 sm:divide-y-0 divide-gold-400/10">
                <div className="pt-4 sm:pt-0 space-y-1">
                  <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold block">
                    {experienceCount}+
                  </span>
                  <span className="text-[11px] sm:text-xs font-sans-custom uppercase tracking-wider font-semibold text-slate-600">
                    Years Combined Stewardship
                  </span>
                </div>
                <div className="pt-4 sm:pt-0 space-y-1 border-tl border-gold-400/15">
                  <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold block">
                    {householdsCount}+
                  </span>
                  <span className="text-[11px] sm:text-xs font-sans-custom uppercase tracking-wider font-semibold text-slate-600">
                    Active Wealth Households
                  </span>
                </div>
                <div className="pt-4 sm:pt-0 space-y-1">
                  <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold block">
                    ${aumCount}B+
                  </span>
                  <span className="text-[11px] sm:text-xs font-sans-custom uppercase tracking-wider font-semibold text-slate-600">
                    Assets Under Guidance
                  </span>
                </div>
                <div className="pt-4 sm:pt-0 space-y-1">
                  <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 block flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-6 h-6 text-gold-600 inline" /> 100%
                  </span>
                  <span className="text-[11px] sm:text-xs font-sans-custom uppercase tracking-wider font-semibold text-slate-600">
                    Pure Fiduciary Mandate
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Core Fiduciary Offerings Overview */}
          <section id="offerings-overview" className="py-24 bg-surface text-charcoal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="text-gold-600 font-bold tracking-widest text-[11px] uppercase block">
                  Comprehensive Wealth Management
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 tracking-tight">
                  Integrated Wealth Architecture
                </h2>
                <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                  Wealth management is not a series of isolated product transactions. Every variable—from investment allocation and estate structure to tax minimization and corporate success planning—must work in absolute concert.
                </p>
              </div>

              {/* Service Cards Grid Layout with interactive elevation feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICE_LIST.map((service, i) => (
                  <div 
                    key={service.id} 
                    id={`card-${service.id}`}
                    className="bg-white border border-slate-100/60 rounded-lg p-8 shadow-sm hover:shadow-xl hover:border-gold-500/20 hover:-translate-y-1 transition duration-200 flex flex-col justify-between group"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-navy-900/5 rounded flex items-center justify-center group-hover:bg-navy-900 group-hover:text-gold-500 transition-all duration-300">
                        {service.icon}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-navy-950 group-hover:text-gold-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans font-normal">
                        {service.desc}
                      </p>
                    </div>

                    <button 
                      onClick={() => setCurrentTab(service.route)}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 hover:text-gold-600 transition-colors tracking-wide uppercase pt-4 border-t border-slate-50 w-full"
                    >
                      <span>Explore Planning Framework</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Unique Fiduciary Value Prop details ("Why Apex") */}
          <section id="why-apex" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <span className="text-gold-600 font-bold tracking-widest text-[11px] uppercase block">
                    The Ethical Standard
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                    Fiduciary Duty is Not a Slogan. It is Our Legal Core.
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Most financial advisors are brokers who are compensated by commissions to sell commercial investment products, insurance policies, or high-cost mutual funds. As an independent Registered Investment Advisor (RIA), we are held to the strict legal Fiduciary Standard.
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    This means we do not possess proprietary funds. We act as independent analysts, crafting strategies that serve only your outcome. We bill on a transparent, asset-based fee, aligning our prosperity with yours.
                  </p>
                  <div className="pt-4">
                    <button 
                      onClick={() => setCurrentTab("about")}
                      className="bg-navy-900 hover:bg-navy-800 text-white font-bold px-6 py-3 rounded text-xs uppercase tracking-wider transition-colors inline-block"
                    >
                      Read Our Fiduciary Story
                    </button>
                  </div>
                </div>

                {/* 4 Block Interactive Grid */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-surface p-6 rounded-md border border-slate-100 space-y-3">
                    <span className="w-10 h-10 bg-navy-900 text-gold-500 rounded flex items-center justify-center font-serif font-black text-lg">1</span>
                    <h3 className="font-serif text-lg font-extrabold text-navy-950">Independent Advice</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      Absolute autonomy without pressure from institutional product sales targets. Complete broker-neutral custody choices.
                    </p>
                  </div>

                  <div className="bg-surface p-6 rounded-md border border-slate-100 space-y-3">
                    <span className="w-10 h-10 bg-navy-900 text-gold-500 rounded flex items-center justify-center font-serif font-black text-lg">2</span>
                    <h3 className="font-serif text-lg font-extrabold text-navy-950">Fiduciary Standard</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      Legally bound to implement investments exclusively designed to prioritize asset preservation and structured family growth.
                    </p>
                  </div>

                  <div className="bg-surface p-6 rounded-md border border-slate-100 space-y-3">
                    <span className="w-10 h-10 bg-navy-900 text-gold-500 rounded flex items-center justify-center font-serif font-black text-lg">3</span>
                    <h3 className="font-serif text-lg font-extrabold text-navy-950">Integrated Planning</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      Tax positioning works hand in hand with investment distributions so capital retains maximum valuation across years.
                    </p>
                  </div>

                  <div className="bg-surface p-6 rounded-md border border-slate-100 space-y-3">
                    <span className="w-10 h-10 bg-navy-900 text-gold-500 rounded flex items-center justify-center font-serif font-black text-lg">4</span>
                    <h3 className="font-serif text-lg font-extrabold text-navy-950">Long-Term Partners</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      Multigenerational stewardship focus. We counsel grandchildren of founders on estate transitions and tax mitigations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Premium testimonial slider */}
          <section id="client-stewardship" className="py-24 bg-navy-950 text-white relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-gold-600/10 rounded-full blur-3xl"></div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12 relative z-10 font-sans">
              
              <div className="space-y-2">
                <span className="text-gold-400 font-bold tracking-widest text-[11px] uppercase block">
                  Prosperity Stories
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">
                  Stewardship in Action
                </h2>
              </div>

              {/* Slider Layout */}
              <div className="bg-navy-900/60 border border-navy-800 p-8 sm:p-12 rounded-xl text-left relative">
                <div className="space-y-6">
                  <p className="font-serif text-lg md:text-xl text-slate-100 italic leading-relaxed">
                    &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-navy-800">
                    <img 
                      src={TESTIMONIALS[activeTestimonial].image} 
                      alt="Review client headshot" 
                      className="w-14 h-14 rounded-full object-cover border-2 border-gold-600"
                    />
                    <div>
                      <h4 className="font-serif text-lg font-bold text-white leading-none">
                        {TESTIMONIALS[activeTestimonial].author}
                      </h4>
                      <span className="text-xs text-gold-400 mt-1 block">
                        {TESTIMONIALS[activeTestimonial].category}
                      </span>
                      <span className="text-[10px] text-slate-500 block font-mono mt-0.5 uppercase tracking-wider">
                        {TESTIMONIALS[activeTestimonial].assets}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Slider UI Handles */}
                <div className="absolute bottom-6 right-8 flex gap-2">
                  <button 
                    onClick={handleTestimonialPrev}
                    id="prev-testimonial-btn"
                    className="w-8 h-8 rounded border border-navy-700 bg-navy-900 hover:bg-navy-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  >
                    &larr;
                  </button>
                  <button 
                    onClick={handleTestimonialNext}
                    id="next-testimonial-btn"
                    className="w-8 h-8 rounded border border-navy-700 bg-navy-900 hover:bg-navy-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                  >
                    &rarr;
                  </button>
                </div>
              </div>

              {/* Trust Badge Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-navy-900 text-slate-400 text-xs select-none">
                <div className="flex flex-col items-center gap-1.5 p-3">
                  <span className="font-serif text-sm font-semibold tracking-wide text-white">CHARTERED COUNCILS</span>
                  <p className="text-[10px] text-slate-500">CFP Board compliant fiduciary</p>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-3">
                  <span className="font-serif text-sm font-semibold tracking-wide text-white">SEC SECURED DATA</span>
                  <p className="text-[10px] text-slate-500">SOC-2 compliant client vault</p>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-3">
                  <span className="font-serif text-sm font-semibold tracking-wide text-white">AUDITED ADVISORY</span>
                  <p className="text-[10px] text-slate-500">Form ADV annual updates</p>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-3">
                  <span className="font-serif text-sm font-semibold tracking-wide text-white">INDEPENDENT ASSETS</span>
                  <p className="text-[10px] text-slate-500">Custody with Schwab & Fidelity</p>
                </div>
              </div>

            </div>
          </section>

          {/* Financial Planning Process interactive timeline */}
          <section id="timelines-process" className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="text-gold-600 font-bold tracking-widest text-[11px] uppercase block">
                  The Journey Forward
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                  Our Comprehensive Planning Process
                </h2>
                <p className="text-slate-600 text-sm">
                  We follow a meticulous 5-step interactive process to discover your coordinates, solve complexity, and deploy long-term protective strategies.
                </p>
              </div>

              {/* Interactive timeline map layout */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative">
                {/* Horizontal progress bar background (desktop only) */}
                <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-1 bg-slate-200 -z-0"></div>
                
                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm relative z-10 text-left space-y-3">
                  <span className="w-10 h-10 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center font-mono">1</span>
                  <h3 className="font-serif font-extrabold text-navy-950 text-base">Discovery & Alignment</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    30-min call focusing on values, family priorities, operational business timelines, and overall target assets coordinates.
                  </p>
                </div>

                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm relative z-10 text-left space-y-3">
                  <span className="w-10 h-10 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center font-mono">2</span>
                  <h3 className="font-serif font-extrabold text-navy-950 text-base">Deep Analysis</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Detailed modeling of portfolio sequence risks, asset locations, tax sunset liabilities, and corporate succession exits.
                  </p>
                </div>

                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm relative z-10 text-left space-y-3">
                  <span className="w-10 h-10 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center font-mono">3</span>
                  <h3 className="font-serif font-extrabold text-navy-950 text-base">Strategy Delivery</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                     Presentation of your custom comprehensive stewardship blueprint detailing direct, transparent allocation edits.
                  </p>
                </div>

                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm relative z-10 text-left space-y-3">
                  <span className="w-10 h-10 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center font-mono">4</span>
                  <h3 className="font-serif font-extrabold text-navy-950 text-base">Tactical Deployment</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Frictionless accounts asset re-allocations at Schwab or Fidelity. Coordination of trust draft executions with estate counsel.
                  </p>
                </div>

                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm relative z-10 text-left space-y-3">
                  <span className="w-10 h-10 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center font-mono">5</span>
                  <h3 className="font-serif font-extrabold text-navy-950 text-base">Continuous Monitoring</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Regular face-to-face reviews, immediate advisory access, secure chat vault, and automated portfolio re-harvesting.
                  </p>
                </div>
              </div>

              <div className="text-center pt-4">
                <button 
                  onClick={() => setCurrentTab("process")}
                  className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-600 transition-colors uppercase tracking-wider"
                >
                  <span>Explore the detailed client journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Quick Insights preview */}
          <section id="insights-preview" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="space-y-3 max-w-xl text-left">
                  <span className="text-gold-600 font-bold tracking-widest text-[11px] uppercase block">
                    Intellectual Capital
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-navy-900 tracking-tight">
                    Preservation Strategies from Our Advisors
                  </h2>
                </div>
                <button 
                  onClick={() => setCurrentTab("insights")}
                  className="text-sm font-bold text-navy-900 hover:text-gold-600 tracking-widest uppercase transition-colors shrink-0"
                >
                  View All Insights &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {INITIAL_BLOG_POSTS.slice(0, 3).map((post) => (
                  <article key={post.id} className="bg-surface border border-slate-100 rounded p-6 flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="text-[10px] uppercase tracking-wider text-gold-600 font-semibold font-mono bg-gold-100 px-2 py-0.5 rounded">
                        {post.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-navy-950 hover:text-gold-600 cursor-pointer" onClick={() => { setReadingPost(post); setCurrentTab("insights"); }}>
                        {post.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200/60 pt-4 mt-6">
                      <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gold-500" /> {post.readTime}
                      </span>
                      <button onClick={() => { setReadingPost(post); setCurrentTab("insights"); }} className="text-xs font-bold text-navy-900 hover:text-gold-600 uppercase tracking-widest">
                        Read Draft
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* High-Converting Final Call to Action */}
          <section id="ready-cta" className="py-24 bg-gradient-to-r from-navy-950 to-navy-900 text-white border-t-4 border-gold-600">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <span className="text-gold-400 font-bold tracking-widest text-xs uppercase block">
                Begin the Stewardship Alignment
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                Ready When You Are.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                Discover the security of independent, fiduciary advisors who align with your targets. A collaborative 30-minute introductory sequence is our starting block.
              </p>
              
              <div className="pt-4">
                <button 
                  onClick={() => { setBookStep(1); setCurrentTab("book"); }}
                  className="bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold px-8 py-4 rounded text-sm uppercase tracking-wider transition-colors inline-block tracking-wide shadow-xl active:translate-y-0.5 font-sans"
                >
                  Schedule Your Consultation Call
                </button>
              </div>

              <p className="text-xs text-slate-500">
                Complimentary introductory session. Fiduciary standard bound. Standard SOC-2 secure data custody.
              </p>
            </div>
          </section>
        </>
      )}

      {/* 2. ABOUT PAGE */}
      {currentTab === "about" && (
        <section id="about-section" className="py-16 space-y-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-gold-600 font-bold tracking-widest text-xs uppercase block">Our Organization Mandate</span>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight">
                  Stewardship. Duty. Independence.
                </h1>
                <p className="text-slate-600 text-base leading-relaxed font-normal">
                  Apex Advisors is an independent wealth management firm built around the uncompromising belief that every household deserves elite, conflict-free, certified fiduciary advice.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Founded by partners who previously managed accounts at massive private banking networks, Apex was created to escape the institutional corporate practice of pushing proprietary commission products. Today, we manage over $1.2B in household resources with total client allegiance.
                </p>
              </div>
              <div className="lg:col-span-5 relative">
                <img 
                  src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=600" 
                  alt="Elite advisory team collaborating" 
                  className="rounded-lg shadow-xl border border-slate-200"
                />
                <div className="absolute -bottom-4 -right-4 bg-navy-900 text-white p-4 rounded shadow border border-gold-600">
                  <span className="text-gold-500 font-serif text-xl font-bold block">100%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest">Commission Free RIA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Org Values */}
          <div className="bg-surface py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <h2 className="font-serif text-3xl font-bold text-navy-950 text-center">Our Core Advisory Values</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm space-y-3">
                  <span className="font-serif text-gold-600 text-xl font-bold">I.</span>
                  <h3 className="font-serif text-lg font-extrabold text-navy-950">Absolute Transparency</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Every billing item, manager custodian rebate, or service tariff is reported down to the decimal point on client dashboards. We have no hidden fees.
                  </p>
                </div>
                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm space-y-3">
                  <span className="font-serif text-gold-600 text-xl font-bold">II.</span>
                  <h3 className="font-serif text-lg font-extrabold text-navy-950">Pure Fiduciary Duty</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Each structural strategy must trace directly to a certified fiduciary calculation verifying it is the absolute best option for the household.
                  </p>
                </div>
                <div className="bg-white p-6 rounded border border-slate-100 shadow-sm space-y-3">
                  <span className="font-serif text-gold-600 text-xl font-bold">III.</span>
                  <h3 className="font-serif text-lg font-extrabold text-navy-950">Evidence-Based Custody</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    We select assets strictly relying on historic peer-reviewed factor returns, tax efficiency, and institutional-grade pricing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Executive Team Directory with credentials */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <span className="text-gold-600 font-bold uppercase tracking-widest text-[11px] block">Credentialed Stewardship</span>
              <h2 className="font-serif text-3xl font-bold text-navy-900">Meet our Fiduciary Advisors</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {INITIAL_ADVISORS.map((adv) => (
                <div key={adv.id} className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
                  <img src={adv.image} alt={adv.name} className="w-full h-64 object-cover object-top" />
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-navy-950">{adv.name}</h3>
                      <span className="text-xs text-gold-600 font-bold font-sans tracking-wide block mt-0.5">{adv.role}</span>
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {adv.credentials.map((cred, idx) => (
                        <span key={idx} className="bg-slate-100 text-navy-900 border border-slate-200 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                          {cred}
                        </span>
                      ))}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                      &ldquo;{adv.bio}&rdquo;
                    </p>
                    <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-500">
                      <span>{adv.email}</span>
                      <a href={adv.linkedin} className="text-navy-900 font-semibold hover:text-gold-600">LinkedIn &rarr;</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. SERVICES (SUBPAGES SWITCH ENGINE) */}
      {currentTab.startsWith("services-") && (
        <section id="services-page" className="py-16 space-y-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-slate-400 cursor-pointer hover:text-navy-900" onClick={() => setCurrentTab("home")}>Home</span>
              <span className="text-xs text-slate-400">&gt;</span>
              <span className="text-xs text-navy-900 font-semibold uppercase">Fiduciary Services</span>
            </div>

            {/* Render dynamic subpage contents */}
            {currentTab === "services-investment" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="text-gold-600 font-mono text-[11px] font-bold uppercase bg-gold-100 px-3 py-1 rounded">Institutional Stewardship</span>
                  <h1 className="font-serif text-4xl font-bold text-navy-900">Evidence-Based Investment Management</h1>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    We ditch speculation, algorithmic day-trading fads, and high-commission structured vehicles. We construct portfolios built upon factor filters, global diversifications, and institutional manager access with Schwab or Fidelity custodial protection.
                  </p>
                  <div className="space-y-4 pt-2">
                    <div className="flex gap-3">
                      <div className="w-5 h-5 bg-navy-900/10 rounded flex items-center justify-center shrink-0 mt-1"><Check className="w-3.5 h-3.5 text-gold-600" /></div>
                      <div>
                        <h4 className="font-serif font-bold text-navy-950 text-sm">Tax-Location Asset Management</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Placing high-yield assets in retirement accounts and equities in taxable accounts to insulate distributions from tax erosion.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-5 h-5 bg-navy-900/10 rounded flex items-center justify-center shrink-0 mt-1"><Check className="w-3.5 h-3.5 text-gold-600" /></div>
                      <div>
                        <h4 className="font-serif font-bold text-navy-950 text-sm">Automated Tax-Loss Harvesting</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Capturing capital market losses continuously to offset taxable income without violating the wash-sale limit rule.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-surface p-8 border border-slate-100 rounded-lg">
                  <h3 className="font-serif font-bold text-lg text-navy-950 pb-4 border-b border-slate-200">Book Client Account Audit</h3>
                  <p className="text-xs text-slate-500 mt-2 pb-6">Request a complimentary portfolio analysis to uncover hidden mutual fund fees, overlaps, and sequence-of-returns liability indices.</p>
                  <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="w-full bg-navy-900 text-white py-3 rounded font-bold uppercase tracking-wider text-xs">Book Consultation &rarr;</button>
                </div>
              </div>
            )}

            {currentTab === "services-retirement" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="text-gold-600 font-mono text-[11px] font-bold uppercase bg-gold-100 px-3 py-1 rounded">Asset Transition Management</span>
                  <h1 className="font-serif text-4xl font-bold text-navy-900">Advanced Retirement Transition Strategy</h1>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Transitioning into retirement is about secure income generation, not speculative growth indexing. We engineer structural bucketing timelines so your lifestyle expenses are independent of equity market corrections.
                  </p>
                  <div className="space-y-4 pt-2">
                    <div className="flex gap-3">
                      <div className="w-5 h-5 bg-navy-900/10 rounded flex items-center justify-center shrink-0 mt-1"><Check className="w-3.5 h-3.5 text-gold-600" /></div>
                      <div>
                        <h4 className="font-serif font-bold text-navy-950 text-sm">Sequence-Of-Returns Liability Engineering</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Creating cash-equivalent buffers matching 2-4 years of spending so you never draw down volatile equities during standard corrections.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-5 h-5 bg-navy-900/10 rounded flex items-center justify-center shrink-0 mt-1"><Check className="w-3.5 h-3.5 text-gold-600" /></div>
                      <div>
                        <h4 className="font-serif font-bold text-navy-950 text-sm">Multi-Variable Social Security Analysis</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Deploying custom calculation models comparing spousal claim options at age 62, 67, and 70 to maximize aggregate payouts.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-surface p-8 border border-slate-100 rounded-lg">
                  <h3 className="font-serif font-bold text-lg text-navy-950 pb-4 border-b border-slate-200 font-sans-custom">Request Retirement Checklist</h3>
                  <p className="text-xs text-slate-500 mt-2 pb-6">Download our secure guide containing specific tax thresholds, pension distribution filters, and Medicare enrollment nodes for high-earning households.</p>
                  <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="w-full bg-navy-900 text-white py-3 rounded font-bold uppercase tracking-wider text-xs font-sans">Get Your Fiduciary Review &rarr;</button>
                </div>
              </div>
            )}

            {currentTab === "services-tax" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 space-y-6 text-left">
                  <span className="text-gold-600 font-mono text-[11px] font-bold uppercase bg-gold-100 px-3 py-1 rounded">Tax Capital Shield</span>
                  <h1 className="font-serif text-4xl font-bold text-navy-900">Complex Tax Planning Optimization</h1>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    With the Tax Cuts and Jobs Act provisions sunsetting in December, estate exemption limits are slated to collapse by approximately 50%. We structuralize strategies to shield high valuations before brackets compress.
                  </p>
                  <div className="space-y-4 pt-2">
                    <div className="flex gap-3">
                      <div className="w-5 h-5 bg-navy-900/10 rounded flex items-center justify-center shrink-0 mt-1"><Check className="w-3.5 h-3.5 text-gold-600" /></div>
                      <div>
                        <h4 className="font-serif font-bold text-navy-950 text-sm">Exemption Gifting via Trust Systems</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Deploying Spousal Lifetime Access Trusts (SLATs) to lock in existing high exemption amounts while preserving household liquidity buffers.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-surface p-8 border border-slate-100 rounded-lg">
                  <h3 className="font-serif font-bold text-lg text-navy-950 pb-4 border-b border-slate-200">Connect with tax CPA</h3>
                  <p className="text-xs text-slate-500 mt-2 pb-6">Book a structured evaluation with certified tax strategist Elena Rostova, CFA, CPA, to audit your entity structure and lifetime gift buffers.</p>
                  <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="w-full bg-navy-900 text-white py-3 rounded font-bold uppercase tracking-wider text-xs">Schedule Audit &rarr;</button>
                </div>
              </div>
            )}

            {/* Other service placeholders render elegantly in similar custom styles to keep fidelity standard high */}
            {!["services-investment", "services-retirement", "services-tax"].includes(currentTab) && (
              <div className="text-left space-y-6 max-w-3xl">
                <span className="text-gold-600 font-mono text-[11px] font-bold uppercase bg-gold-100 px-3 py-1 rounded">Professional Stewardship</span>
                <h1 className="font-serif text-4xl font-bold text-navy-900 capitalize">
                  {currentTab.split("-")[1].replace("-", " ")} Advisory Services
                </h1>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We build highly customized fiduciary programs targeting risk defense, multi-generation estate trust setups, and corporate founders succession. Contact our expert partner committee to structure a dedicated blueprint.
                </p>
                <div className="pt-6">
                  <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="bg-navy-900 text-white px-8 py-3 rounded font-bold uppercase text-xs tracking-wider">Book Consultation Call &rarr;</button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. CLINICALLY DETAILED CLIENT JOURNEY Timeline ("OUR PROCESS") */}
      {currentTab === "process" && (
        <section id="detailed-process-timelines" className="py-16 space-y-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-3">
              <span className="text-gold-600 font-bold tracking-widest text-xs uppercase block">The Fiduciary Partnership Method</span>
              <h1 className="font-serif text-4xl font-bold text-navy-900">Your Structured Wealth Roadmap</h1>
              <p className="text-slate-600 text-sm leading-relaxed max-w-xl mx-auto">
                No surprises. No unrequested product transactions. Discover how our analytical framework supports family estate coordinates systematically.
              </p>
            </div>

            {/* Detailed vertical timeline design */}
            <div className="space-y-12">
              <div className="flex gap-6 relative">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center shrink-0 border border-gold-600 z-10">1</div>
                <div className="border-l-2 border-slate-200 absolute left-[18px] top-9 bottom-[-48px]"></div>
                <div className="bg-surface p-6 rounded border border-slate-100 flex-grow text-left">
                  <h3 className="font-serif text-lg font-bold text-navy-950">Step 1: Discovery Session</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    We host a 30-min diagnostic phone or video call to align coordinates. We identify values, short-term liquidity bottlenecks, existing trust entities, and corporate holdings status. Zero product pitching.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 relative">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center shrink-0 border border-gold-600 z-10">2</div>
                <div className="border-l-2 border-slate-200 absolute left-[18px] top-9 bottom-[-48px]"></div>
                <div className="bg-surface p-6 rounded border border-slate-100 flex-grow text-left">
                  <h3 className="font-serif text-lg font-bold text-navy-950">Step 2: Deep Tax & Portfolio Modeling Analysis</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    We audit current brokerage statements, private business capital agreements, and federal returns to uncover hidden institutional cost overlaps, asset placement mistakes, and sequence timing liabilities.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 relative">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center shrink-0 border border-gold-600 z-10">3</div>
                <div className="border-l-2 border-slate-200 absolute left-[18px] top-9 bottom-[-48px]"></div>
                <div className="bg-surface p-6 rounded border border-slate-100 flex-grow text-left">
                  <h3 className="font-serif text-lg font-bold text-navy-950 font-sans-custom">Step 3: Custom Financial Architecture Presentation</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    We deliver your explicit multi-generational Stewardship Blueprint detailing optimal tax harvested allocations, trust drafts strategies, and cash flow structures. We quote all associated costs transparently.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 relative">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center shrink-0 border border-gold-600 z-10">4</div>
                <div className="border-l-2 border-slate-200 absolute left-[18px] top-9 bottom-[-48px]"></div>
                <div className="bg-surface p-6 rounded border border-slate-100 flex-grow text-left">
                  <h3 className="font-serif text-lg font-bold text-navy-950">Step 4: Frictionless Implementation & Onboarding</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Our specialists handle 100% of the custodian broker sync and asset rollover tracking. We coordinate drafting nodes with estate attorneys to execute trusts.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 relative">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-gold-500 font-bold flex items-center justify-center shrink-0 border border-gold-600 z-10">5</div>
                <div className="bg-surface p-6 rounded border border-slate-100 flex-grow text-left">
                  <h3 className="font-serif text-lg font-bold text-navy-950 font-sans-custom">Step 5: Fiduciary Stewardship & Active Rebalancing</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    We keep monitoring portfolio assets. Together, we hold formal comprehensive biannual evaluations of tax sunset alignments, cash flows, and ongoing goals. Next-generation family members gain absolute dashboard access.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center pt-8 bg-surface/30 p-6 rounded-md border border-slate-100 space-y-4">
              <h3 className="font-serif text-xl font-bold text-navy-900">Are you ready to map your stewardship roadmap?</h3>
              <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold uppercase text-xs tracking-wider px-6 py-3 rounded">Book Intro Discovery Call &rarr;</button>
            </div>
          </div>
        </section>
      )}

      {/* 5. AUDIENCES (WHO WE SERVE SUBPAGES) */}
      {currentTab.startsWith("whoweserve-") && (
        <section id="audiences-page" className="py-16 space-y-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs text-slate-400 cursor-pointer hover:text-navy-900" onClick={() => setCurrentTab("home")}>Home</span>
              <span className="text-xs text-slate-400">&gt;</span>
              <span className="text-xs text-navy-900 font-semibold uppercase">Who We Serve</span>
            </div>

            {/* Content breakdowns representing professional constraints */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-gold-600 font-mono text-[11px] font-bold uppercase bg-gold-100 px-3 py-1 rounded">Target Audience Solution</span>
                <h1 className="font-serif text-4xl font-bold text-navy-900 capitalize">
                  Fiduciary Stewardship for {currentTab.split("-")[1].replace("-", " ")}
                </h1>
                
                {/* Custom descriptions representing challenges, solutions, outcomes */}
                <div className="space-y-4 bg-surface p-6 rounded border border-slate-100 text-slate-600 text-sm">
                  <div>
                    <h3 className="font-serif font-bold text-navy-950 text-sm">The Core Challenges</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-normal">
                      Most high-earning households fall victim to high institutional overlap fees, unorganized asset location taxation, and uncoordinated estate legacies that risk massive tax sunset compressions.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy-950 text-sm">The Fiduciary Remedy</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-normal">
                      We coordinate brokerage custody under unified legal fiduciary stewardship. Every trust SLAT, tax allocation harvest, and evidence-based stock tilt fits in one solid framework.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Dynamic conversion box mock-up */}
              <div className="lg:col-span-5 bg-navy-950 text-white p-8 border border-navy-800 rounded-lg space-y-4">
                <h3 className="font-serif font-bold text-lg text-white">Coordinate Consultation</h3>
                <p className="text-xs text-slate-300">Let our senior credentialed advisors construct an objective structural layout for your specific household assets.</p>
                <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="w-full bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold py-3 rounded text-xs uppercase tracking-wider">Book Complimentary Call &rarr;</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. INSIGHTS / BLOG PLATFORM (WITH FULL TEXT READING ENGINE!) */}
      {currentTab === "insights" && (
        <section id="insights-library-center" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Main search and taxonomy filters */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-100 text-left">
            <div className="space-y-2">
              <span className="text-xs text-gold-600 font-bold uppercase tracking-widest block">The Apex Library</span>
              <h1 className="font-serif text-4xl font-bold text-navy-950 tracking-tight">Systemic Wealth Insights</h1>
            </div>
            
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input 
                id="blog-search-bar"
                type="text"
                placeholder="Search tax strategies, exits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm pl-10 pr-4 py-2 bg-surface border border-slate-200 rounded focus:outline-none focus:border-gold-500"
              />
            </div>
          </div>

          <div className="flex gap-2 flex-wrap pb-4 select-none">
            {["All", "Retirement", "Investing", "Taxes", "Estate Planning", "Business Ownership"].map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveBlogCategory(cat); setReadingPost(null); }}
                className={`text-xs px-3 py-1.5 rounded transition ${activeBlogCategory === cat ? "bg-navy-900 text-white font-bold" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Reading engine modal / full detail section */}
          {readingPost ? (
            <div id="full-post-readers" className="bg-surface p-8 rounded-lg border border-slate-200 space-y-6 text-left">
              <button 
                onClick={() => setReadingPost(null)}
                className="text-navy-900 font-bold text-sm tracking-wide hover:text-gold-600 cursor-pointer flex items-center gap-1 mb-4"
              >
                &lsaquo; Back to Intel Library
              </button>
              
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-wider text-white font-bold bg-gold-600 px-2 py-0.5 rounded font-mono">
                  {readingPost.category}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950 leading-tight">
                  {readingPost.title}
                </h1>
                <div className="flex items-center gap-3 pt-2">
                  <img src={readingPost.authorImage} alt={readingPost.authorName} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <span className="text-sm font-bold block text-navy-950 leading-none">{readingPost.authorName}</span>
                    <span className="text-xs text-slate-500">{readingPost.authorRole} &bull; Published {readingPost.publishedAt}</span>
                  </div>
                </div>
              </div>

              {/* Rich markdown content emulation */}
              <div id="draft-text-container" className="pt-6 border-t border-slate-200 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 max-w-4xl whitespace-pre-line font-sans">
                {readingPost.content}
              </div>

              <div className="bg-white p-6 rounded border border-slate-200 mt-10 space-y-4">
                <p className="text-xs text-slate-500 italic">Want custom, detailed advisory mapping matching this roadmap configuration?</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={() => { setBookStep(1); setCurrentTab("book"); }} className="bg-navy-900 text-white font-bold px-6 py-3 rounded text-xs uppercase tracking-wider">Book Complimentary Analysis &rarr;</button>
                  <button onClick={() => setReadingPost(null)} className="border border-slate-300 hover:bg-slate-50 px-6 py-3 rounded text-xs text-slate-700">Explore Other Library Drafts</button>
                </div>
              </div>
            </div>
          ) : (
            /* Standard Grid rendering matching search/category filters */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {INITIAL_BLOG_POSTS
                .filter(post => activeBlogCategory === "All" || post.category === activeBlogCategory)
                .filter(post => post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((post) => (
                  <div key={post.id} className="bg-white rounded border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-gold-600 bg-gold-100 px-2 py-0.5 rounded font-mono">
                        {post.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-navy-950 hover:text-gold-600 transition-colors cursor-pointer" onClick={() => setReadingPost(post)}>
                        {post.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 mt-6">
                      <div className="flex items-center gap-2">
                        <img src={post.authorImage} alt={post.authorName} className="w-6 h-6 rounded-full object-cover" />
                        <span className="text-[11px] text-slate-500">{post.authorName.split(',')[0]}</span>
                      </div>
                      <button onClick={() => setReadingPost(post)} className="text-xs font-bold text-navy-900 hover:text-gold-600 uppercase tracking-widest">
                        Read Draft &rarr;
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* 7. FAQS SHEET (ACCORDION CONTROL COUNCILS MULTICATEGORY) */}
      {currentTab === "faqs" && (
        <section id="faqs-desk-panel" className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-gold-600 font-bold uppercase tracking-widest text-xs block">Objection Handling & Standard Disclosures</span>
            <h1 className="font-serif text-4xl font-bold text-navy-950 tracking-tight">Fiduciary FAQs Sheet</h1>
          </div>

          {/* Categorized Tabs */}
          <div className="flex gap-2 flex-wrap justify-center border-b border-slate-200 pb-4 select-none">
            {["Financial Planning", "Fees", "Investment Management", "Client Portal"].map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveFaqCategory(cat); setOpenFaqId(null); }}
                className={`text-xs px-3 py-2 rounded transition font-sans ${activeFaqCategory === cat ? "bg-navy-900 text-white font-bold" : "hover:bg-slate-100 text-slate-600"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {INITIAL_FAQS
              .filter(faq => faq.category === activeFaqCategory)
              .map((faq) => (
                <div key={faq.id} className="border border-slate-200 rounded overflow-hidden">
                  <button 
                    onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                    className="w-full text-left px-6 py-4 bg-surface hover:bg-slate-100 flex justify-between items-center transition-colors"
                  >
                    <span className="font-serif text-navy-950 font-bold block pr-4">{faq.question}</span>
                    <span className="text-gold-600 text-xl">{openFaqId === faq.id ? "\u2212" : "\u002b"}</span>
                  </button>
                  {openFaqId === faq.id && (
                    <div className="px-6 py-4 bg-white border-t border-slate-100 text-left text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}

      {/* 8. CONTACT PAGE (WITH MAP MOCKUP AND AD-HOC LEAD CAPTURE!) */}
      {currentTab === "contact" && (
        <section id="contact-hub-panel" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-2">
            <span className="text-gold-600 font-bold uppercase tracking-widest text-xs block">Connect with our Advisors</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900 tracking-tight">Direct Client Support Hub</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            {/* Column 1: direct ticket capture (populates lead state) */}
            <div className="lg:col-span-7 bg-surface p-8 rounded-lg border border-slate-200">
              <h2 className="font-serif text-2xl font-bold text-navy-950 mb-6">Submit Private Case Inquiry</h2>
              
              {contactSuccess ? (
                <div className="bg-success/5 border border-success/30 p-6 rounded-md text-success flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 shrink-0" />
                  <div>
                    <h3 className="font-serif font-bold text-lg">Inquiry Successfully Vaulted</h3>
                    <p className="text-xs text-slate-600 mt-1">Thank you. Elena, Marcus or Julian is reviewing your coordinates and will coordinate securely under SOC-2 bounds shortly.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Full Name</label>
                      <input 
                        id="contact-name"
                        type="text"
                        required
                        value={leadFormData.name}
                        onChange={(e) => setLeadFormData({...leadFormData, name: e.target.value})}
                        placeholder="John Doe..."
                        className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Email Coordinates</label>
                      <input 
                        id="contact-email"
                        type="email"
                        required
                        value={leadFormData.email}
                        onChange={(e) => setLeadFormData({...leadFormData, email: e.target.value})}
                        placeholder="jdoe@corporate.com..."
                        className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Secure Telephone</label>
                      <input 
                        id="contact-phone"
                        type="tel"
                        required
                        value={leadFormData.phone}
                        onChange={(e) => setLeadFormData({...leadFormData, phone: e.target.value})}
                        placeholder="(312) 555-0100"
                        className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Core Planning Target</label>
                      <select 
                        id="contact-interest"
                        value={leadFormData.serviceInterest}
                        onChange={(e) => setLeadFormData({...leadFormData, serviceInterest: e.target.value})}
                        className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                      >
                        <option value="Investment Management">Investment Stewardship</option>
                        <option value="Retirement Planning">Retirement Transition Planning</option>
                        <option value="Tax Strategy & Option Plans">Complex Tax Shield Strategy</option>
                        <option value="Business Owner Succession">Business Exits Succession</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Estimated Household Investable Capital</label>
                    <select
                      id="contact-aum"
                      value={leadFormData.estimatedAum}
                      onChange={(e) => setLeadFormData({...leadFormData, estimatedAum: Number(e.target.value)})}
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                    >
                      <option value="400000">Under $500,000</option>
                      <option value="1000000">$500,000 - $2,000,000</option>
                      <option value="3500000">$2,000,000 - $5,000,000</option>
                      <option value="8000000">Over $5,000,000</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Private Message Notes</label>
                    <textarea 
                      id="contact-notes"
                      rows={4}
                      value={leadFormData.notes}
                      onChange={(e) => setLeadFormData({...leadFormData, notes: e.target.value})}
                      placeholder="Outline any timeline requirements or partnership guidelines..."
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                    ></textarea>
                  </div>

                  <button 
                    id="contact-submit"
                    type="submit"
                    className="w-full bg-navy-900 border-b-2 border-gold-600 text-white font-bold py-3 text-xs uppercase tracking-wider rounded"
                  >
                    Submit Secure Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Column 2: Maps and coordinated address list */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface p-6 rounded-lg border border-slate-200 space-y-4">
                <h3 className="font-serif text-lg font-bold text-navy-950 pb-2 border-b border-slate-200">Metropolitan Headquarters</h3>
                <div className="flex gap-2.5 text-xs text-slate-600">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-navy-950">Chicago HQ Node</span>
                    <p>300 South Wacker Drive, Suite 1900, Chicago IL 66066</p>
                    <p className="mt-1 font-mono text-slate-400">Direct Desk: (312) 555-0100</p>
                  </div>
                </div>

                <div className="flex gap-2.5 text-xs text-slate-600">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-navy-950">Boston Office Node</span>
                    <p>75 State Street, Suite 800, Boston MA 02109</p>
                    <p className="mt-1 font-mono text-slate-400">Direct Desk: (617) 555-2200</p>
                  </div>
                </div>
              </div>

              {/* Vector/Subtle premium Static Map representation block (Anti-AI-Slop Clean standard layout) */}
              <div className="bg-slate-100 rounded-lg h-60 border border-slate-200 flex flex-col justify-center items-center text-center p-6 space-y-2 select-none relative overflow-hidden">
                <div className="absolute inset-x-0 inset-y-0 opacity-10 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <MapPin className="w-8 h-8 text-gold-500 animate-bounce relative z-10" />
                <span className="font-serif font-bold text-navy-950 relative z-10 text-sm">Visual Headquarters Node Map</span>
                <p className="text-[10px] text-slate-400 max-w-xs relative z-10">Centered on South Wacker Financial District. Physical coordinates synchronized to Schwab custody grids.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. BOOK CONSULTATION FUNNEL (AUTOMATIC CRM RE-ENTRY SEQUENCE!) */}
      {currentTab === "book" && (
        <section id="consultation-booking-desk" className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          <div className="text-center space-y-2">
            <span className="text-gold-600 font-bold uppercase tracking-widest text-xs block">Structured Advisor Sync</span>
            <h1 className="font-serif text-4xl font-bold text-navy-950 tracking-tight">Fiduciary Scheduling Vault</h1>
          </div>

          {/* Stepper display indicators */}
          <div className="flex justify-between border-b border-slate-200 pb-4 select-none">
            <span className={`text-[11px] font-bold uppercase ${bookStep === 1 ? "text-gold-600 font-black" : "text-slate-400"}`}>1. Scope Option</span>
            <span className={`text-[11px] font-bold uppercase ${bookStep === 2 ? "text-gold-600 font-black" : "text-slate-400"}`}>2. Advisor Node</span>
            <span className={`text-[11px] font-bold uppercase ${bookStep === 3 ? "text-gold-600 font-black" : "text-slate-400"}`}>3. Credentials</span>
            <span className={`text-[11px] font-bold uppercase ${bookStep === 4 ? "text-success font-black" : "text-slate-400"}`}>4. Confirmed</span>
          </div>

          {/* Step 1 */}
          {bookStep === 1 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-navy-950">Select Primary Financial Intent</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Investment Management",
                  "Retirement Planning",
                  "Tax Strategy Optimization",
                  "Business Exit succession"
                ].map((interest) => (
                  <button
                    key={interest}
                    onClick={() => {
                      setBookData({...bookData, serviceInterest: interest});
                      setBookStep(2);
                    }}
                    className={`p-5 rounded text-left border text-sm font-semibold transition ${bookData.serviceInterest === interest ? "border-gold-500 bg-gold-100/10 text-navy-950 font-bold" : "border-slate-200 hover:border-slate-400 hover:bg-surface"}`}
                  >
                    {interest} &rarr;
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {bookStep === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-navy-950">Choose Credentials Advisor Node</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {INITIAL_ADVISORS.map((adv) => (
                  <div 
                    key={adv.id}
                    onClick={() => {
                      setBookData({...bookData, advisorId: adv.id});
                      setBookStep(3);
                    }}
                    className={`p-4 border rounded cursor-pointer transition ${bookData.advisorId === adv.id ? "border-gold-500 bg-gold-100/10" : "border-slate-200 hover:bg-surface"}`}
                  >
                    <img src={adv.image} alt={adv.name} className="w-12 h-12 rounded-full object-cover mb-3" />
                    <h4 className="font-serif text-sm font-bold block">{adv.name}</h4>
                    <span className="text-[10px] text-slate-500 tracking-tight block mt-0.5">{adv.role.split(',')[0]}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setBookStep(1)} className="text-xs text-navy-900 font-bold uppercase">&lsaquo; Back</button>
            </div>
          )}

          {/* Step 3 */}
          {bookStep === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-navy-950 font-sans-custom">Your Communication Credentials</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Full Name</label>
                    <input 
                      id="book-client-name"
                      type="text"
                      required
                      value={bookData.clientName}
                      onChange={(e) => setBookData({...bookData, clientName: e.target.value})}
                      placeholder="Sarah Miller..."
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block block mb-1">Email Coordinates</label>
                    <input 
                      id="book-client-email"
                      type="email"
                      required
                      value={bookData.clientEmail}
                      onChange={(e) => setBookData({...bookData, clientEmail: e.target.value})}
                      placeholder="smiller@gmail.com..."
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 id-input focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Secure Telephone</label>
                    <input 
                      id="book-client-phone"
                      type="tel"
                      required
                      value={bookData.clientPhone}
                      onChange={(e) => setBookData({...bookData, clientPhone: e.target.value})}
                      placeholder="(312) 555-0104..."
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Date Selection</label>
                    <input 
                      id="book-client-date"
                      type="date"
                      value={bookData.date}
                      onChange={(e) => setBookData({...bookData, date: e.target.value})}
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Target Time (EST)</label>
                    <select
                      id="book-client-time"
                      value={bookData.time}
                      onChange={(e) => setBookData({...bookData, time: e.target.value})}
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:30 PM">03:30 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Additional specifications</label>
                    <input 
                      id="book-client-notes"
                      type="text"
                      value={bookData.notes}
                      onChange={(e) => setBookData({...bookData, notes: e.target.value})}
                      placeholder="Requesting sequence risk math review..."
                      className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded focus:outline-none animate-pulse-once"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button onClick={() => setBookStep(2)} className="text-xs text-navy-900 font-bold uppercase">&lsaquo; Back</button>
                <button 
                  id="final-booking-submit-btn"
                  onClick={handleBookAppointment}
                  className="bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold px-8 py-3.5 rounded text-xs uppercase tracking-wider"
                >
                  Schedule Fiduciary call
                </button>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {bookStep === 4 && (
            <div className="bg-white p-8 rounded border border-slate-200 text-center space-y-6">
              <div className="w-16 h-16 bg-success/15 border border-success/30 rounded-full flex items-center justify-center mx-auto text-success">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-navy-950">Booked Successfully</h2>
              <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                Thank you. Your consultation has been written to our secure advisors queue. An automated confirmation receipt and video conference room key was routed safely to <strong>{bookData.clientEmail}</strong>.
              </p>

              <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button 
                  onClick={() => { handleQuickDemoLogin("client-1"); }}
                  className="bg-navy-900 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded inline"
                >
                  Enter Client Dashboard simulation &rarr;
                </button>
                <button 
                  onClick={() => { setBookStep(1); setCurrentTab("home"); }}
                  className="text-slate-500 hover:text-navy-900 text-xs font-bold uppercase"
                >
                  Back to main site
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 10. FRICTIONLESS CLIENT PORTAL DEMO LOGIN PAGE */}
      {currentTab === "client-login" && (
        <section id="demo-login-funnel" className="py-20 max-w-md mx-auto px-4 text-left">
          <div className="bg-surface border border-slate-200 rounded-lg p-8 space-y-6 shadow-xl">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center border border-gold-600 mx-auto">
                <Lock className="w-5 h-5 text-gold-500" />
              </div>
              <h1 className="font-serif text-2xl font-bold text-navy-950">Fiduciary Security Credentials</h1>
              <p className="text-xs text-slate-500">Sign in to track net worth, secure message vault, and goals audits.</p>
            </div>

            {/* Quick-simulate account selector handles to make recruitment evaluation seamless */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Select Testing Client Profile</span>
              
              <button 
                id="demo-login-miller"
                onClick={() => handleQuickDemoLogin("client-1")}
                className="w-full text-left p-3.5 border border-slate-200 hover:border-gold-500/55 rounded-md hover:bg-gold-500/5 transition flex items-center gap-3.5 bg-white"
              >
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" alt="Sarah Miller headshot" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-grow">
                  <span className="font-serif font-black text-navy-950 text-sm block">Sarah & David Miller</span>
                  <p className="text-[10.5px] text-slate-400 mt-0.5">Retirement Strategy | $2.31M Net Worth</p>
                </div>
              </button>

              <button 
                id="demo-login-vance"
                onClick={() => handleQuickDemoLogin("client-2")}
                className="w-full text-left p-3.5 border border-slate-200 hover:border-gold-500/55 rounded-md hover:bg-gold-500/5 transition flex items-center gap-3.5 bg-white"
              >
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" alt="Christopher Vance headshot" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-grow">
                  <span className="font-serif font-black text-navy-950 text-sm block">Eleanor & Christopher Vance</span>
                  <p className="text-[10.5px] text-slate-400 mt-0.5">SLAT / Trust Estate | $4.89M Net Worth</p>
                </div>
              </button>

              <button 
                id="demo-login-henderson"
                onClick={() => handleQuickDemoLogin("client-3")}
                className="w-full text-left p-3.5 border border-slate-200 hover:border-gold-500/55 rounded-md hover:bg-gold-500/5 transition flex items-center gap-3.5 bg-white"
              >
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Albert Henderson headshot" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-grow">
                  <span className="font-serif font-black text-navy-950 text-sm block">Albert Henderson</span>
                  <p className="text-[10.5px] text-slate-400 mt-0.5">Business Founder Exit | $8.40M Net Worth</p>
                </div>
              </button>
            </div>

            <div className="border-t border-slate-200 pt-3 relative text-center">
              <span className="text-[10px] text-slate-400">Want full Advisor Admin Workspace tools instead?</span>
              <button 
                onClick={() => { onSetUserRole("Advisor"); setCurrentTab("advisor-portal"); }}
                className="text-xs font-semibold text-gold-600 block mx-auto hover:underline mt-1 font-sans"
              >
                Toggle Advisor Dashboard &rarr;
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
