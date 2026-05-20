
import { useState, useEffect } from "react";
import { leadsAPI } from "../services/api";

const statusOptions = [
  { label: "New", value: "NEW" },
  { label: "Contacted", value: "CONTACTED" },
  { label: "Interested", value: "INTERESTED" },
  { label: "Site Visit", value: "SITE_VISIT" },
  { label: "Negotiation", value: "NEGOTIATION" },
  { label: "Closed", value: "CLOSED" },
  { label: "Lost", value: "LOST" },
];

const sourceOptions = [
  { label: "WhatsApp", value: "WHATSAPP" },
  { label: "Facebook", value: "FACEBOOK" },
  { label: "Website", value: "WEBSITE" },
  { label: "Referral", value: "REFERRAL" },
  { label: "Walk-in", value: "WALK_IN" },
];

const typeOptions = [
  { label: "Buy", value: "BUY" },
  { label: "Rent", value: "RENT" },
];

const statusColors = {
  NEW: "bg-gray-100 text-gray-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  INTERESTED: "bg-green-100 text-green-700",
  SITE_VISIT: "bg-purple-100 text-purple-700",
  NEGOTIATION: "bg-orange-100 text-orange-700",
  CLOSED: "bg-teal-100 text-teal-700",
  LOST: "bg-red-100 text-red-700",
};

const avatarColors = [
  "bg-blue-100 text-blue-700", "bg-green-100 text-green-700",
  "bg-purple-100 text-purple-700", "bg-orange-100 text-orange-700",
  "bg-teal-100 text-teal-700", "bg-pink-100 text-pink-700",
];

const commTypeOptions = [
  { label: "Call", value: "CALL", color: "bg-blue-100 text-blue-700" },
  { label: "WhatsApp", value: "WHATSAPP", color: "bg-green-100 text-green-700" },
  { label: "Meeting", value: "MEETING", color: "bg-purple-100 text-purple-700" },
  { label: "Email", value: "EMAIL", color: "bg-orange-100 text-orange-700" },
  { label: "Note", value: "NOTE", color: "bg-gray-100 text-gray-700" },
];

function getInitials(name = "") {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-PK", { day: "2-digit", month: "short", year: "numeric" }) +
    " " + d.toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" });
}


function toDashboardLead(l) {
  const id = l._id || l.id;
  const name = l.name || "";
  const initials = getInitials(name);
  const statusColorMap = {
    NEW: "bg-gray-100 text-gray-700",
    CONTACTED: "bg-blue-100 text-blue-700",
    INTERESTED: "bg-green-100 text-green-700",
    SITE_VISIT: "bg-purple-100 text-purple-700",
    NEGOTIATION: "bg-orange-100 text-orange-700",
    CLOSED: "bg-teal-100 text-teal-700",
    LOST: "bg-red-100 text-red-700",
  };
  const statusLabelMap = {
    NEW: "New", CONTACTED: "Contacted", INTERESTED: "Interested",
    SITE_VISIT: "Site Visit", NEGOTIATION: "Negotiation", CLOSED: "Closed", LOST: "Lost",
  };
  const sourceLabelMap = {
    WHATSAPP: "WhatsApp", FACEBOOK: "Facebook", WEBSITE: "Website",
    REFERRAL: "Referral", WALK_IN: "Walk-in",
  };
  return {
    id,
    initials,
    name,
    budget: l.budgetLabel || String(l.budget) || "—",
    type: l.type === "BUY" ? "Buy" : "Rent",
    source: sourceLabelMap[l.source] || l.source || "—",
    status: statusLabelMap[l.status] || l.status || "New",
    color: statusColorMap[l.status] || "bg-gray-100 text-gray-700",
  };
}

function Icon({ name, size = 16 }) {
  const icons = {
    plus: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    search: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    edit: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    eye: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    x: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    whatsapp: <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
    loader: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>,
    chat: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    send: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  };
  return icons[name] || null;
}

