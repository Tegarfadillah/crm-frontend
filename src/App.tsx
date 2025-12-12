import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { SebasAssistant } from "@/components/assistant/SebasAssistant";
import { Dashboard } from "@/pages/Dashboard";
import { Pipeline } from "@/pages/Pipeline";
import { Leads } from "@/pages/Leads";
import { LeadDetail } from "@/pages/LeadDetail";
import { LeadsGeneration } from "@/pages/LeadsGeneration";
import { CustomerPersona } from "@/pages/CustomerPersona";
import { Tasks } from "@/pages/Tasks";
import { Inbox } from "@/pages/Inbox";
import { SalesAnalytics } from "@/pages/SalesAnalytics";
import { MessageBlasting } from "@/pages/MessageBlasting";
import { Calendar } from "@/pages/Calendar";
import { Settings } from "@/pages/Settings";

import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import { SebasProvider } from "@/contexts/SebasContext";

function App() {
  return (
    <WorkspaceProvider>
      <SebasProvider>
        <Router>
          <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto bg-gray-50">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/personas" element={<CustomerPersona />} />
                  <Route path="/leads-generation" element={<LeadsGeneration />} />
                  <Route path="/leads" element={<Leads />} />
                  <Route path="/leads/:id" element={<LeadDetail />} />
                  <Route path="/pipeline" element={<Pipeline />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/inbox" element={<Inbox />} />
                  <Route path="/message-blasting" element={<MessageBlasting />} />
                  <Route path="/sales-analytics" element={<SalesAnalytics />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </main>
            </div>
          </div>
          <SebasAssistant />
        </Router>
      </SebasProvider>
    </WorkspaceProvider>
  );
}

export default App;
