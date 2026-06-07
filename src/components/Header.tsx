/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Building2, 
  ChevronDown, 
  Menu, 
  X, 
  User as UserIcon, 
  ShieldCheck, 
  Briefcase, 
  Calendar,
  Lock,
  Globe2
} from "lucide-react";
import { UserRole } from "../types";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeClientName: string;
  onChangeClient: (clientId: string) => void;
}

export default function Header({ 
  currentTab, 
  setCurrentTab, 
  userRole, 
  setUserRole,
  activeClientName,
  onChangeClient
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [whoWeServeDropdownOpen, setWhoWeServeDropdownOpen] = useState(false);

  const handleNav = (tab: string) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setWhoWeServeDropdownOpen(false);
  };

  return (
    <>
      {/* Simulation/testing controller bar */}
      <div id="simulation-bar" className="bg-navy-950 text-slate-300 text-xs py-1.5 px-4 flex flex-wrap items-center justify-between border-b border-navy-800 font-sans">
        <div className="flex items-center gap-2">
          <span className="inline-flex w-2 h-2 rounded-full bg-gold-500 animate-pulse" id="status-glow"></span>
          <span className="font-semibold uppercase tracking-wider text-[10px] text-gold-400">Fiduciary Demo Node</span>
          <span className="hidden sm:inline text-slate-400">| Preview Role-Based Access Control:</span>
        </div>
        
        <div className="flex items-center gap-2 mt-1 sm:mt-0">
          <span className="text-[11px] text-slate-400">Quick Switch:</span>
          <button 
            id="switch-role-visitor"
            onClick={() => { setUserRole("Visitor"); handleNav("home"); }}
            className={`px-2 py-0.5 rounded transition ${userRole === "Visitor" ? "bg-slate-600 text-white font-medium" : "hover:text-white hover:bg-navy-800"}`}
          >
            Public Site
          </button>
          
          <button 
            id="switch-role-client"
            onClick={() => { setUserRole("Client"); handleNav("client-portal"); }}
            className={`px-2 py-0.5 rounded flex items-center gap-1 transition ${userRole === "Client" ? "bg-gold-600 text-white font-medium" : "hover:text-white hover:bg-navy-800"}`}
          >
            <Lock className="w-3 height-3" /> Client Portal ({activeClientName.split(' ')[2] || 'Miller'})
          </button>
          
          <button 
            id="switch-role-advisor"
            onClick={() => { setUserRole("Advisor"); handleNav("advisor-portal"); }}
            className={`px-2 py-0.5 rounded flex items-center gap-1 transition ${userRole === "Advisor" ? "bg-slate-500 text-white font-medium" : "hover:text-white hover:bg-navy-800"}`}
          >
            <ShieldCheck className="w-3 h-3" /> Advisor Portal
          </button>
        </div>
      </div>

      {/* Main branding header */}
      <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              id="brand-logo"
              onClick={() => handleNav("home")} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center border border-gold-600 shadow-md group-hover:bg-navy-800 transition-colors">
                <Building2 className="w-5.5 h-5.5 text-gold-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-navy-950 uppercase leading-none">
                  Apex Advisors
                </span>
                <span className="text-[9px] uppercase tracking-widest font-sans font-semibold text-slate-500 mt-0.5">
                  Independent Fiduciary
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center gap-7">
              <button 
                id="nav-home"
                onClick={() => handleNav("home")}
                className={`text-sm font-medium transition-colors ${currentTab === "home" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                Home
              </button>
              <button 
                id="nav-about"
                onClick={() => handleNav("about")}
                className={`text-sm font-medium transition-colors ${currentTab === "about" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                About
              </button>

              {/* Services Dropdown */}
              <div className="relative">
                <button 
                  id="nav-services-trigger"
                  onClick={() => {
                    setServicesDropdownOpen(!servicesDropdownOpen);
                    setWhoWeServeDropdownOpen(false);
                  }}
                  className={`text-sm font-medium flex items-center gap-1 transition-colors ${currentTab.startsWith("services") ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesDropdownOpen && (
                  <div id="services-menu" className="absolute left-0 mt-3 w-64 bg-white border border-slate-100 rounded-lg shadow-xl py-2 z-50">
                    <button onClick={() => handleNav("services-investment")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Investment Management</button>
                    <button onClick={() => handleNav("services-retirement")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Retirement Planning</button>
                    <button onClick={() => handleNav("services-tax")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Tax Strategy Optimization</button>
                    <button onClick={() => handleNav("services-business")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Business Owner Succession</button>
                    <button onClick={() => handleNav("services-estate")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Family & Estate Stewardship</button>
                    <button onClick={() => handleNav("services-risk")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Risk & Wealth Insurance</button>
                  </div>
                )}
              </div>

              <button 
                id="nav-process"
                onClick={() => handleNav("process")}
                className={`text-sm font-medium transition-colors ${currentTab === "process" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                Our Process
              </button>

              {/* Who We Serve Dropdown */}
              <div className="relative">
                <button 
                  id="nav-serve-trigger"
                  onClick={() => {
                    setWhoWeServeDropdownOpen(!whoWeServeDropdownOpen);
                    setServicesDropdownOpen(false);
                  }}
                  className={`text-sm font-medium flex items-center gap-1 transition-colors ${currentTab.startsWith("whoweserve") ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
                >
                  Who We Serve
                  <ChevronDown className={`w-4 h-4 transition-transform ${whoWeServeDropdownOpen ? "rotate-180" : ""}`} />
                </button>
                {whoWeServeDropdownOpen && (
                  <div id="whoweserve-menu" className="absolute left-0 mt-3 w-56 bg-white border border-slate-100 rounded-lg shadow-xl py-2 z-50">
                    <button onClick={() => handleNav("whoweserve-individuals")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Successful Individuals</button>
                    <button onClick={() => handleNav("whoweserve-families")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">High-Net-Worth Families</button>
                    <button onClick={() => handleNav("whoweserve-owners")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium">Business Founders</button>
                    <button onClick={() => handleNav("whoweserve-executives")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium font-sans-custom">Corporate Executives</button>
                    <button onClick={() => handleNav("whoweserve-retirees")} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 hover:text-navy-900 font-medium font-sans-custom">Retirees & Transitioners</button>
                  </div>
                )}
              </div>

              <button 
                id="nav-insights"
                onClick={() => handleNav("insights")}
                className={`text-sm font-medium transition-colors ${currentTab === "insights" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                Insights
              </button>
              <button 
                id="nav-faqs"
                onClick={() => handleNav("faqs")}
                className={`text-sm font-medium transition-colors ${currentTab === "faqs" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                FAQs
              </button>
              <button 
                id="nav-contact"
                onClick={() => handleNav("contact")}
                className={`text-sm font-medium transition-colors ${currentTab === "contact" ? "text-navy-900 font-bold" : "text-slate-600 hover:text-navy-900"}`}
              >
                Contact
              </button>
            </nav>

            {/* Desktop Action Buttons bar */}
            <div id="desktop-actions" className="hidden lg:flex items-center gap-4">
              {/* Client portal quick-access login */}
              {userRole === "Client" ? (
                <button 
                  id="client-dash-btn"
                  onClick={() => handleNav("client-portal")}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy-900 bg-slate-50 hover:bg-slate-100 rounded-md border border-slate-200 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-gold-600" />
                  Client: {activeClientName.split(' ')[0]}
                </button>
              ) : userRole === "Advisor" ? (
                <button 
                  id="advisor-dash-btn"
                  onClick={() => handleNav("advisor-portal")}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-md border border-slate-300 transition-colors animate-pulse"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-navy-800" />
                  Advisor Workspace
                </button>
              ) : (
                <button 
                  id="portal-login-btn"
                  onClick={() => handleNav("client-login")}
                  className="flex items-center gap-1 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  Client Portal
                </button>
              )}

              {/* Conversion primary button */}
              <button 
                id="book-cta-btn"
                onClick={() => handleNav("book")}
                className="flex items-center gap-1.5 bg-gradient-to-r from-navy-900 to-navy-800 text-white px-5 py-2.5 rounded-md text-sm font-semibold tracking-wide border-b-2 border-gold-600 hover:from-navy-800 hover:to-navy-700 active:translate-y-0.5 hover:shadow-md transition duration-150"
              >
                <Calendar className="w-4 h-4 text-gold-400" />
                Book Consultation
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-3">
              {/* Instant dynamic shortcut indicator */}
              <button 
                onClick={() => handleNav("book")}
                className="bg-navy-900 text-[11px] text-white px-2.5 py-1.5 rounded font-bold border-b border-gold-600"
              >
                Book
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="p-1.5 text-navy-900 hover:bg-slate-50 rounded-lg border border-slate-100"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide drawer */}
        {mobileMenuOpen && (
          <div id="mobile-drawer" className="lg:hidden border-t border-slate-100 bg-white shadow-xl py-4 space-y-1">
            <div className="px-4 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Navigations</span>
              <span className="text-[11px] font-sans text-navy-700 bg-slate-100 px-2 py-0.5 rounded">Fiduciary</span>
            </div>
            <button onClick={() => handleNav("home")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-950">Home</button>
            <button onClick={() => handleNav("about")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-navy-950">About apex</button>
            
            {/* Services Group */}
            <div className="pl-6 pr-2 py-1 text-xs font-semibold text-navy-800 bg-slate-50/50 uppercase tracking-wider">Fiduciary Offerings</div>
            <button onClick={() => handleNav("services-investment")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Investment Management</button>
            <button onClick={() => handleNav("services-retirement")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Retirement Strategy</button>
            <button onClick={() => handleNav("services-tax")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Tax Capital Optimization</button>
            <button onClick={() => handleNav("services-business")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Business Owner Transitions</button>
            
            <div className="pl-6 pr-2 py-1 text-xs font-semibold text-navy-800 bg-slate-50/50 uppercase tracking-wider">Who we serve</div>
            <button onClick={() => handleNav("whoweserve-individuals")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Successful Individuals</button>
            <button onClick={() => handleNav("whoweserve-families")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Fiduciary Families</button>
            <button onClick={() => handleNav("whoweserve-retirees")} className="w-full text-left pl-10 pr-6 py-1.5 text-sm text-slate-600 hover:bg-slate-50">Retirees & Seniors</button>

            <div className="border-t border-slate-100 my-2 pt-2"></div>
            <button onClick={() => handleNav("process")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Our Process Timeline</button>
            <button onClick={() => handleNav("insights")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Insights & Library</button>
            <button onClick={() => handleNav("faqs")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">FAQs Sheet</button>
            <button onClick={() => handleNav("contact")} className="w-full text-left px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Direct Contact Details</button>
            
            <div className="px-4 pt-3 space-y-2">
              <button 
                onClick={() => handleNav("client-login")} 
                className="w-full justify-center flex items-center gap-1.5 py-2 rounded border border-slate-200 text-sm font-bold text-navy-900 bg-slate-50"
              >
                <Lock className="w-3.5 h-3.5 text-gold-600" />
                Client Portal Login
              </button>
              <button 
                onClick={() => handleNav("book")} 
                className="w-full justify-center flex items-center gap-1.5 py-2.5 rounded bg-navy-900 text-sm font-bold text-white border-b-2 border-gold-600"
              >
                <Calendar className="w-3.5 h-3.5 text-gold-400" />
                Schedule 30-Min Call
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
