/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = "Visitor" | "Prospect" | "Client" | "Advisor" | "Admin";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone?: string;
  companyName?: string;
  avatarUrl?: string;
  createdAt: string;
}

export type LeadStage =
  | "New Lead"
  | "Qualified"
  | "Consultation Scheduled"
  | "Proposal Sent"
  | "Client Won"
  | "Client Lost";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceInterest: string;
  source: string;
  pipelineStage: LeadStage;
  notes: string;
  createdAt: string;
  lastContacted: string;
  estimatedAum: number; // Est. Assets under management (for qualification)
}

export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  advisorName: string;
  date: string;
  time: string;
  serviceInterest: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  remindersSent: boolean;
  notes: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Goal {
  id: string;
  clientId: string;
  title: string;
  category: "Retirement" | "Education" | "Business Exit" | "Estate Offer" | "Wealth Accumulation";
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  setDate: string;
  status: "On Track" | "Needs Attention" | "Ahead of Schedule" | "Completed";
}

export interface Document {
  id: string;
  name: string;
  category: "Tax Return" | "Investment Statement" | "Estate Plan" | "Agreement" | "Advisor Letter";
  size: string;
  uploadedAt: string;
  uploadedBy: "Advisor" | "Client";
  url: string;
  sharedWithId: string; // ID of the client it represents or "All"
}

export interface SubAccount {
  id: string;
  institution: string;
  accountType: string;
  accountNumber: string;
  balance: number;
  lastSynced: string;
}

export interface FinancialPortfolio {
  clientId: string;
  netWorth: number;
  cash: number;
  investments: number;
  realEstate: number;
  liabilities: number;
  monthlyChanges: { month: string; netWorth: number; portfolioGrowth: number }[];
  subAccounts: SubAccount[];
  assetAllocation: { name: string; value: number; color: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: "Retirement" | "Investing" | "Taxes" | "Estate Planning" | "Business Ownership" | "Market Commentary";
  excerpt: string;
  content: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Financial Planning" | "Investment Management" | "Retirement" | "Fees" | "Tax Planning" | "Onboarding" | "Client Portal";
}

export interface SystemAuditLog {
  id: string;
  action: string;
  performedBy: string;
  role: UserRole;
  ipAddress: string;
  timestamp: string;
  status: "Success" | "Failed";
}
