/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { 
  Lock, 
  CircleUser, 
  LineChart, 
  Files, 
  MessageSquare, 
  Target, 
  Calendar, 
  ArrowUpRight, 
  Upload, 
  Plus, 
  LogOut, 
  Send, 
  CheckCircle2, 
  ShieldAlert, 
  FileLock2, 
  Cpu, 
  DollarSign, 
  Layers, 
  ArrowDownToLine 
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { FinancialPortfolio, Goal, Document, Message, Appointment } from "../types";
import { INITIAL_CLIENTS_DATA } from "../data";

interface ClientPortalProps {
  loggedClientId: string;
  onLogout: () => void;
  portfolios: { [clientId: string]: FinancialPortfolio };
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, "id" | "setDate">) => void;
  documents: Document[];
  onAddDocument: (doc: Omit<Document, "id" | "uploadedAt">) => void;
  messages: Message[];
  onAddMessage: (msg: Omit<Message, "id" | "timestamp" | "read">) => void;
  appointments: Appointment[];
}

export default function ClientPortal({
  loggedClientId,
  onLogout,
  portfolios,
  goals,
  onAddGoal,
  documents,
  onAddDocument,
  messages,
  onAddMessage,
  appointments
}: ClientPortalProps) {
  const [activeSubTab, setActiveSubTab] = useState<"dashboard" | "documents" | "messages" | "goals" | "meetings">("dashboard");

  // Retrieve matching client credentials
  const clientInfo = INITIAL_CLIENTS_DATA.find(c => c.id === loggedClientId) || INITIAL_CLIENTS_DATA[0];
  const clientPortfolio = portfolios[loggedClientId] || portfolios["client-1"];
  const clientGoals = goals.filter(g => g.clientId === loggedClientId);
  const clientDocs = documents.filter(d => d.sharedWithId === loggedClientId);
  const clientMessages = messages.filter(m => m.senderId === loggedClientId || m.receiverId === loggedClientId);
  const clientAppts = appointments.filter(a => a.clientEmail === clientInfo.email);

  /* Message input tracker */
  const [typedMsg, setTypedMsg] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /* Document upload tracker */
  const [docName, setDocName] = useState("");
  const [docCategory, setDocCategory] = useState<Document["category"]>("Tax Return");
  const [docUploadedSuccess, setDocUploadedSuccess] = useState(false);

  /* Goal form tracker */
  const [goalTitle, setGoalTitle] = useState("");
  const [goalCategory, setGoalCategory] = useState<Goal["category"]>("Retirement");
  const [goalTargetAmount, setGoalTargetAmount] = useState("");
  const [goalTargetDate, setGoalTargetDate] = useState("2030-12");
  const [goalAddedSuccess, setGoalAddedSuccess] = useState(false);

  /* Advisor chat simulator replies */
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMsg.trim()) return;

    // Push client text message
    onAddMessage({
      senderId: loggedClientId,
      senderName: clientInfo.name,
      senderRole: "Client",
      receiverId: "advisor-assigned",
      content: typedMsg
    });

    const userInquiry = typedMsg;
    setTypedMsg("");

    // Scroll to bottom
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);

    // Dynamic Advisor simulated smart reply centered around their actual advisor credentials
    setTimeout(() => {
      let replyContent = "Thank you for the message. I will compile our latest tax loss estimates and get back to you shortly.";
      
      if (userInquiry.toLowerCase().includes("tax") || userInquiry.toLowerCase().includes("sunset") || userInquiry.toLowerCase().includes("estate")) {
        replyContent = `Hi ${clientInfo.name.split(' ')[0]}, this is on point. The ${clientInfo.advisorName.split(',')[0]} tax modeling committee is currently running calculations simulating the 2026 TCJA exemption sunset against your portfolio. We have drafted Spousal Lifetime Access Trust SLAT models. I uploaded a review projection draft inside your Secure Documents vault; check it there and let's coordinate.`;
      } else if (userInquiry.toLowerCase().includes("retire") || userInquiry.toLowerCase().includes("bucket") || userInquiry.toLowerCase().includes("withdraw")) {
        replyContent = `Excellent focus. I recommend ensuring Bucket 1 is sustained at $180k+ representing 2 years of liquid cost transitions. This guarantees we don't have to trigger equity liquidations at Schwab if the market encounters short term downturns. All your assets are synced in real time.`;
      } else if (userInquiry.toLowerCase().includes("schwab") || userInquiry.toLowerCase().includes("fidelity") || userInquiry.toLowerCase().includes("statement")) {
        replyContent = `Understood. Your Schwab Custody Trust statements are backed up under the Documents Vault tab here on the portal. These are uploaded on the 5th of each month matching Schwab&apos;s direct Ledger filings.`;
      } else {
        replyContent = `Hi ${clientInfo.name.split(' ')[0]}, thank you for the coordinates. I have reviewed your target assets. Let&apos;s check this during our upcoming regular planning review meeting. Let me know if you want to pull an ad-hoc session.`;
      }

      onAddMessage({
        senderId: "advisor",
        senderName: clientInfo.advisorName,
        senderRole: "Advisor",
        receiverId: loggedClientId,
        content: replyContent
      });

      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }, 1500);
  };

  /* Upload document handler */
  const handleUploadDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    onAddDocument({
      name: docName.trim().endsWith(".pdf") ? docName.trim() : `${docName.trim()}.pdf`,
      category: docCategory,
      size: "1.4 MB",
      uploadedBy: "Client",
      url: "#",
      sharedWithId: loggedClientId
    });

    setDocName("");
    setDocUploadedSuccess(true);
    setTimeout(() => setDocUploadedSuccess(false), 5000);
  };

  /* Add goal handler */
  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalTargetAmount) return;

    onAddGoal({
      clientId: loggedClientId,
      title: goalTitle,
      category: goalCategory,
      targetAmount: Number(goalTargetAmount),
      currentAmount: Math.floor(Number(goalTargetAmount) * 0.1), // Starts small
      targetDate: goalTargetDate,
      status: "On Track"
    });

    setGoalTitle("");
    setGoalTargetAmount("");
    setGoalAddedSuccess(true);
    setTimeout(() => setGoalAddedSuccess(false), 5000);
  };

  return (
    <div id="client-portal-shell" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Welcome Banner bar */}
      <div className="bg-navy-900 border border-gold-600 rounded-lg p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl mb-8 relative overflow-hidden">
        {/* Subtle geometric circles */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gold-600/5 rounded-full blur-2xl"></div>
        
        <div className="flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-full border-2 border-gold-400 overflow-hidden shrink-0">
            <img src={clientInfo.avatarUrl} alt={clientInfo.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-gold-600/20 text-gold-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded border border-gold-500/30">
                Fiduciary Client Portal
              </span>
              <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                <FileLock2 className="w-3.5 h-3.5 text-success" /> Secure 256-bit encryption
              </span>
            </div>
            <h1 className="font-serif text-2xl font-bold mt-1">Hello, {clientInfo.name}</h1>
            <p className="text-slate-400 text-xs">
              Assigned Wealth Strategist: <strong className="text-gold-400">{clientInfo.advisorName}</strong> &bull; Client Node: #{clientInfo.id}
            </p>
          </div>
        </div>

        <button 
          onClick={onLogout}
          id="portal-logout-btn"
          className="flex items-center gap-1.5 px-4 py-2 bg-navy-950 border border-navy-800 text-slate-400 hover:text-white hover:bg-red-900/10 rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <LogOut className="w-4 h-4" /> Secure Logout
        </button>
      </div>

      {/* Internal Navigation tabs */}
      <div id="portal-sub-tabs" className="flex border-b border-slate-200 gap-4 mb-8 overflow-x-auto select-none">
        <button 
          onClick={() => setActiveSubTab("dashboard")} 
          id="tab-dashboard"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "dashboard" ? "border-gold-600 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <LineChart className="w-4 h-4 inline mr-1.5" /> Core holdings
        </button>
        <button 
          onClick={() => setActiveSubTab("documents")} 
          id="tab-documents"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "documents" ? "border-gold-600 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Files className="w-4 h-4 inline mr-1.5" /> Secure Documents
        </button>
        <button 
          onClick={() => setActiveSubTab("messages")} 
          id="tab-messages"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "messages" ? "border-gold-600 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <MessageSquare className="w-4 h-4 inline mr-1.5" /> Advisor Messages
        </button>
        <button 
          onClick={() => setActiveSubTab("goals")} 
          id="tab-goals"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "goals" ? "border-gold-600 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Target className="w-4 h-4 inline mr-1.5" /> Goals tracking
        </button>
        <button 
          onClick={() => setActiveSubTab("meetings")} 
          id="tab-meetings"
          className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition ${activeSubTab === "meetings" ? "border-gold-600 text-navy-950" : "border-transparent text-slate-500 hover:text-navy-950"}`}
        >
          <Calendar className="w-4 h-4 inline mr-1.5" /> Meeting Center
        </button>
      </div>

      {/* SUB-VIEWS CORE MODULES */}

      {/* A. DASHBOARD VIEW WITH REAL CHARTS */}
      {activeSubTab === "dashboard" && (
        <div className="space-y-8 text-left">
          {/* Key Metric Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-surface border border-slate-200 p-5 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Net Worth Valuation</span>
              <span className="font-serif text-3xl font-bold block mt-1 hover:text-navy-900">${clientPortfolio.netWorth.toLocaleString()}</span>
              <span className="text-success text-[10.5px] font-bold block mt-0.5">+1.2% this quarter</span>
            </div>
            
            <div className="bg-surface border border-slate-200 p-5 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Managed Investments</span>
              <span className="font-serif text-3xl font-bold block mt-1">${clientPortfolio.investments.toLocaleString()}</span>
              <span className="text-slate-500 text-[10.5px] block mt-0.5">Charles Schwab broker custody</span>
            </div>

            <div className="bg-surface border border-slate-200 p-5 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">High Yield Cash Lock</span>
              <span className="font-serif text-3xl font-bold block mt-1">${clientPortfolio.cash.toLocaleString()}</span>
              <span className="text-success text-[10.5px] font-bold block mt-0.5">Bucket 1 Core Liquid Sweep</span>
            </div>

            <div className="bg-surface border border-slate-200 p-5 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Outstanding Liabilities</span>
              <span className="font-serif text-3xl font-bold block mt-1">${clientPortfolio.liabilities}</span>
              <span className="text-slate-500 text-[10.5px] block mt-0.5">Fiduciary debt mitigation</span>
            </div>
          </div>

          {/* Aggregate Net Worth Recharts Chart & Asset Allocation Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-lg space-y-4">
              <h3 className="font-serif text-lg font-bold text-navy-950">Net Worth Growth Trajectory</h3>
              <p className="text-slate-400 text-xs">Simulated aggregate valuation tracking over the past six months, updated dynamically.</p>
              
              <div className="h-64 sm:h-72 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={clientPortfolio.monthlyChanges}>
                    <defs>
                      <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0b1f3a" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0b1f3a" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis 
                      stroke="#94a3b8" 
                      fontSize={11} 
                      tickLine={false} 
                      tickFormatter={(val) => `$${(val/1000000).toFixed(1)}M`}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip formatter={(value: any) => [`$${value.toLocaleString()}`, "Net Worth"]} />
                    <Area type="monotone" dataKey="netWorth" stroke="#0b1f3a" strokeWidth={2.5} fillOpacity={1} fill="url(#colorNetWorth)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Asset Allocation Pie display */}
            <div className="lg:col-span-4 bg-white border border-slate-200 p-6 rounded-lg flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-navy-950">Factor Allocation Tilt</h3>
                <p className="text-slate-400 text-xs pt-1">Globally diversified factor modeling exposures.</p>
              </div>
              
              <div className="h-44 flex items-center justify-center pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={clientPortfolio.assetAllocation}
                      cx="55%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {clientPortfolio.assetAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => [`${value}%`, "Allocation"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legends list */}
              <div className="space-y-1.5 pt-4">
                {clientPortfolio.assetAllocation.map((alloc) => (
                  <div key={alloc.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 truncate pr-2">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: alloc.color }}></span>
                      <span className="text-slate-600 font-semibold truncate max-w-[150px]">{alloc.name}</span>
                    </div>
                    <span className="font-bold text-navy-950 font-mono shrink-0">{alloc.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Aggregated Accounts Node List */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <h3 className="font-serif text-lg font-bold text-navy-950 flex items-center gap-2">
              <Layers className="w-5 h-5 text-gold-600" /> Aggregated SEC Synchronized Accounts
            </h3>
            <p className="text-slate-400 text-xs">These custodian links are encrypted and aggregated safely with real-time updates.</p>

            <div className="divide-y divide-slate-100">
              {clientPortfolio.subAccounts.map((acct) => (
                <div key={acct.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-serif font-bold text-navy-950 text-sm block">{acct.institution}</span>
                    <span className="text-xs text-slate-500 mt-0.5">{acct.accountType} &bull; <strong className="font-mono text-[10.5px] font-normal">{acct.accountNumber}</strong></span>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <span className="font-serif font-black text-navy-950 text-base block">${acct.balance.toLocaleString()}</span>
                      <span className="text-success text-[10px] font-bold block mt-0.5">Real-time Synced</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* B. SECURE DOCUMENT VAULT SHEET */}
      {activeSubTab === "documents" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Document list columns */}
          <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-lg space-y-4">
            <h2 className="font-serif text-xl font-bold text-navy-950 flex items-center gap-2">
              <FileLock2 className="w-5.5 h-5.5 text-gold-600" /> Secure Documents Vault
            </h2>
            <p className="text-slate-400 text-xs">Search and download certified billing, account statements, trust agreements, or tax drafts securely.</p>

            <div className="divide-y divide-slate-100 pt-2">
              {clientDocs.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No documents currently uploaded.</p>
              ) : (
                clientDocs.map((doc) => (
                  <div key={doc.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-serif font-black text-navy-950 text-sm block hover:text-gold-600 cursor-pointer">{doc.name}</span>
                      <p className="text-xs text-slate-400 font-sans">
                        Category: <strong className="text-navy-900">{doc.category}</strong> &bull; Size: {doc.size} &bull; Uploaded {new Date(doc.uploadedAt).toLocaleDateString()} by {doc.uploadedBy}
                      </p>
                    </div>

                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); alert("File download initiated securely in your sandbox."); }}
                      className="p-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded flex items-center justify-center"
                      title="Download Secure PDF"
                    >
                      <ArrowDownToLine className="w-4 h-4 text-navy-900" />
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upload new document widget */}
          <div className="lg:col-span-4 bg-surface border border-slate-200 p-6 rounded-lg space-y-4">
            <h3 className="font-serif font-bold text-lg text-navy-950">Upload Secure Case Document</h3>
            <p className="text-xs text-slate-500">Provide direct tax filings or corporate partnership contracts to aid our modeling strategists.</p>

            {docUploadedSuccess && (
              <p className="text-success text-xs font-bold bg-success/5 p-2 rounded flex items-center gap-1.5 border border-success/20">
                <CheckCircle2 className="w-4 h-4" /> File added directly to vault queue.
              </p>
            )}

            <form onSubmit={handleUploadDoc} className="space-y-4">
              <div>
                <label className="text-[10.5px] font-bold text-slate-500 uppercase tracking-widest block mb-1">File Name Title</label>
                <input 
                  id="pdf-name"
                  type="text"
                  required
                  placeholder="2025_Business_Mitigations.pdf..."
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-slate-500 uppercase tracking-widest block mb-1">File Category</label>
                <select 
                  id="pdf-cat"
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as any)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                >
                  <option value="Tax Return">Tax Return / Filings</option>
                  <option value="Investment Statement">Investment Account Statement</option>
                  <option value="Estate Plan">Estate Planning Drafts</option>
                  <option value="Agreement">Executed Trust Agreement</option>
                </select>
              </div>

              <button 
                id="sumbit-pdf-btn"
                type="submit"
                className="w-full justify-center flex items-center gap-1.5 bg-navy-900 text-white font-bold py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-gold-400" /> Upload securely
              </button>
            </form>
          </div>

        </div>
      )}

      {/* C. SECURE MESSAGING CHAT & DYNAMIC ADVISOR BOT RESPONDER */}
      {activeSubTab === "messages" && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 max-w-4xl mx-auto space-y-4 text-left">
          <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h2 className="font-serif text-xl font-bold text-navy-950 flex items-center gap-2">
                <MessageSquare className="w-5.5 h-5.5 text-gold-600" /> Private Messaging Vault
              </h2>
              <p className="text-slate-400 text-xs mt-0.5">Direct chat node with your assigned professional: <strong>{clientInfo.advisorName}</strong></p>
            </div>
            
            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1 bg-green-50 border border-green-200 px-2 py-0.5 rounded text-success font-semibold">
              <Cpu className="w-3.5 h-3.5" /> Fiduciary Smart Co-Pilot
            </div>
          </div>

          {/* Messages list timeline */}
          <div className="h-80 overflow-y-auto border border-slate-100 rounded-lg p-4 bg-slate-50 space-y-4">
            {clientMessages.map((msg) => {
              const isMe = msg.senderId === loggedClientId;
              return (
                <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-lg p-3.5 text-xs shadow-none space-y-1 ${isMe ? "bg-navy-900 text-white" : "bg-white border border-slate-200 text-navy-950"}`}>
                    <div className="flex justify-between items-center gap-4 border-b border-white/10 pb-0.5">
                      <span className="font-bold block text-[10.5px] uppercase tracking-wide text-gold-400 leading-none">{msg.senderName}</span>
                      <span className="text-[9px] text-slate-400 font-mono">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="leading-relaxed font-normal whitespace-pre-line select-text pt-1">{msg.content}</p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef}></div>
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input 
              id="chat-input"
              type="text"
              required
              placeholder="Ask about sunset tax conversions, bucketing balances or statements..."
              value={typedMsg}
              onChange={(e) => setTypedMsg(e.target.value)}
              className="flex-grow text-xs p-3.5 bg-surface border border-slate-250 rounded focus:border-gold-500 focus:outline-none"
            />
            <button 
              id="send-chat-btn"
              type="submit"
              className="bg-navy-900 hover:bg-navy-800 text-white px-5 rounded flex items-center justify-center transition-colors shadow-none"
            >
              <Send className="w-4 h-4 text-gold-500" />
            </button>
          </form>
          <span className="text-[10px] text-slate-400 font-mono justify-center flex block pt-1">
            All messages are archived legally under SEC regulatory record guidelines.
          </span>
        </div>
      )}

      {/* D. INTERACTIVE GOAL PROGRESS TRACKER */}
      {activeSubTab === "goals" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* List of active targets */}
          <div className="lg:col-span-8 bg-white border border-slate-200 p-6 rounded-lg space-y-4">
            <h2 className="font-serif text-xl font-bold text-navy-950 flex items-center gap-2">
              <Target className="w-5.5 h-5.5 text-gold-600" /> Generational Goals Progression
            </h2>
            <p className="text-slate-400 text-xs">These timelines represent explicit comfort targets outlined in your wealth stewardship blueprint.</p>

            <div className="space-y-6 pt-4">
              {clientGoals.map((g) => {
                const percentage = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} className="bg-surface p-5 rounded border border-slate-155 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-250/20 pb-2">
                      <div>
                        <span className="text-[10px] font-mono text-gold-600 uppercase font-bold tracking-wider">{g.category} Target</span>
                        <h4 className="font-serif font-black text-navy-950 text-base block mt-0.5">{g.title}</h4>
                      </div>
                      <span className={`text-[10.5px] font-bold uppercase px-2.5 py-0.5 rounded ${g.status === "Ahead of Schedule" || g.status === "On Track" ? "bg-success/10 text-success" : "bg-yellow-500/10 text-yellow-600"}`}>
                        {g.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-slate-400">Current Capital Balance</span>
                        <strong className="block text-sm text-navy-900 mt-0.5">${g.currentAmount.toLocaleString()}</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400">Target Value objective</span>
                        <strong className="block text-sm text-navy-900 mt-0.5">${g.targetAmount.toLocaleString()}</strong>
                      </div>
                    </div>

                    {/* Progress Slider representation */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span>Funding Percentage reached</span>
                        <strong>{percentage}%</strong>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-navy-900 h-full rounded" style={{ width: `${percentage}%` }}></div>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 font-sans flex items-center justify-between pt-1">
                      <span>Target Execution horizon: <strong>{g.targetDate}</strong></span>
                      <span>Assigned to steward: Julian Vance</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add a brand new Goal widget */}
          <div className="lg:col-span-4 bg-surface border border-slate-200 p-6 rounded-lg space-y-4">
            <h3 className="font-serif font-bold text-lg text-navy-950">Add A Core Financial Goal</h3>
            <p className="text-xs text-slate-500">Quantify secondary milestones such as specialized grandchild colleges or business asset offsets.</p>

            {goalAddedSuccess && (
              <p className="text-success text-xs font-bold bg-success/5 p-2 rounded flex items-center gap-1.5 border border-success/20">
                <CheckCircle2 className="w-4 h-4" /> Goal registered in model stream.
              </p>
            )}

            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="text-[10.5px] font-bold text-slate-500 uppercase tracking-widest block mb-1 font-mono">Goal Title Description</label>
                <input 
                  id="goal-title-input"
                  type="text"
                  required
                  placeholder="e.g. Grandkids Education Fund..."
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Tax Classification Code</label>
                <select 
                  id="goal-cat-input"
                  value={goalCategory}
                  onChange={(e) => setGoalCategory(e.target.value as any)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                >
                  <option value="Retirement">Retirement transition target</option>
                  <option value="Education">Tax-sheltered 529 College Fund</option>
                  <option value="Business Exit">Business Exits valuation margin</option>
                  <option value="Estate Offer">Generational Estate legacy bequest</option>
                </select>
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Target Exemption Volume ($)</label>
                <input 
                  id="goal-target-input"
                  type="number"
                  required
                  placeholder="e.g. 500000..."
                  value={goalTargetAmount}
                  onChange={(e) => setGoalTargetAmount(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10.5px] font-bold text-slate-400 block mb-1">Target Date Horizon</label>
                <input 
                  id="goal-date-input"
                  type="month"
                  value={goalTargetDate}
                  onChange={(e) => setGoalTargetDate(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded focus:outline-none font-mono"
                />
              </div>

              <button 
                id="goal-submit-btn"
                type="submit"
                className="w-full justify-center flex items-center gap-1.5 bg-navy-900 border-b border-gold-600 text-white font-bold py-2.5 rounded text-xs uppercase tracking-wider transition-colors font-sans"
              >
                <Plus className="w-3.5 h-3.5 text-gold-400" /> Deploy target goal
              </button>
            </form>
          </div>

        </div>
      )}

      {/* E. MEETING CENTER SUMMARY */}
      {activeSubTab === "meetings" && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 max-w-4xl mx-auto space-y-4 text-left">
          <h2 className="font-serif text-xl font-bold text-navy-950 flex items-center gap-2">
            <Calendar className="w-5.5 h-5.5 text-gold-600" /> Fiduciary Meeting Center
          </h2>
          <p className="text-slate-400 text-xs">Review scheduled coordinates or access recorded audio summaries of historic review sequences.</p>

          <div className="space-y-4 pt-2">
            {clientAppts.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No active review calls scheduled presently. Schedule one using the header shortcut.</p>
            ) : (
              clientAppts.map((appt) => (
                <div key={appt.id} className="bg-surface p-5 border border-slate-200 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider bg-gold-600/10 text-gold-600 font-bold px-2 py-0.5 rounded border border-gold-500/25">
                      Confirmed Review Call
                    </span>
                    <h4 className="font-serif font-black text-navy-950 text-base block mt-1">{appt.serviceInterest}</h4>
                    <p className="text-xs text-slate-500">Scheduled on {appt.date} at <strong>{appt.time} EST</strong> &bull; Steward: {appt.advisorName}</p>
                    <p className="text-xs text-slate-600 italic mt-1 font-medium">&ldquo;Notes: {appt.notes}&rdquo;</p>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-success rounded text-[11px] font-bold px-2.5 py-1 border border-green-200">
                      <CheckCircle2 className="w-3.5 h-3.5" /> SEC Video Link Active
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1 font-mono">ID: APPT-{appt.id.slice(0, 5)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

    </div>
  );
}
