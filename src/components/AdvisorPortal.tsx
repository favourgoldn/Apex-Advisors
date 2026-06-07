/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  Files, 
  LineChart, 
  UserPlus, 
  Check, 
  X, 
  Trash2, 
  ShieldCheck, 
  ArrowRight, 
  Upload, 
  BarChart2, 
  Briefcase, 
  Clock, 
  Filter, 
  FileCheck2, 
  BellRing,
  HelpCircle,
  Plus
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from "recharts";
import { Lead, LeadStage, Appointment, Document, UserRole } from "../types";
import { INITIAL_ADVISORS, INITIAL_CLIENTS_DATA } from "../data";

interface AdvisorPortalProps {
  leads: Lead[];
  onUpdateLeadStage: (leadId: string, stage: LeadStage) => void;
  onAddLead: (lead: Omit<Lead, "id" | "createdAt" | "lastContacted">) => void;
  onDeleteLead: (leadId: string) => void;
  appointments: Appointment[];
  onUpdateAppointmentStatus: (apptId: string, status: Appointment["status"]) => void;
  onToggleReminder: (apptId: string) => void;
  documents: Document[];
  onAddDocument: (doc: Omit<Document, "id" | "uploadedAt" | "uploadedBy" | "url">) => void;
}

export default function AdvisorPortal({
  leads,
  onUpdateLeadStage,
  onAddLead,
  onDeleteLead,
  appointments,
  onUpdateAppointmentStatus,
  onToggleReminder,
  documents,
  onAddDocument
}: AdvisorPortalProps) {
  const [activeSubTab, setActiveSubTab] = useState<"crm" | "clients" | "appointments" | "documents" | "analytics">("crm");

  /* Lead creation fields */
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadInterest, setLeadInterest] = useState("Investment Management");
  const [leadAum, setLeadAum] = useState("");
  const [leadSuccess, setLeadSuccess] = useState(false);

  /* Advisor doc compile fields */
  const [targetClientId, setTargetClientId] = useState("all");
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState<Document["category"]>("Advisor Letter");
  const [advisorUploadSuccess, setAdvisorUploadSuccess] = useState(false);

  /* Pipe stage list to map Kanban columns */
  const KANBAN_STAGES: LeadStage[] = [
    "New Lead",
    "Qualified",
    "Consultation Scheduled",
    "Proposal Sent",
    "Client Won",
    "Client Lost"
  ];

  /* Helper to aggregate values */
  const totalPipelineAum = leads.reduce((sum, lead) => sum + lead.estimatedAum, 0);

  /* Handle adding custom lead inside crm */
  const handleAddNewLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.trim() || !leadPhone.trim()) return;

    onAddLead({
      name: leadName.trim(),
      email: leadEmail.trim(),
      phone: leadPhone.trim(),
      serviceInterest: leadInterest,
      source: "Manual CRM Intake (Advisor Portal)",
      pipelineStage: "New Lead",
      estimatedAum: Number(leadAum) || 750000,
      notes: "Manually registered in CRM by senior wealth advising partner."
    });

    setLeadName("");
    setLeadEmail("");
    setLeadPhone("");
    setLeadAum("");
    setLeadSuccess(true);
    setTimeout(() => setLeadSuccess(false), 5000);
  };

  /* Advisor deploy document */
  const handleAdvisorPublishDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) return;

    onAddDocument({
      name: docTitle.trim().endsWith(".pdf") ? docTitle.trim() : `${docTitle.trim()}.pdf`,
      category: docCategory,
      size: "1.2 MB",
      sharedWithId: targetClientId === "all" ? "client-1" : targetClientId // Default to Miller if unassigned
    });

    setDocTitle("");
    setAdvisorUploadSuccess(true);
    setTimeout(() => setAdvisorUploadSuccess(false), 5000);
  };

  /* CRM stage move forward */
  const getNextStage = (stage: LeadStage): LeadStage | null => {
    const idx = KANBAN_STAGES.indexOf(stage);
    if (idx < KANBAN_STAGES.length - 1) return KANBAN_STAGES[idx + 1];
    return null;
  };

  /* Chart dataset */
  const analyticsData = [
    { name: "New Leads", count: leads.filter(l => l.pipelineStage === "New Lead").length, value: leads.filter(l => l.pipelineStage === "New Lead").reduce((sum, l) => sum + l.estimatedAum, 0) / 1000000 },
    { name: "Qualified", count: leads.filter(l => l.pipelineStage === "Qualified").length, value: leads.filter(l => l.pipelineStage === "Qualified").reduce((sum, l) => sum + l.estimatedAum, 0) / 1000000 },
    { name: "Scheduled", count: leads.filter(l => l.pipelineStage === "Consultation Scheduled").length, value: leads.filter(l => l.pipelineStage === "Consultation Scheduled").reduce((sum, l) => sum + l.estimatedAum, 0) / 1000000 },
    { name: "Proposal", count: leads.filter(l => l.pipelineStage === "Proposal Sent").length, value: leads.filter(l => l.pipelineStage === "Proposal Sent").reduce((sum, l) => sum + l.estimatedAum, 0) / 1000000 },
    { name: "Won", count: leads.filter(l => l.pipelineStage === "Client Won").length, value: leads.filter(l => l.pipelineStage === "Client Won").reduce((sum, l) => sum + l.estimatedAum, 0) / 1000000 }
  ];

  return (
    <div id="advisor-portal-shell" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      
      {/* Upper header section */}
      <div className="pb-6 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <div>
          <div className="flex items-center gap-1.5 text-navy-900 bg-slate-100 border border-slate-200 px-3 py-1 rounded inline-block text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" /> SEC Compliance Shield Active
          </div>
          <h1 className="font-serif text-3xl font-bold text-navy-950 mt-2">Advisor Management Workspace</h1>
          <p className="text-slate-400 text-xs">
            Review live pipeline metrics, update CRM leads, compile statements, and verify scheduling coordinates.
          </p>
        </div>

        {/* Global KPI bar */}
        <div className="flex gap-4 bg-surface p-4 border border-slate-200 rounded divide-x divide-slate-300">
          <div className="px-3">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">In-pipeline AUM</span>
            <span className="font-serif text-xl font-bold text-navy-900 block mt-0.5">${(totalPipelineAum / 1000000).toFixed(1)}M</span>
          </div>
          <div className="px-3">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">Total Managed</span>
            <span className="font-serif text-xl font-bold text-navy-900 block mt-0.5">$1.2B</span>
          </div>
          <div className="px-3">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">MFA IP Location</span>
            <span className="text-[10.5px] text-success font-bold font-mono mt-0.5 block flex items-center gap-1">
              <ShieldCheck className="w-4.5 h-4.5 shrink-0" /> Verified HQ2
            </span>
          </div>
        </div>
      </div>

      {/* Internal Navigation Sub-menus */}
      <div id="advisor-tabs" className="flex border-b border-slate-250 gap-4 mb-8 overflow-x-auto select-none mt-6">
        <button 
          onClick={() => setActiveSubTab("crm")} 
          id="advisor-tab-crm"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "crm" ? "border-navy-900 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Briefcase className="w-4.5 h-4.5 inline mr-1" /> CRM Kanban board
        </button>
        <button 
          onClick={() => setActiveSubTab("clients")} 
          id="advisor-tab-clients"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "clients" ? "border-navy-900 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Users className="w-4.5 h-4.5 inline mr-1" /> Clients Directory
        </button>
        <button 
          onClick={() => setActiveSubTab("appointments")} 
          id="advisor-tab-appts"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "appointments" ? "border-navy-900 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Calendar className="w-4.5 h-4.5 inline mr-1" /> Call Manager
        </button>
        <button 
          onClick={() => setActiveSubTab("documents")} 
          id="advisor-tab-docs"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "documents" ? "border-navy-900 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Files className="w-4.5 h-4.5 inline mr-1" /> Document Publisher
        </button>
        <button 
          onClick={() => setActiveSubTab("analytics")} 
          id="advisor-tab-analytics"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "analytics" ? "border-navy-900 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <LineChart className="w-4.5 h-4.5 inline mr-1" /> Metric Analytics
        </button>
      </div>

      {/* ACTIONS SUBPAGES */}

      {/* A. CRM KANBAN PIPELINE BOARD */}
      {activeSubTab === "crm" && (
        <div id="crm-wrapper" className="space-y-8 text-left">
          
          {/* Quick Lead Capture block inside crm */}
          <div className="bg-surface p-5 rounded-lg border border-slate-200">
            <h3 className="font-serif text-lg font-bold text-navy-950 mb-3 flex items-center gap-1">
              <UserPlus className="w-5 h-5 text-gold-600" /> Administrative Lead Entry
            </h3>
            
            {leadSuccess && (
              <p className="text-xs text-success bg-white border border-green-200 rounded p-2.5 mb-3 font-semibold flex items-center gap-1.5 shadow-sm">
                <Check className="w-4 h-4" /> Lead registered successfully in CRM stage &apos;New Lead&apos;.
              </p>
            )}

            <form onSubmit={handleAddNewLead} className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Lead Name</label>
                <input 
                  id="lead-name"
                  type="text"
                  required
                  placeholder="e.g. Robert Grayson..."
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Email Coordinates</label>
                <input 
                  id="lead-email"
                  type="email"
                  required
                  placeholder="e.g. robert.g@tech.com"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded focus:outline-none focus:outline-red-only"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Telephone</label>
                <input 
                  id="lead-phone"
                  type="tel"
                  required
                  placeholder="(415) 555-8291..."
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Est. Asset Vol ($)</label>
                <input 
                  id="lead-aum"
                  type="number"
                  required
                  placeholder="e.g. 1500000"
                  value={leadAum}
                  onChange={(e) => setLeadAum(e.target.value)}
                  className="w-full text-xs p-2 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <button 
                id="crm-lead-submit"
                type="submit"
                className="bg-navy-900 border-b border-gold-600 text-white font-bold py-2 px-4 rounded text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-gold-400" /> Create Lead
              </button>
            </form>
          </div>

          {/* Kanban columns Grid */}
          <div id="kb-columns-panel" className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 py-2">
            {KANBAN_STAGES.map((stage) => {
              const stageLeads = leads.filter(l => l.pipelineStage === stage);
              return (
                <div key={stage} className="bg-slate-100 rounded p-3 flex flex-col justify-between min-h-[400px]">
                  <div>
                    {/* Header with count */}
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-250 mb-3 select-none">
                      <span className="text-[10.5px] font-extrabold uppercase text-navy-950 tracking-wider font-sans leading-none">{stage}</span>
                      <span className="bg-navy-950 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full">{stageLeads.length}</span>
                    </div>

                    <div className="space-y-3">
                      {stageLeads.map((lead) => {
                        const next = getNextStage(lead.pipelineStage);
                        return (
                          <div key={lead.id} className="bg-white p-3.5 rounded border border-slate-200 shadow-sm space-y-2 relative">
                            <button 
                              onClick={() => onDeleteLead(lead.id)}
                              className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-650"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div>
                              <span className="font-serif font-black text-navy-900 text-xs block truncate pr-5">{lead.name}</span>
                              <span className="text-[10px] text-slate-500 mt-0.5 block">{lead.email}</span>
                            </div>

                            <div className="bg-slate-50/50 p-2 rounded text-[10.5px] text-slate-600 font-sans border border-slate-100 font-medium">
                              {lead.serviceInterest}
                            </div>

                            <div className="flex items-center justify-between text-[10.5px] border-t border-slate-50 pt-1.5">
                              <span className="font-bold text-navy-950 font-mono">${(lead.estimatedAum / 1000000).toFixed(2)}M</span>
                              {next ? (
                                <button 
                                  onClick={() => onUpdateLeadStage(lead.id, next)}
                                  className="text-[9.5px] font-bold text-gold-600 bg-gold-100/10 hover:bg-gold-100 px-2.5 py-0.5 rounded flex items-center gap-0.5"
                                  title={`Progress to ${next}`}
                                >
                                  <span>Move</span> <ArrowRight className="w-3 h-3" />
                                </button>
                              ) : (
                                <span className="text-[9px] text-success uppercase font-semibold">Stage Locked</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Empty state indicators */}
                  {stageLeads.length === 0 && (
                    <span className="text-[9px] text-slate-400 block text-center py-10 italic select-none">No leads in pipeline</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* B. SEARCHABLE CLIENTS DIRECTORY */}
      {activeSubTab === "clients" && (
        <div id="clients-wrapper" className="space-y-6 text-left">
          <div className="flex justify-between items-center select-none">
            <h2 className="font-serif text-xl font-bold text-navy-950">Managed Fiduciary Client Directory</h2>
            <span className="text-xs text-slate-400 font-mono">Sync custodian statuses: Real-time active</span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-500 table-auto border-collapse font-sans">
                <thead className="bg-slate-50 text-[10px] text-navy-900 uppercase font-black tracking-widest border-b border-slate-200 select-none">
                  <tr>
                    <th className="px-6 py-4.5 text-left">Client Profile</th>
                    <th className="px-6 py-4.5 text-left">Assigned Wealth Advisor</th>
                    <th className="px-6 py-4.5 text-left">Hub Location</th>
                    <th className="px-6 py-4.5 text-left">Active AUM Valuation</th>
                    <th className="px-6 py-4.5 text-left">Custodian Sync</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INITIAL_CLIENTS_DATA.map((client) => (
                    <tr key={client.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img src={client.avatarUrl} alt="client avatar image representation" className="w-9 h-9 rounded-full object-cover shrink-0" />
                        <div>
                          <span className="font-serif font-black text-navy-950 text-sm block">{client.name}</span>
                          <span className="text-[10px] text-slate-400 mt-1 block font-mono">ID: {client.id} &bull; {client.occupation}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-600">
                        {client.advisorName}
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {client.city}
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-navy-950 text-sm">
                        ${client.assets.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-green-50 text-success text-[10.5px] font-bold border border-green-200 select-none">
                          Charles Schwab Core
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* C. CALENDAR STYLE MEETING CALL MASTER SHEET */}
      {activeSubTab === "appointments" && (
        <div id="appointments-wrapper" className="space-y-6 text-left">
          <h2 className="font-serif text-xl font-bold text-navy-950">Coordinated Review Calls Master Queue</h2>
          
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs table-auto border-collapse font-sans">
                <thead className="bg-slate-50 text-[10px] text-navy-900 uppercase font-black tracking-widest border-b border-slate-200 select-none">
                  <tr>
                    <th className="px-6 py-4.5 text-left">Prospective client / Case</th>
                    <th className="px-6 py-4.5 text-left">Advisor Host</th>
                    <th className="px-6 py-4.5 text-left">Date Coordinates</th>
                    <th className="px-6 py-4.5 text-left">Compliance Target intent</th>
                    <th className="px-6 py-4.5 text-left">SEC Reminders</th>
                    <th className="px-6 py-4.5 text-left">Status and Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((appt) => (
                    <tr key={appt.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4">
                        <span className="font-serif font-black text-navy-950 text-sm block">{appt.clientName}</span>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5">{appt.clientEmail}</span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-600">
                        {appt.advisorName}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-navy-950 text-xs block">{appt.date}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">{appt.time} EST</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-650 px-2 py-0.5 rounded text-[10px] border border-slate-200 font-semibold uppercase">
                          {appt.serviceInterest}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => onToggleReminder(appt.id)}
                          className={`flex items-center gap-1.5 text-[10.5px] px-2.5 py-1 rounded border transition ${appt.remindersSent ? "bg-success/5 border-success/30 text-success font-bold" : "bg-white border-slate-200 text-slate-500"}`}
                        >
                          <BellRing className={`w-3.5 h-3.5 ${appt.remindersSent ? "animate-bounce" : ""}`} />
                          {appt.remindersSent ? "Sent / Active" : "Trigger Sync"}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        {appt.status === "Confirmed" ? (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => onUpdateAppointmentStatus(appt.id, "Completed")}
                              className="text-[10px] font-bold text-white bg-navy-900 px-3 py-1.5 rounded uppercase"
                            >
                              Complete
                            </button>
                            <button 
                              onClick={() => onUpdateAppointmentStatus(appt.id, "Cancelled")}
                              className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-slate-200/50 px-3 py-1.5 rounded uppercase hover:bg-rose-100"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[10px] font-black uppercase tracking-wider ${appt.status === "Completed" ? "text-success" : "text-rose-600"}`}>
                            {appt.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* D. LIVE SECURE DOCUMENT PUBLISHER (RELATIONAL STATE EMULATION!) */}
      {activeSubTab === "documents" && (
        <div id="publish-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-lg space-y-4">
            <h2 className="font-serif text-xl font-bold text-navy-950 flex items-center gap-2">
              <Plus className="w-5.5 h-5.5 text-gold-600" /> Administrative Document compilation
            </h2>
            <p className="text-slate-400 text-xs">Create, draft and publish statements, estate plans and letters directly into a client&apos;s vault.</p>

            {advisorUploadSuccess && (
              <p className="p-3 text-xs text-success bg-green-50 rounded border border-green-200 font-semibold flex items-center gap-1.5 shadow-sm">
                <FileCheck2 className="w-4 h-4 shrink-0" /> Written securely to selective client vault. Client gains instant visibility notifications.
              </p>
            )}

            <form onSubmit={handleAdvisorPublishDoc} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Select Target Client</label>
                  <select 
                    id="doc-target"
                    value={targetClientId}
                    onChange={(e) => setTargetClientId(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                  >
                    <option value="client-1">Sarah & David Miller ($2.3M)</option>
                    <option value="client-2">Eleanor & Christopher Vance ($4.9M)</option>
                    <option value="client-3">Albert Henderson ($8.4M)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Document Category</label>
                  <select 
                    id="doc-category"
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as any)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                  >
                    <option value="Advisor Letter">Advisor Letter</option>
                    <option value="Tax Return">Tax Return / Mitigations</option>
                    <option value="Investment Statement">Investment Account Statement</option>
                    <option value="Estate Plan">Estate Blueprint Drafts</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Document title name</label>
                <input 
                  id="doc-title"
                  type="text"
                  required
                  placeholder="e.g. Miller_Generational_SLAT_Trust_Draft.pdf..."
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <button 
                id="sumbit-doc-btn"
                type="submit"
                className="bg-navy-900 border-b border-gold-600 text-white font-bold py-3 px-6 rounded text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-gold-400" /> Publish Directly to Client Vault
              </button>
            </form>
          </div>

          <div className="lg:col-span-4 bg-surface p-6 border border-slate-200 rounded-lg space-y-4">
            <h3 className="font-serif text-lg font-bold text-navy-950">Continuous SEC Filings</h3>
            <p className="text-xs text-slate-500">Every published file undergoes automated checksum hash audits to prevent injection or corruption of private capital details.</p>
            <div className="bg-white p-4 border border-slate-200/60 rounded text-slate-400 space-y-2 select-none">
              <div className="flex justify-between text-[11px] uppercase tracking-wider font-bold">
                <span>Total compiled docs</span>
                <strong className="text-navy-950">{documents.length}</strong>
              </div>
              <div className="flex justify-between text-[11px] uppercase tracking-wider font-bold">
                <span>Client uploaded</span>
                <strong className="text-navy-950">{documents.filter(d => d.uploadedBy === "Client").length}</strong>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* E. RECHARTS METRIC ANALYTICS */}
      {activeSubTab === "analytics" && (
        <div id="analytics-wrapper" className="space-y-8 text-left">
          <div className="flex justify-between items-center select-none">
            <h2 className="font-serif text-xl font-bold text-navy-950">Analytics & Conversion Pipelines matrices</h2>
            <span className="text-xs text-slate-400 font-mono">Aggregation Node: Active</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Pipeline Valuation Chart */}
            <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-lg">
              <h3 className="font-serif text-lg font-bold text-navy-950">CRM Stage Pipeline AUM Metrics</h3>
              <p className="text-slate-400 text-xs">AUM value targets mapped under cumulative progression, expressed in Millions of USD.</p>
              
              <div className="h-64 sm:h-72 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v}M`} />
                    <Tooltip formatter={(value: any) => [`$${value.toFixed(2)}M`, "Est. Pipeline AUM"]} />
                    <Bar dataKey="value" fill="#0b1f3a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Total leads statistics percentages */}
            <div className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-lg flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-navy-950">Lead Categories Distribution</h3>
                <p className="text-slate-400 text-xs">Total volume segment breakdown presently residing in active advisory streams.</p>
              </div>

              <div className="divide-y divide-slate-100 py-4">
                {KANBAN_STAGES.map((stg) => {
                  const count = leads.filter(l => l.pipelineStage === stg).length;
                  const total = leads.length || 1;
                  const pct = Math.round((count / total) * 100);
                  return (
                    <div key={stg} className="py-2.5 flex items-center justify-between text-xs">
                      <span className="slate-600 font-semibold">{stg}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-400 font-mono">{pct}%</span>
                        <strong className="text-navy-950 font-bold">{count}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