function LeadModal({ lead, onClose, onSave }) {
  const [form, setForm] = useState(lead || {
    name: "", phone: "", budget: "", type: "BUY",
    source: "WHATSAPP", status: "NEW", area: "", notes: "",
  });
  const [saving, setSaving] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setSaving(true);
    const payload = {
      name: form.name,
      phone: form.phone,
      budget: parseFloat(form.budget) || 0,
      budgetLabel: form.budget,
      type: form.type,
      source: form.source,
      status: form.status,
      area: form.area,
      notes: form.notes,
    };
    await onSave(payload);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">{lead ? "Edit Lead" : "Add New Lead"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Full Name</label>
              <input name="name" value={form.name} onChange={handle} placeholder="e.g. Zara Malik"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Phone</label>
              <input name="phone" value={form.phone} onChange={handle} placeholder="03XX-XXXXXXX"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Budget</label>
              <input name="budget" value={form.budget} onChange={handle} placeholder="e.g. 1.5 Cr"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Type</label>
              <select name="type" value={form.type} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Source</label>
              <select name="source" value={form.source} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {sourceOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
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
            <label className="text-xs font-medium text-gray-500 block mb-1">Preferred Area</label>
            <input name="area" value={form.area} onChange={handle} placeholder="e.g. DHA Phase 6"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Notes</label>
            <textarea name="notes" value={form.notes} onChange={handle} rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
            {saving ? "Saving..." : lead ? "Save Changes" : "Add Lead"}
          </button>
        </div>
      </div>
    </div>
  );
}

