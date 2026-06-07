/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  CheckCircle2, 
  ShieldCheck, 
  Scale, 
  FileText
} from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().includes("@")) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleNav = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="website-footer" className="bg-navy-950 text-slate-300 font-sans border-t-2 border-gold-600">
      {/* Upper Newsletter and Trust Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-navy-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-gold-400 font-semibold tracking-widest text-[10px] uppercase block">
              Continuous Intelligence
            </span>
            <h3 className="font-serif text-2xl font-bold text-white tracking-tight">
              Subscribe to the Apex Wealth Letter
            </h3>
            <p className="text-slate-400 text-sm max-w-xl">
              Receive advanced, premium, non-promotional strategies on capital tax planning, multi-generational trusts, and sequence mitigation directly from our credentials team.
            </p>
          </div>
          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                id="newsletter-email-input"
                type="email"
                required
                placeholder="Enter corporate email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-navy-900 border border-navy-800 text-white placeholder-slate-500 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 flex-grow"
              />
              <button 
                id="newsletter-submit-btn"
                type="submit"
                className="bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider transition-colors shadow-md"
              >
                {submitted ? "Joined" : "Subscribe"}
              </button>
            </form>
            {submitted && (
              <p className="text-success text-xs mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Thank you for subscribing. We will add you to our secure sender list.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Fiduciary Oath */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-navy-900 rounded flex items-center justify-center border border-gold-600">
                <Building2 className="w-4.5 h-4.5 text-gold-500" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white tracking-wider uppercase block">
                  Apex Advisors
                </span>
                <span className="text-[9px] uppercase tracking-widest font-semibold text-slate-400 block">
                  Independent Fiduciary
                </span>
              </div>
            </div>

            <div className="bg-navy-900/50 border border-navy-800 p-4 rounded-md space-y-3">
              <div className="flex items-center gap-2 text-gold-500">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs uppercase font-bold tracking-wider">The Fiduciary Oath</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                \"We solemnly pledge to always act exclusively in our clients&apos; best interest, with total fee transparency, and zero product-commission sales incentives. Your prosperity is our singular metric of alignment.\"
              </p>
            </div>

            <div className="flex gap-4">
              <a href="#" className="p-2 bg-navy-900 rounded hover:bg-navy-800 transition-colors text-slate-400 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <span className="text-xs items-center inline-flex gap-1 bg-navy-900/40 text-slate-400 px-2.5 py-1 rounded">
                <Scale className="w-3.5 h-3.5 text-gold-500" /> SEC Registered RIA
              </span>
            </div>
          </div>

          {/* Column 2: Core Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => handleNav("services-investment")} className="text-slate-400 hover:text-white transition-colors">Investment Stewardship</button></li>
              <li><button onClick={() => handleNav("services-retirement")} className="text-slate-400 hover:text-white transition-colors">Retirement Transition</button></li>
              <li><button onClick={() => handleNav("services-tax")} className="text-slate-400 hover:text-white transition-colors">Complex Tax Strategies</button></li>
              <li><button onClick={() => handleNav("services-business")} className="text-slate-400 hover:text-white transition-colors">Business Owners Planning</button></li>
              <li><button onClick={() => handleNav("services-estate")} className="text-slate-400 hover:text-white transition-colors">Estate & Generational Trusts</button></li>
              <li><button onClick={() => handleNav("services-risk")} className="text-slate-400 hover:text-white transition-colors">Risk Mitigation</button></li>
            </ul>
          </div>

          {/* Column 3: Audiences (Who We Serve) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">
              Audiences served
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => handleNav("whoweserve-individuals")} className="text-slate-400 hover:text-white transition-colors">Successful Families</button></li>
              <li><button onClick={() => handleNav("whoweserve-families")} className="text-slate-400 hover:text-white transition-colors">Multi-Generation Households</button></li>
              <li><button onClick={() => handleNav("whoweserve-owners")} className="text-slate-400 hover:text-white transition-colors">Business Founders</button></li>
              <li><button onClick={() => handleNav("whoweserve-executives")} className="text-slate-400 hover:text-white transition-colors font-sans-custom">Equity Executives</button></li>
              <li><button onClick={() => handleNav("whoweserve-retirees")} className="text-slate-400 hover:text-white transition-colors font-sans-custom">Retirees</button></li>
            </ul>
          </div>

          {/* Column 4: Contact & Office Nodes */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">
              Office Locations
            </h4>
            <div className="space-y-4 text-xs">
              <div className="flex gap-2.5">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Metropolitan Chicago (HQ)</span>
                  <p className="text-slate-400 mt-0.5">300 South Wacker Drive, Suite 1900, Chicago, IL 66066</p>
                  <p className="text-slate-500 mt-1">Direct: (312) 555-0100</p>
                </div>
              </div>
              
              <div className="flex gap-2.5">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Boston Wealth Node</span>
                  <p className="text-slate-400 mt-0.5">75 State Street, Suite 800, Boston, MA 02109</p>
                  <p className="text-slate-500 mt-1">Direct: (617) 555-2200</p>
                </div>
              </div>

              <div className="border-t border-navy-800 pt-3 flex flex-col gap-2">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gold-500" /> contact@apexadvisors.com
                </span>
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold-500" /> Toll-Free: 1-800-555-APEX
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Statutory Disclosures Regulatory Layer (Important for trust building financial application) */}
      <div id="legal-disclosure-panel" className="bg-navy-980 text-[10px] text-slate-500 border-t border-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 leading-relaxed">
          <p>
            <strong>Registration & Structural Status:</strong> Apex Advisors is a Registered Investment Advisor (RIA) with the United States Securities and Exchange Commission (SEC). Registration of an investment adviser does not imply any level of skill or training. Outlines of services on this platform do not constitute professional tax, legal, planning or investment advice, nor an endorsement or offering of securities. Past performance is no guarantee of future returns.
          </p>
          <p>
            <strong>Custodian Protection:</strong> All client assets are held strictly in high-security independent custody under reputable institutional custodians including Charles Schwab & Co., Inc. and Fidelity Institutional. Apex Advisors never exercises physical custody of any security or currency.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy-900/60 pt-4 text-slate-600">
            <span>© 2026 Apex Advisors LLC. All Rights Fiduciary Stewardship Protected.</span>
            <div className="flex gap-4">
              <button onClick={() => handleNav("faqs")} className="hover:text-slate-400 flex items-center gap-1"><FileText className="w-3 h-3" /> Form ADV Part 2A</button>
              <button href="#" className="hover:text-slate-400">CRS Form disclosure</button>
              <button href="#" className="hover:text-slate-400">Privacy & cyber protection Policy</button>
              <button href="#" className="hover:text-slate-400">Terms of Use</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
