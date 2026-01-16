import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardHome from "./components/DashboardHome";
import CampaignCreator from "./components/CampaignCreator";
import TemplateManager from "./components/TemplateManager";
import AdvisorConfig from "./components/AdvisorConfig";
import ChatwootBlock from "./components/ChatwootBlock";
import DatabaseManager from "./components/DatabaseManager";
import MetaConnection from "./components/MetaConnection";
import UserManager from "./components/UserManager";
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen w-full font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto bg-background-light dark:bg-background-dark relative">

        {/* Mobile Header (Visible only on small screens) */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-card-light dark:bg-card-dark border-b border-border-light dark:border-border-dark sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">menu</span>
            <span className="font-bold text-lg">WhatsApp Manager</span>
          </div>
          <div
            className="bg-center bg-no-repeat bg-cover rounded-full size-8"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACyP36L5RBmesBzqmEdMtfangjRebEjNXiBz-5Jtjz2M1saJi3ehkt7ilIWqB4iTkMqwC2TpfhA7P0qs0WXBTPkn4JayC3Bc37h6_3BtXTqfPoPB54o6D-dr2oI6SKzZ4eFwiK-ut92epqZe8q0sDjWt0YOAInZPHU5N0TiilSHuA-SuZYFN1K9IIbux-Atb9glHdNXoCH17fEXRTLEprX8VZYOqRgBt5r_P-p_jDBv0v0A0_8cHcObTiCrtF45ABoxZ-zdhN02dI")' }}
          ></div>
        </div>

        {/* Dynamic View Content */}
        {activeTab === 'dashboard' && <DashboardHome />}

        {activeTab === 'campaigns' && <CampaignCreator />}

        {activeTab === 'templates' && (
          <div className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-8">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Gestión de Plantillas</h2>
            <TemplateManager />
          </div>
        )}

        {activeTab === 'databases' && <DatabaseManager />}

        {activeTab === 'connection' && <MetaConnection />}

        {activeTab === 'users' && <UserManager />}

        {activeTab === 'config' && (
          <div className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-8">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Configuración</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AdvisorConfig />
              <ChatwootBlock />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
