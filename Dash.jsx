import { useState, useEffect, useCallback } from "react";
import Properties from "./Properties";
import Leads from "./Leads";
import Pipeline from "./Pipeline";
import Followups from "./Followups";
import Settings from "./Settings";
import { pipelineAPI, leadsAPI, propertiesAPI, followupsAPI } from "../services/api";

const stageKeys = ["NEW", "CONTACTED", "SITE_VISIT", "NEGOTIATION", "CLOSED"];

const pipelineColsBg = {
  NEW:         "bg-gray-50 border-gray-200",
  CONTACTED:   "bg-blue-50 border-blue-200",
  SITE_VISIT:  "bg-purple-50 border-purple-200",
  NEGOTIATION: "bg-amber-50 border-amber-200",
  CLOSED:      "bg-green-50 border-green-200",
};
const pipelineColsText = {
  NEW:         "text-gray-600",
  CONTACTED:   "text-blue-600",
  SITE_VISIT:  "text-purple-600",
  NEGOTIATION: "text-amber-600",
  CLOSED:      "text-green-600",
};
const stageDisplay = {
  NEW: "NEW", CONTACTED: "CONTACTED", SITE_VISIT: "SITE VISIT",
  NEGOTIATION: "NEGOTIATION", CLOSED: "CLOSED",
};


const statusColors = {
  Available: "bg-green-100 text-green-700",
  AVAILABLE: "bg-green-100 text-green-700",  
  Rented:    "bg-orange-100 text-orange-700",
  RENTED:    "bg-orange-100 text-orange-700", 
  Sold:      "bg-red-100 text-red-700",
  SOLD:      "bg-red-100 text-red-700",       
};

const avatarColors = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700", "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700", "bg-teal-100 text-teal-700", "bg-pink-100 text-pink-700",
  "bg-gray-100 text-gray-700", "bg-amber-100 text-amber-700",
];

const navItems = [
  { label: "Dashboard",  icon: "grid" },
  { label: "Properties", icon: "home" },
  { label: "Leads",      icon: "users" },
  { label: "Pipeline",   icon: "activity" },
  { label: "Follow-ups", icon: "calendar" },
];

function Icon({ name, size = 16 }) {
  const icons = {
    grid:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
    home:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    users:    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    activity: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    calendar: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    settings: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  };
  return icons[name] || null;
}

function getInitials(name = "") {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "?";
}

