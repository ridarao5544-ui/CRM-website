import { useState, useEffect } from "react";
import { followupsAPI } from "../services/api";

const today = new Date();
const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const typeOptions = [
  { label: "Call", value: "CALL" },
  { label: "WhatsApp", value: "WHATSAPP" },
  { label: "Email", value: "EMAIL" },
  { label: "Site Visit", value: "SITE_VISIT" },
  { label: "Meeting", value: "MEETING" },
];

const statusOptions = [
  { label: "Pending", value: "PENDING" },
  { label: "Scheduled", value: "SCHEDULED" },
  { label: "Overdue", value: "OVERDUE" },
  { label: "Done", value: "DONE" },
];

const typeColors = {
  CALL: "bg-blue-50 text-blue-600",
  WHATSAPP: "bg-green-50 text-green-600",
  EMAIL: "bg-purple-50 text-purple-600",
  SITE_VISIT: "bg-amber-50 text-amber-600",
  MEETING: "bg-teal-50 text-teal-600",
};

const statusConfig = {
  PENDING:   { bg: "bg-blue-100 text-blue-700",   dot: "bg-blue-500" },
  SCHEDULED: { bg: "bg-gray-100 text-gray-700",   dot: "bg-gray-400" },
  OVERDUE:   { bg: "bg-red-100 text-red-700",     dot: "bg-red-500" },
  DONE:      { bg: "bg-green-100 text-green-700", dot: "bg-green-500" },
};

const avatarColors = [
  "bg-blue-100 text-blue-700","bg-green-100 text-green-700","bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700","bg-teal-100 text-teal-700","bg-pink-100 text-pink-700",
  "bg-gray-100 text-gray-700","bg-amber-100 text-amber-700",
];

const typeIcons = {
  CALL: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  WHATSAPP: <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  EMAIL: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  SITE_VISIT: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  MEETING: <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
};

function Icon({ name, size = 16 }) {
  const icons = {
    plus: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    x: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    check: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
    edit: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    search: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    clock: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    loader: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>,
  };
  return icons[name] || null;
}


function toDashboardFollowup(f) {
  const id = f._id || f.id;
  const statusBadgeMap = {
    OVERDUE: { badge: "Overdue", badgeColor: "bg-red-100 text-red-700" },
    PENDING: { badge: "Pending", badgeColor: "bg-blue-100 text-blue-700" },
    SCHEDULED: { badge: "Scheduled", badgeColor: "bg-gray-100 text-gray-700" },
    DONE: { badge: "Done", badgeColor: "bg-green-100 text-green-700" },
  };
  const todayStr = fmt(new Date());
  const dayLabel = f.date === todayStr ? "Today" : f.date === fmt(new Date(Date.now() + 86400000)) ? "Tomorrow" : null;
  const { badge, badgeColor } = statusBadgeMap[f.status] || { badge: f.status, badgeColor: "bg-gray-100 text-gray-700" };
  return {
    id,
    date: f.date || "",
    day: dayLabel,
   
    lead: f.title || "—",
property: f.title || "—", 
note: f.note || "",
    badge,
    badgeColor,
  };
}

function FollowupModal({ followup, onClose, onSave }) {
  const [form, setForm] = useState(followup || {
    title: "", note: "",
    date: fmt(today), time: "10:00", type: "CALL", status: "PENDING",
  });
  const [saving, setSaving] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setSaving(true);
    const payload = {
      title: form.title,
      note: form.note,
      date: form.date,
      time: form.time,
      type: form.type,
      status: form.status,
    };
    await onSave(payload);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">{followup ? "Edit Follow-up" : "Schedule Follow-up"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Title</label>
            <input name="title" value={form.title} onChange={handle} placeholder="e.g. Call with Zara re: DHA Villa"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Date</label>
              <input name="date" value={form.date} onChange={handle} placeholder="Apr 30, 2026"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Time</label>
              <input name="time" type="time" value={form.time} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Type</label>
              <select name="type" value={form.type} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Status</label>
              <select name="status" value={form.status} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Note</label>
            <textarea name="note" value={form.note} onChange={handle} rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
            {saving ? "Saving..." : followup ? "Save Changes" : "Schedule"}
          </button>
        </div>
      </div>
    </div>
  );
}