function LeadDetail({ lead, onClose, onEdit }) {
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(`comm_history_${lead._id || lead.id}`);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [newComm, setNewComm] = useState({ type: "CALL", note: "" });
  const [addingComm, setAddingComm] = useState(false);

  const saveHistory = (updated) => {
    setHistory(updated);
    localStorage.setItem(`comm_history_${lead._id || lead.id}`, JSON.stringify(updated));
  };

  const addCommunication = () => {
    if (!newComm.note.trim()) return;
    const entry = { id: Date.now(), type: newComm.type, note: newComm.note.trim(), date: new Date().toISOString() };
    saveHistory([entry, ...history]);
    setNewComm({ type: "CALL", note: "" });
    setAddingComm(false);
  };

  const deleteComm = (id) => saveHistory(history.filter(h => h.id !== id));

  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-base font-semibold text-gray-900">Lead Detail</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="overflow-y-auto flex-1 p-5 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold bg-blue-100 text-blue-700">
              {getInitials(lead.name)}
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">{lead.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[lead.status] || "bg-gray-100 text-gray-700"}`}>
                  {statusOptions.find(s => s.value === lead.status)?.label || lead.status}
                </span>
                <span className="text-xs text-gray-400">{sourceOptions.find(s => s.value === lead.source)?.label || lead.source}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Phone</p><p className="text-sm font-medium text-gray-900">{lead.phone}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Budget</p><p className="text-sm font-semibold text-blue-600">PKR {lead.budgetLabel || lead.budget}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Intent</p><p className="text-sm font-medium text-gray-900">{typeOptions.find(t => t.value === lead.type)?.label || lead.type}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Area</p><p className="text-sm font-medium text-gray-900">{lead.area}</p></div>
          </div>
          {lead.notes && <div className="bg-amber-50 rounded-xl p-3"><p className="text-xs font-medium text-amber-700 mb-1">Notes</p><p className="text-sm text-gray-700">{lead.notes}</p></div>}
          <div className="border-t border-gray-100 pt-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon name="chat" size={14} />
                <h4 className="text-sm font-semibold text-gray-900">Communication History</h4>
                {history.length > 0 && <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">{history.length}</span>}
              </div>
              {!addingComm && (
                <button onClick={() => setAddingComm(true)} className="flex items-center gap-1 text-xs text-blue-600 border border-blue-200 px-2 py-1 rounded-lg hover:bg-blue-50">
                  <Icon name="plus" size={11} /> Add
                </button>
              )}
            </div>
            {addingComm && (
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-3 space-y-2">
                <div className="flex gap-2 flex-wrap">
                  {commTypeOptions.map(ct => (
                    <button key={ct.value} onClick={() => setNewComm({ ...newComm, type: ct.value })}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${newComm.type === ct.value ? ct.color + " ring-2 ring-offset-1 ring-blue-300" : "bg-white text-gray-500 border border-gray-200"}`}>
                      {ct.label}
                    </button>
                  ))}
                </div>
                <textarea value={newComm.note} onChange={e => setNewComm({ ...newComm, note: e.target.value })}
                  placeholder="Kya hua, note likho..." rows={2}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                <div className="flex gap-2">
                  <button onClick={() => { setAddingComm(false); setNewComm({ type: "CALL", note: "" }); }}
                    className="flex-1 border border-gray-200 bg-white text-gray-500 rounded-lg py-1.5 text-xs hover:bg-gray-50">Cancel</button>
                  <button onClick={addCommunication}
                    className="flex-1 bg-blue-600 text-white rounded-lg py-1.5 text-xs font-medium hover:bg-blue-700 flex items-center justify-center gap-1">
                    <Icon name="send" size={11} /> Save
                  </button>
                </div>
              </div>
            )}
            {history.length === 0 ? (
              <div className="text-center py-6 text-gray-400">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2"><Icon name="chat" size={18} /></div>
                <p className="text-xs">no communication found</p>
              </div>
            ) : (
              <div className="space-y-2">
                {history.map(h => {
                  const ct = commTypeOptions.find(c => c.value === h.type) || commTypeOptions[4];
                  return (
                    <div key={h.id} className="flex gap-3 group">
                      <div className="flex-shrink-0 mt-0.5"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ct.color}`}>{ct.label}</span></div>
                      <div className="flex-1 min-w-0"><p className="text-sm text-gray-700">{h.note}</p><p className="text-xs text-gray-400 mt-0.5">{formatDate(h.date)}</p></div>
                      <button onClick={() => deleteComm(h.id)} className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 flex-shrink-0 transition-opacity"><Icon name="x" size={13} /></button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100 flex-shrink-0">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Close</button>
          <button onClick={onEdit} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium">Edit Lead</button>
        </div>
      </div>
    </div>
  );
}

// MAIN COMPONENT
// Props from Dash.js: onAdd, onUpdate, onDelete
export default function Leads({ onAdd, onUpdate, onDelete }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterSource, setFilterSource] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editLead, setEditLead] = useState(null);
  const [viewLead, setViewLead] = useState(null);

  const loadLeads = async () => {
    setLoading(true);
    setError(null);
    const res = await leadsAPI.getAll();
    if (res.success) {
      const rawData = res.data?.data ?? res.data?.items ?? res.data ?? [];
      setLeads(Array.isArray(rawData) ? rawData : []);
    } else {
      setError("Leads not found.");
    }
    setLoading(false);
  };

  useEffect(() => { loadLeads(); }, []);

  const filtered = leads.filter(l => {
    const matchSearch = l.name?.toLowerCase().includes(search.toLowerCase()) ||
      l.phone?.includes(search) || l.area?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || l.status === filterStatus;
    const matchType = filterType === "All" || l.type === filterType;
    const matchSource = filterSource === "All" || l.source === filterSource;
    return matchSearch && matchStatus && matchType && matchSource;
  });

  const handleSave = async (form) => {
    if (editLead) {
      const id = editLead._id || editLead.id;
      const res = await leadsAPI.update(id, form);
      if (res.success) {
        setEditLead(null);
        await loadLeads();
        //  Sync Dashboard 
        const updated = { ...form, _id: id, id };
        if (onUpdate) onUpdate(toDashboardLead(updated));
      } else alert("Update fail: " + res.message);
    } else {
      const res = await leadsAPI.create(form);
      if (res.success) {
        setShowAddModal(false);
        await loadLeads();
        // Sync Dashboard 
        const newId = res.data?._id || res.data?.id || res.data?.data?._id;
        const newLead = { ...form, _id: newId, id: newId };
        if (onAdd) onAdd(toDashboardLead(newLead));
      } else alert("Lead could not add: " + res.message);
    }
  };

  const handleDelete = async (l) => {
    if (!window.confirm("do you wanna delete this lead ?")) return;
    const id = l._id || l.id;
    const res = await leadsAPI.delete(id);
    if (res.success) {
      await loadLeads();
      // Sync Dashboard 
      if (onDelete) onDelete(id);
    } else alert("Delete fail: " + res.message);
  };

  const handleStatusChange = async (l, newStatus) => {
    const id = l._id || l.id;
    const res = await leadsAPI.updateStatus(id, newStatus);
    if (res.success) {
      await loadLeads();
      // Sync Dashboard status update 
      const updated = { ...l, status: newStatus };
      if (onUpdate) onUpdate(toDashboardLead(updated));
    } else alert("Status update fail: " + res.message);
  };

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === "NEW").length,
    active: leads.filter(l => !["CLOSED", "LOST"].includes(l.status)).length,
    closed: leads.filter(l => l.status === "CLOSED").length,
  };

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin inline-block text-blue-500 mb-3"><Icon name="loader" size={32} /></div>
        <p className="text-sm text-gray-400">Leads are loading</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 text-sm">{error}</p>
        <button onClick={loadLeads} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Dobara try karo</button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <h1 className="text-base font-semibold text-gray-900">Leads</h1>
        <button onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
          <Icon name="plus" size={14} /> Add Lead
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Leads", value: stats.total, color: "text-gray-900" },
            { label: "New", value: stats.new, color: "text-blue-600" },
            { label: "Active", value: stats.active, color: "text-green-600" },
            { label: "Closed", value: stats.closed, color: "text-teal-600" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <p className="text-xs text-gray-500 mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-48 border border-gray-200 rounded-lg px-3 py-2">
            <Icon name="search" size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone, area..."
              className="text-sm flex-1 outline-none text-gray-700 placeholder-gray-400" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Status</option>
            {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">Buy & Rent</option>
            {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <select value={filterSource} onChange={e => setFilterSource(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Sources</option>
            {sourceOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        <p className="text-xs text-gray-400">{filtered.length} leads found</p>

        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Lead", "Contact", "Budget", "Type", "Source", "Status", "Actions"].map(h => (
                  <th key={h} className="text-left text-xs font-medium text-gray-500 px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((l, idx) => (
                <tr key={l._id || l.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${avatarColors[idx % avatarColors.length]}`}>
                        {getInitials(l.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{l.name}</p>
                        <p className="text-xs text-gray-400">{l.area}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-gray-500">{l.phone}</span>
                      {l.source === "WHATSAPP" && <span className="text-green-500"><Icon name="whatsapp" size={12} /></span>}
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="text-sm font-semibold text-blue-600">PKR {l.budgetLabel || l.budget}</span></td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${l.type === "BUY" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"}`}>
                      {typeOptions.find(t => t.value === l.type)?.label || l.type}
                    </span>
                  </td>
                  <td className="px-4 py-3"><span className="text-xs text-gray-500">{sourceOptions.find(s => s.value === l.source)?.label || l.source}</span></td>
                  <td className="px-4 py-3">
                    <select value={l.status} onChange={e => handleStatusChange(l, e.target.value)}
                      className={`text-xs px-2 py-0.5 rounded-full border-0 font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${statusColors[l.status] || "bg-gray-100 text-gray-700"}`}>
                      {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setViewLead(l)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Icon name="eye" size={13} /></button>
                      <button onClick={() => setEditLead(l)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"><Icon name="edit" size={13} /></button>
                      <button onClick={() => handleDelete(l)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Icon name="trash" size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">no leads found</div>}
        </div>
      </main>

      {showAddModal && <LeadModal onClose={() => setShowAddModal(false)} onSave={handleSave} />}
      {editLead && <LeadModal lead={editLead} onClose={() => setEditLead(null)} onSave={handleSave} />}
      {viewLead && <LeadDetail lead={viewLead} onClose={() => setViewLead(null)} onEdit={() => { setEditLead(viewLead); setViewLead(null); }} />}
    </div>
  );
}