// Dashboard Page 
function DashboardPage({ properties, leads, pipeline, followups, pipelineLoading }) {
  
const overdueCount = followups.filter(f => 
  f.badge === "Overdue" || 
  f.status === "OVERDUE" || 
  f.status === "overdue"
).length;

  const activeProperties = properties.filter(p => 
  p.status?.toLowerCase() === "available"
).length;

  const totalPipelineDeals  = Object.values(pipeline).flat().length;
  const closedPipelineDeals = (pipeline["CLOSED"] || []).length;
  const recentProperties    = properties.slice(-3).reverse();
  const recentLeads         = leads.slice(-4).reverse();

  return (
    <main className="flex-1 overflow-y-auto p-6 space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total leads",        value: leads.length,          sub: `+${leads.length} total` },
          { label: "Active properties",  value: activeProperties,      sub: `${properties.length} total` },
          { label: "Closed deals",       value: closedPipelineDeals,   sub: `${totalPipelineDeals} in pipeline` },
          { label: "Pending follow-ups", value: followups.length,      sub: `${overdueCount} overdue`, subRed: overdueCount > 0 },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className={`text-xs mt-1 ${s.subRed ? "text-red-500" : "text-green-600"}`}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Recent Properties + Leads */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Recent properties</h2>
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{activeProperties} active</span>
          </div>
          <div className="space-y-3">
            {recentProperties.length === 0 && <p className="text-xs text-gray-400 text-center py-4">Koi property nahi hai</p>}
            {recentProperties.map(p => (
              <div key={p._id || p.id} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon name="home" size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{p.title}</p>
                  <p className="text-xs text-gray-400">{p.location} · Assigned: {p.assigned}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-semibold text-blue-600">{p.price}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[p.status] || "bg-gray-100 text-gray-600"}`}>{p.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Recent leads</h2>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{leads.length} total</span>
          </div>
          <div className="space-y-3">
            {recentLeads.length === 0 && <p className="text-xs text-gray-400 text-center py-4">Koi lead nahi hai</p>}
            {recentLeads.map((l, idx) => (
              <div key={l._id || l.id} className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${l.color || avatarColors[idx % avatarColors.length]}`}>
                  {l.initials || getInitials(l.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{l.name}</p>
                  <p className="text-xs text-gray-400">Budget: {l.budgetLabel || l.budget} · {l.type} · {l.source}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${l.color || avatarColors[idx % avatarColors.length]}`}>{l.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deal Pipeline */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900">Deal pipeline</h2>
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
            {pipelineLoading ? "loading..." : `${totalPipelineDeals} active deals`}
          </span>
        </div>

        {pipelineLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full" />
            <span className="ml-2 text-xs text-gray-400">Pipeline load ho rahi hai...</span>
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-3">
            {stageKeys.map(stage => {
              const deals = pipeline[stage] || [];
              return (
                <div key={stage} className={`rounded-lg border p-3 ${pipelineColsBg[stage]}`}>
                  <p className={`text-xs font-semibold mb-3 ${pipelineColsText[stage]}`}>
                    {stageDisplay[stage]}
                  </p>
                  <div className="space-y-2">
                    {deals.map(deal => (
                      <div key={deal._id || deal.id} className="bg-white rounded-lg p-2.5 border border-white shadow-sm">
                        <p className="text-xs font-medium text-gray-900 truncate">{deal.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{deal.area || deal.property || "—"}</p>
                        <p className="text-xs font-semibold text-blue-600 mt-1">
                          PKR {deal.budgetLabel || deal.amount || deal.budget || "—"}
                        </p>
                      </div>
                    ))}
                    {deals.length === 0 && (
                      <p className="text-xs text-gray-400 text-center py-2">—</p>
                    )}
                    <p className="text-xs text-gray-400 text-center pt-1">
                      {deals.length} lead{deals.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upcoming Follow-ups */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-900">Upcoming follow-ups</h2>
          <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{overdueCount} overdue</span>
        </div>
        <div className="space-y-3">
          {followups.length === 0 && <p className="text-xs text-gray-400 text-center py-4">Koi follow-up nahi hai</p>}
          {followups.map(f => {
            const isOverdue = f.badge === "Overdue" || f.status === "overdue";
            const dayLabel  = f.day || (isOverdue ? "Overdue" : "Sch");
            const dateLabel = f.date || (f.scheduledAt ? new Date(f.scheduledAt).toLocaleDateString("en-PK", { month: "short", day: "numeric" }) : "—");
            const badgeText  = f.badge || f.status || "Scheduled";
            const badgeColor = f.badgeColor || (isOverdue ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700");
            return (
              <div key={f._id || f.id} className="flex items-start gap-4 pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                <div className={`w-12 flex-shrink-0 text-center rounded-lg py-1 ${isOverdue ? "bg-amber-100" : "bg-gray-100"}`}>
                  <p className={`text-xs font-semibold ${isOverdue ? "text-amber-700" : "text-gray-600"}`}>{dayLabel}</p>
                  <p className={`text-xs ${isOverdue ? "text-amber-600" : "text-gray-500"}`}>{dateLabel}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {f.title || f.lead || f.leadName || "—"}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{f.note || f.notes || ""}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${badgeColor}`}>{badgeText}</span>
              </div>
            );
          })}
        </div>
      </div>

    </main>
  );
}

//Main Layout
export default function Dash() {
  const [activeNav,    setActiveNav]    = useState("Dashboard");
  const [sidebarOpen,  setSidebarOpen]  = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab,  setSettingsTab]  = useState("Profile");

  //  API call
  const [properties, setProperties] = useState([]);
  const [leads,      setLeads]      = useState([]);
  const [followups,  setFollowups]  = useState([]);

  const [pipeline,        setPipeline]        = useState(stageKeys.reduce((a, s) => ({ ...a, [s]: [] }), {}));
  const [pipelineLoading, setPipelineLoading] = useState(true);

  //  Fetch Functions 
  const fetchPipeline = useCallback(async () => {
    setPipelineLoading(true);
    try {
      const res = await pipelineAPI.getAll();
      if (res.success) {
        const data   = res.data || {};
        const filled = stageKeys.reduce((a, s) => ({ ...a, [s]: data[s] || [] }), {});
        setPipeline(filled);
      }
    } catch (err) {
      console.error("Pipeline fetch error:", err);
    } finally {
      setPipelineLoading(false);
    }
  }, []);

  const fetchLeads = useCallback(async () => {
    try {
      const res = await leadsAPI.getAll();
      if (res.success) {
        const raw = res.data;
        if      (Array.isArray(raw))              setLeads(raw);
        else if (raw && Array.isArray(raw.leads)) setLeads(raw.leads);
        else if (raw && Array.isArray(raw.data))  setLeads(raw.data);
      }
    } catch (err) {
      console.error("Leads fetch error:", err);
    }
  }, []);

  const fetchProperties = useCallback(async () => {
    try {
      const res = await propertiesAPI.getAll();
      if (res.success) {
        const raw = res.data;
        if      (Array.isArray(raw))                   setProperties(raw);
        else if (raw && Array.isArray(raw.properties)) setProperties(raw.properties);
        else if (raw && Array.isArray(raw.data))       setProperties(raw.data);
      }
    } catch (err) {
      console.error("Properties fetch error:", err);
    }
  }, []);

  const fetchFollowups = useCallback(async () => {
    try {
      const res = await followupsAPI.getAll();
      if (res.success) {
        const raw = res.data;
        if      (Array.isArray(raw))                  setFollowups(raw);
        else if (raw && Array.isArray(raw.followups)) setFollowups(raw.followups);
        else if (raw && Array.isArray(raw.data))      setFollowups(raw.data);
      }
    } catch (err) {
      console.error("Followups fetch error:", err);
    }
  }, []);

  // Initial Load 
  useEffect(() => {
    fetchPipeline();
    fetchLeads();
    fetchProperties();
    fetchFollowups();
  }, [fetchPipeline, fetchLeads, fetchProperties, fetchFollowups]);

  //  Event Listeners
  useEffect(() => {
    window.addEventListener("pipeline-updated",   fetchPipeline);
    window.addEventListener("leads-updated",      fetchLeads);
    window.addEventListener("properties-updated", fetchProperties);
    window.addEventListener("followups-updated",  fetchFollowups);
    return () => {
      window.removeEventListener("pipeline-updated",   fetchPipeline);
      window.removeEventListener("leads-updated",      fetchLeads);
      window.removeEventListener("properties-updated", fetchProperties);
      window.removeEventListener("followups-updated",  fetchFollowups);
    };
  }, [fetchPipeline, fetchLeads, fetchProperties, fetchFollowups]);

  //  CRUD Properties (API connected)
  const addProperty = async (p) => {
    await propertiesAPI.create(p);
    fetchProperties();
    window.dispatchEvent(new CustomEvent("properties-updated"));
  };
  const updateProperty = async (p) => {
    await propertiesAPI.update(p._id || p.id, p);
    fetchProperties();
    window.dispatchEvent(new CustomEvent("properties-updated"));
  };
  const deleteProperty = async (id) => {
    await propertiesAPI.delete(id);
    fetchProperties();
    window.dispatchEvent(new CustomEvent("properties-updated"));
  };

  // ── CRUD - Leads (API connected) 
  const addLead = async (l) => {
    await leadsAPI.create(l);
    fetchLeads();
    window.dispatchEvent(new CustomEvent("leads-updated"));
  };
  const updateLead = async (l) => {
    await leadsAPI.update(l._id || l.id, l);
    fetchLeads();
    window.dispatchEvent(new CustomEvent("leads-updated"));
  };
  const deleteLead = async (id) => {
    await leadsAPI.delete(id);
    fetchLeads();
    window.dispatchEvent(new CustomEvent("leads-updated"));
  };

  //  CRUD  Followups (API connected) 
  const addFollowup = async (f) => {
    await followupsAPI.create(f);
    fetchFollowups();
    window.dispatchEvent(new CustomEvent("followups-updated"));
  };
  const updateFollowup = async (f) => {
    await followupsAPI.update(f._id || f.id, f);
    fetchFollowups();
    window.dispatchEvent(new CustomEvent("followups-updated"));
  };
  const deleteFollowup = async (id) => {
    await followupsAPI.delete(id);
    fetchFollowups();
    window.dispatchEvent(new CustomEvent("followups-updated"));
  };

  const todayFollowups = followups.filter(f => f.day === "Today" || f.status === "overdue").length;

  const renderPage = () => {
    switch (activeNav) {
      case "Dashboard":  return <DashboardPage properties={properties} leads={leads} pipeline={pipeline} followups={followups} pipelineLoading={pipelineLoading} />;
      case "Properties": return <Properties properties={properties} onAdd={addProperty} onUpdate={updateProperty} onDelete={deleteProperty} />;
      case "Leads":      return <Leads leads={leads} onAdd={addLead} onUpdate={updateLead} onDelete={deleteLead} />;
      case "Pipeline":   return <Pipeline />;
      case "Follow-ups": return <Followups followups={followups} onAdd={addFollowup} onUpdate={updateFollowup} onDelete={deleteFollowup} />;
      case "Settings":   return <Settings activeTab={settingsTab} />;
      default:           return <DashboardPage properties={properties} leads={leads} pipeline={pipeline} followups={followups} pipelineLoading={pipelineLoading} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} bg-white border-r border-gray-100 flex flex-col transition-all duration-200 flex-shrink-0`}>
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
          </div>
          {sidebarOpen && (
            <div>
              <p className="text-sm font-semibold text-gray-900 leading-tight">CRM</p>
              <p className="text-xs text-gray-400">Real Estate</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <div>
            {sidebarOpen && <p className="text-xs text-gray-400 font-medium px-2 pt-3 pb-1 tracking-wider">MAIN</p>}
            {navItems.map(item => (
              <button key={item.label} onClick={() => setActiveNav(item.label)}
                className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-colors ${activeNav === item.label ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}>
                <span className="flex-shrink-0"><Icon name={item.icon} size={16} /></span>
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </div>
          <div>
            {sidebarOpen && <p className="text-xs text-gray-400 font-medium px-2 pt-3 pb-1 tracking-wider">SETTINGS</p>}
            <button onClick={() => { setActiveNav("Settings"); setSettingsOpen(!settingsOpen); }}
              className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-colors ${activeNav === "Settings" ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}>
              <span className="flex-shrink-0"><Icon name="settings" size={16} /></span>
              {sidebarOpen && <span>Settings</span>}
            </button>
            {settingsOpen && sidebarOpen && (
              <div className="ml-6 mt-1 space-y-0.5">
                {["Profile", "Company", "Team", "Notifications", "Security"].map(tab => (
                  <button key={tab} onClick={() => setSettingsTab(tab)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${settingsTab === tab ? "bg-blue-50 text-blue-700 font-medium" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"}`}>
                    {tab}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-400 hover:text-gray-600">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <h1 className="text-base font-semibold text-gray-900">
              {activeNav === "Dashboard" ? "Admin dashboard" : activeNav}
            </h1>
          </div>
          {todayFollowups > 0 && (
            <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
              {todayFollowups} follow-up{todayFollowups !== 1 ? "s" : ""} today
            </span>
          )}
        </header>
        {renderPage()}
      </div>
    </div>
  );
}