//  MAIN COMPONENT
// Props from Dash.js onAdd, onUpdate, onDelete
export default function Followups({ onAdd, onUpdate, onDelete }) {
  const [followups, setFollowups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  const todayStr = fmt(today);

  const loadFollowups = async () => {
    setLoading(true);
    setError(null);
    const res = await followupsAPI.getAll();
    if (res.success) {
      const rawData = res.data?.data ?? res.data?.items ?? res.data ?? [];
      setFollowups(Array.isArray(rawData) ? rawData : []);
    } else {
      setError("Follow-ups load nahi hue.");
    }
    setLoading(false);
  };

  useEffect(() => { loadFollowups(); }, []);

  const filtered = followups.filter(f => {
    const matchSearch = f.title?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || f.status === filterStatus;
    const matchType = filterType === "All" || f.type === filterType;
    const matchTab =
      activeTab === "All" ? true :
      activeTab === "Today" ? f.date === todayStr :
      activeTab === "Overdue" ? f.status === "OVERDUE" :
      activeTab === "Upcoming" ? (f.status !== "DONE" && f.date !== todayStr && f.status !== "OVERDUE") :
      activeTab === "Done" ? f.status === "DONE" : true;
    return matchSearch && matchStatus && matchType && matchTab;
  });

  const handleSave = async (form) => {
    if (editItem) {
      const id = editItem._id || editItem.id;
      const res = await followupsAPI.update(id, form);
      if (res.success) {
        setEditItem(null);
        await loadFollowups();
        // Sync Dashboard 
        const updated = { ...form, _id: id, id };
        if (onUpdate) onUpdate(toDashboardFollowup(updated));
      } else alert("Update fail: " + res.message);
    } else {
      const res = await followupsAPI.create(form);
      if (res.success) {
        setShowAddModal(false);
        await loadFollowups();
        //  Sync Dashboard
        const newId = res.data?._id || res.data?.id || res.data?.data?._id;
        const newF = { ...form, _id: newId, id: newId };
        if (onAdd) onAdd(toDashboardFollowup(newF));
      } else alert("Follow-up add nahi hua: " + res.message);
    }
  };

  const markDone = async (f) => {
    const id = f._id || f.id;
    const res = await followupsAPI.markDone(id);
    if (res.success) {
      await loadFollowups();
      // Sync Dashboard 
      const updated = { ...f, status: "DONE" };
      if (onUpdate) onUpdate(toDashboardFollowup(updated));
    } else alert("Mark done fail: " + res.message);
  };

  const handleDelete = async (f) => {
    if (!window.confirm("Kya aap yeh follow-up delete karna chahti hain?")) return;
    const id = f._id || f.id;
    const res = await followupsAPI.delete(id);
    if (res.success) {
      await loadFollowups();
      // Sync Dashboard 
      if (onDelete) onDelete(id);
    } else alert("Delete fail: " + res.message);
  };

  const stats = {
    total: followups.length,
    today: followups.filter(f => f.date === todayStr).length,
    overdue: followups.filter(f => f.status === "OVERDUE").length,
    done: followups.filter(f => f.status === "DONE").length,
  };

  const tabs = [
    { key: "All", label: "All", count: followups.length },
    { key: "Today", label: "Today", count: stats.today },
    { key: "Overdue", label: "Overdue", count: stats.overdue },
    { key: "Upcoming", label: "Upcoming", count: followups.filter(f => f.status !== "DONE" && f.date !== todayStr && f.status !== "OVERDUE").length },
    { key: "Done", label: "Done", count: stats.done },
  ];

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin inline-block text-blue-500 mb-3"><Icon name="loader" size={32} /></div>
        <p className="text-sm text-gray-400">Follow-ups load ho rahi hain...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 text-sm">{error}</p>
        <button onClick={loadFollowups} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Dobara try karo</button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <h1 className="text-base font-semibold text-gray-900">Follow-ups</h1>
        <button onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
          <Icon name="plus" size={14} /> Schedule Follow-up
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total", value: stats.total, color: "text-gray-900", bg: "bg-gray-50" },
            { label: "Today", value: stats.today, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Overdue", value: stats.overdue, color: "text-red-600", bg: "bg-red-50" },
            { label: "Done", value: stats.done, color: "text-green-600", bg: "bg-green-50" },
          ].map(s => (
            <div key={s.label} className={`rounded-xl border border-gray-100 p-4 ${s.bg}`}>
              <p className="text-xs text-gray-500 mb-1">{s.label} Follow-ups</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-1 flex gap-1">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                activeTab === tab.key ? "bg-blue-600 text-white font-medium" : "text-gray-500 hover:bg-gray-50"
              }`}>
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-48 border border-gray-200 rounded-lg px-3 py-2">
            <Icon name="search" size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title..."
              className="text-sm flex-1 outline-none text-gray-700 placeholder-gray-400" />
          </div>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Types</option>
            {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Status</option>
            {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        <p className="text-xs text-gray-400">{filtered.length} follow-ups</p>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-100 py-14 text-center text-gray-400 text-sm">
              Koi follow-up nahi mili
            </div>
          )}
          {filtered.map((f, idx) => (
            <div key={f._id || f.id}
              className={`bg-white rounded-xl border overflow-hidden transition-all hover:shadow-sm ${
                f.status === "OVERDUE" ? "border-red-200" :
                f.date === todayStr && f.status !== "DONE" ? "border-blue-200" :
                f.status === "DONE" ? "border-gray-100 opacity-70" : "border-gray-100"
              }`}>
              <div className="flex items-start gap-4 p-4">
                <div className={`flex-shrink-0 w-14 text-center rounded-xl py-2 ${
                  f.status === "OVERDUE" ? "bg-red-50" :
                  f.date === todayStr ? "bg-blue-50" :
                  f.status === "DONE" ? "bg-green-50" : "bg-gray-50"
                }`}>
                  <p className={`text-xs font-bold ${f.status === "OVERDUE" ? "text-red-600" : f.date === todayStr ? "text-blue-600" : f.status === "DONE" ? "text-green-600" : "text-gray-600"}`}>
                    {f.date?.split(",")[0].split(" ")[0]}
                  </p>
                  <p className={`text-lg font-bold leading-tight ${f.status === "OVERDUE" ? "text-red-700" : f.date === todayStr ? "text-blue-700" : f.status === "DONE" ? "text-green-700" : "text-gray-700"}`}>
                    {f.date?.split(" ")[1]?.replace(",", "")}
                  </p>
                  <p className={`text-xs ${f.status === "OVERDUE" ? "text-red-400" : f.date === todayStr ? "text-blue-400" : "text-gray-400"}`}>{f.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${avatarColors[idx % avatarColors.length]}`}>
                        {f.title?.slice(0, 2).toUpperCase()}
                      </div>
                      <p className="text-sm font-semibold text-gray-900 truncate">{f.title}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${typeColors[f.type] || "bg-gray-50 text-gray-600"}`}>
                        {typeIcons[f.type]} {typeOptions.find(t => t.value === f.type)?.label || f.type}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusConfig[f.status]?.bg || "bg-gray-100 text-gray-700"}`}>
                        {statusOptions.find(s => s.value === f.status)?.label || f.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1.5 ml-9">{f.note}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-t border-gray-100">
                {f.status !== "DONE" && (
                  <button onClick={() => markDone(f)}
                    className="flex items-center gap-1.5 text-xs text-green-600 hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors font-medium">
                    <Icon name="check" size={12} /> Mark Done
                  </button>
                )}
                <button onClick={() => setEditItem(f)} className="flex items-center gap-1.5 text-xs text-gray-500 hover:bg-white px-3 py-1.5 rounded-lg transition-colors">
                  <Icon name="edit" size={12} /> Edit
                </button>
                <button onClick={() => handleDelete(f)} className="flex items-center gap-1.5 text-xs text-red-400 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors">
                  <Icon name="trash" size={12} /> Delete
                </button>
                <div className="ml-auto flex items-center gap-1 text-xs text-gray-400">
                  <Icon name="clock" size={11} /> {f.date} at {f.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      {showAddModal && <FollowupModal onClose={() => setShowAddModal(false)} onSave={handleSave} />}
      {editItem && <FollowupModal followup={editItem} onClose={() => setEditItem(null)} onSave={handleSave} />}
    </div>
  );
}