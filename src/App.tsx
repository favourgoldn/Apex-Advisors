/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PublicPages from "./components/PublicPages";
import ClientPortal from "./components/ClientPortal";
import AdvisorPortal from "./components/AdvisorPortal";
import { UserRole, Lead, Appointment, Goal, Document, Message, FinancialPortfolio } from "./types";
import { 
  INITIAL_LEADS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_GOALS, 
  INITIAL_DOCUMENTS, 
  INITIAL_MESSAGES, 
  INITIAL_PORTFOLIOS,
  INITIAL_CLIENTS_DATA 
} from "./data";

export default function App() {
  /* State lazy initializers using localStorage to allow perfect persistence tracking */
  const [currentTab, setCurrentTab] = useState<string>(() => {
    return localStorage.getItem("apex_tab") || "home";
  });

  const [userRole, setUserRole] = useState<UserRole>(() => {
    return (localStorage.getItem("apex_role") as UserRole) || "Visitor";
  });

  const [loggedClientId, setLoggedClientId] = useState<string>(() => {
    return localStorage.getItem("apex_logged_client_id") || "client-1";
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem("apex_leads");
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("apex_appointments");
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem("apex_goals");
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem("apex_documents");
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("apex_messages");
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [portfolios, setPortfolios] = useState<{ [clientId: string]: FinancialPortfolio }>(() => {
    const saved = localStorage.getItem("apex_portfolios");
    return saved ? JSON.parse(saved) : INITIAL_PORTFOLIOS;
  });

  /* Auto-save states to local storage on any mutation */
  useEffect(() => {
    localStorage.setItem("apex_tab", currentTab);
  }, [currentTab]);

  useEffect(() => {
    localStorage.setItem("apex_role", userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem("apex_logged_client_id", loggedClientId);
  }, [loggedClientId]);

  useEffect(() => {
    localStorage.setItem("apex_leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("apex_appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("apex_goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("apex_documents", JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem("apex_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("apex_portfolios", JSON.stringify(portfolios));
  }, [portfolios]);

  /* MUTATIVE HANDLERS */

  // Adds a booked appointment
  const handleAddAppointment = (newAppt: Omit<Appointment, "id" | "createdAt" | "remindersSent">) => {
    const appt: Appointment = {
      ...newAppt,
      id: `appt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      remindersSent: false
    };
    setAppointments(prev => [appt, ...prev]);
  };

  // Adds a compiled CRM lead
  const handleAddLead = (newLead: Omit<Lead, "id" | "createdAt" | "lastContacted">) => {
    const lead: Lead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      lastContacted: new Date().toISOString()
    };
    setLeads(prev => [lead, ...prev]);
  };

  // Moves lead along pipelines
  const handleUpdateLeadStage = (leadId: string, stage: any) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        return { 
          ...lead, 
          pipelineStage: stage,
          lastContacted: new Date().toISOString() 
        };
      }
      return lead;
    }));
  };

  // Delete lead
  const handleDeleteLead = (leadId: string) => {
    setLeads(prev => prev.filter(l => l.id !== leadId));
  };

  // Updates appointment state (Cancel/Complete)
  const handleUpdateAppointmentStatus = (apptId: string, status: any) => {
    setAppointments(prev => prev.map(appt => {
      if (appt.id === apptId) {
        return { ...appt, status };
      }
      return appt;
    }));
  };

  // Toggles reminder check status
  const handleToggleReminder = (apptId: string) => {
    setAppointments(prev => prev.map(appt => {
      if (appt.id === apptId) {
        return { ...appt, remindersSent: !appt.remindersSent };
      }
      return appt;
    }));
  };

  // Client uploads document or Advisor publishes one
  const handleAddDocument = (newDoc: Omit<Document, "id" | "uploadedAt">) => {
    const doc: Document = {
      ...newDoc,
      id: `doc-${Date.now()}`,
      uploadedAt: new Date().toISOString()
    };

    setDocuments(prev => [doc, ...prev]);

    // If advisor uploaded file, we also write a notification or system message
    if (newDoc.uploadedBy === "Advisor") {
      const activeClientInfo = INITIAL_CLIENTS_DATA.find(c => c.id === newDoc.sharedWithId);
      const msg: Message = {
        id: `msg-${Date.now()}`,
        senderId: "advisor",
        senderName: "System Auditor",
        senderRole: "Advisor",
        receiverId: newDoc.sharedWithId,
        content: `Hi, I compiled and uploaded a primary documents file securely titled: "${newDoc.name}". Let&apos;s evaluate this during our scheduled call.`,
        timestamp: new Date().toISOString(),
        read: false
      };
      setMessages(prev => [...prev, msg]);
    }
  };

  // Inserts newly compiled physical goal
  const handleAddGoal = (newGoal: Omit<Goal, "id" | "setDate">) => {
    const goal: Goal = {
      ...newGoal,
      id: `goal-${Date.now()}`,
      setDate: new Date().toISOString()
    };
    setGoals(prev => [goal, ...prev]);
  };

  // Sends active message
  const handleAddMessage = (newMsg: Omit<Message, "id" | "timestamp" | "read">) => {
    const msg: Message = {
      ...newMsg,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [...prev, msg]);
  };

  const handleLogout = () => {
    setUserRole("Visitor");
    setCurrentTab("home");
  };

  const activeClientName = INITIAL_CLIENTS_DATA.find(c => c.id === loggedClientId)?.name || "Sarah & David Miller";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 256-bit encrypted Header */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        userRole={userRole} 
        setUserRole={setUserRole} 
        activeClientName={activeClientName}
        onChangeClient={(clientId) => setLoggedClientId(clientId)}
      />

      <main className="flex-grow">
        {/* Render Portal or Public Views dynamically based on userRole & currentTab */}
        {userRole === "Client" && currentTab === "client-portal" ? (
          <ClientPortal 
            loggedClientId={loggedClientId}
            onLogout={handleLogout}
            portfolios={portfolios}
            goals={goals}
            onAddGoal={handleAddGoal}
            documents={documents}
            onAddDocument={handleAddDocument}
            messages={messages}
            onAddMessage={handleAddMessage}
            appointments={appointments}
          />
        ) : userRole === "Advisor" && currentTab === "advisor-portal" ? (
          <AdvisorPortal 
            leads={leads}
            onUpdateLeadStage={handleUpdateLeadStage}
            onAddLead={handleAddLead}
            onDeleteLead={handleDeleteLead}
            appointments={appointments}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onToggleReminder={handleToggleReminder}
            documents={documents}
            onAddDocument={(doc) => handleAddDocument({ ...doc, uploadedBy: "Advisor", url: "#" })}
          />
        ) : (
          <PublicPages 
            currentTab={currentTab} 
            setCurrentTab={setCurrentTab} 
            onAddLead={handleAddLead}
            onAddAppointment={handleAddAppointment}
            onSetLoggedUser={(userId) => {
              setLoggedClientId(userId);
              setUserRole("Client");
            }}
            onSetUserRole={(role) => setUserRole(role)}
          />
        )}
      </main>

      {/* Regulatory Disclosures Compliant Footer */}
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}
