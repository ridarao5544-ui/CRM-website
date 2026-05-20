
import { useState, useEffect } from "react";
import { pipelineAPI } from "../services/api";


const defaultStageConfig = {
  NEW:         { color: "border-t-gray-400",   headerBg: "bg-gray-50",    headerText: "text-gray-600",   countBg: "bg-gray-100 text-gray-600",    display: "New" },
  CONTACTED:   { color: "border-t-blue-400",   headerBg: "bg-blue-50",    headerText: "text-blue-600",   countBg: "bg-blue-100 text-blue-600",    display: "Contacted" },
  SITE_VISIT:  { color: "border-t-purple-400", headerBg: "bg-purple-50",  headerText: "text-purple-600", countBg: "bg-purple-100 text-purple-600", display: "Site Visit" },
  NEGOTIATION: { color: "border-t-amber-400",  headerBg: "bg-amber-50",   headerText: "text-amber-600",  countBg: "bg-amber-100 text-amber-600",  display: "Negotiation" },
  CLOSED:      { color: "border-t-green-400",  headerBg: "bg-green-50",   headerText: "text-green-600",  countBg: "bg-green-100 text-green-600",  display: "Closed" },
};

const DEFAULT_STAGES = Object.keys(defaultStageConfig);

const customColumnColors = [
  { color: "border-t-rose-400",    headerBg: "bg-rose-50",    headerText: "text-rose-600",    countBg: "bg-rose-100 text-rose-600" },
  { color: "border-t-cyan-400",    headerBg: "bg-cyan-50",    headerText: "text-cyan-600",    countBg: "bg-cyan-100 text-cyan-600" },
  { color: "border-t-indigo-400",  headerBg: "bg-indigo-50",  headerText: "text-indigo-600",  countBg: "bg-indigo-100 text-indigo-600" },
  { color: "border-t-lime-400",    headerBg: "bg-lime-50",    headerText: "text-lime-600",    countBg: "bg-lime-100 text-lime-600" },
  { color: "border-t-orange-400",  headerBg: "bg-orange-50",  headerText: "text-orange-600",  countBg: "bg-orange-100 text-orange-600" },
  { color: "border-t-fuchsia-400", headerBg: "bg-fuchsia-50", headerText: "text-fuchsia-600", countBg: "bg-fuchsia-100 text-fuchsia-600" },
];

const CUSTOM_STAGES_KEY = "crm_custom_pipeline_stages";
const CUSTOM_DEALS_KEY  = "crm_custom_column_deals";

function loadCustomStages() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_STAGES_KEY) || "[]"); }
  catch { return []; }
}
function saveCustomStages(s) { localStorage.setItem(CUSTOM_STAGES_KEY, JSON.stringify(s)); }

function loadCustomDealMap() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_DEALS_KEY) || "{}"); }
  catch { return {}; }
}
function saveCustomDealMap(m) { localStorage.setItem(CUSTOM_DEALS_KEY, JSON.stringify(m)); }

function buildStageConfig(customStages) {
  const config = { ...defaultStageConfig };
  customStages.forEach((s, i) => {
    config[s.key] = { ...customColumnColors[i % customColumnColors.length], display: s.display, isCustom: true };
  });
  return config;
}

const typeOptions   = [{ label: "Buy", value: "BUY" }, { label: "Rent", value: "RENT" }];
const sourceOptions = [
  { label: "WhatsApp", value: "WHATSAPP" }, { label: "Facebook", value: "FACEBOOK" },
  { label: "Website",  value: "WEBSITE"  }, { label: "Referral", value: "REFERRAL" },
  { label: "Walk-in",  value: "WALK_IN"  },
];
const avatarColors = [
  "bg-blue-100 text-blue-700","bg-green-100 text-green-700","bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700","bg-teal-100 text-teal-700","bg-pink-100 text-pink-700",
  "bg-gray-100 text-gray-700","bg-amber-100 text-amber-700",
];

function getInitials(name = "") {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

function Icon({ name, size = 16 }) {
  const icons = {
    x:          <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    plus:       <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    arrowRight: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    arrowLeft:  <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
    trash:      <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    loader:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>,
    columns:    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="18"/><rect x="14" y="3" width="7" height="18"/></svg>,
  };
  return icons[name] || null;
}


function AddColumnModal({ onClose, onSave, existingKeys }) {
  const [name, setName] = useState("");
  const [err,  setErr]  = useState("");
  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) { setErr("Column ka naam zaroor likho."); return; }
    const key = trimmed.toUpperCase().replace(/\s+/g, "_").replace(/[^A-Z0-9_]/g, "");
    if (existingKeys.includes(key)) { setErr("Yeh column pehle se exist karta hai."); return; }
    onSave({ key, display: trimmed });
  };
  return (
    <div className="fixed inset-0 bg-white bg-opacity-20 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Icon name="columns" size={15} /></div>
            <h2 className="text-base font-semibold text-gray-900">add new column</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Column Name *</label>
            <input value={name} onChange={e => { setName(e.target.value); setErr(""); }}
              onKeyDown={e => e.key === "Enter" && handleSave()}
              placeholder="e.g. Follow Up, On Hold, Visited..."
              autoFocus
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            {err && <p className="text-xs text-red-500 mt-1">{err}</p>}
          </div>
       
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium">Add Column</button>
        </div>
      </div>
    </div>
  );
}

// Delete Column Confirm
function DeleteColumnConfirm({ stage, stageConfig, dealsCount, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-20 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">do you wanna delete this column?</h2>
        </div>
        <div className="p-5 space-y-2">
          <p className="text-sm text-gray-700"><span className="font-semibold">"{stageConfig[stage]?.display}"</span> column will permanently deleted</p>
          
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={onConfirm} className="flex-1 bg-red-500 text-white rounded-lg py-2 text-sm hover:bg-red-600 font-medium">Delete</button>
        </div>
      </div>
    </div>
  );
}

//  Deal Detail Modal 
function DealDetail({ deal, currentStage, stageConfig, stages, onClose, onMove, onDelete }) {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Deal Detail</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-base font-bold ${avatarColors[0]}`}>{getInitials(deal.name)}</div>
            <div>
              <p className="text-base font-semibold text-gray-900">{deal.name}</p>
              <p className="text-xs text-gray-400">{sourceOptions.find(s => s.value === deal.source)?.label || deal.source} · {typeOptions.find(t => t.value === deal.type)?.label || deal.type}</p>
            </div>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${stageConfig[currentStage]?.countBg}`}>{stageConfig[currentStage]?.display}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Budget</p><p className="text-sm font-bold text-blue-600">PKR {deal.budgetLabel || deal.budget}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Phone</p><p className="text-sm font-medium text-gray-900">{deal.phone}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Area</p><p className="text-sm font-medium text-gray-900">{deal.area || "—"}</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Source</p><p className="text-sm font-medium text-gray-900">{sourceOptions.find(s => s.value === deal.source)?.label || deal.source}</p></div>
          </div>
          {deal.notes && <div className="bg-amber-50 rounded-xl p-3"><p className="text-xs font-medium text-amber-700 mb-1">Notes</p><p className="text-sm text-gray-700">{deal.notes}</p></div>}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Move to Stage</p>
            <div className="flex flex-wrap gap-2">
              {stages.filter(s => s !== currentStage).map(s => (
                <button key={s} onClick={() => { onMove(deal, currentStage, s); onClose(); }}
                  className={`text-xs px-3 py-1 rounded-full border transition-colors hover:opacity-80 ${stageConfig[s].countBg}`}>
                  {stageConfig[s].display}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={() => { onDelete(deal); onClose(); }} className="flex items-center gap-1.5 border border-red-200 text-red-500 rounded-lg px-4 py-2 text-sm hover:bg-red-50"><Icon name="trash" size={13} /> Delete</button>
          <button onClick={onClose} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium">Close</button>
        </div>
      </div>
    </div>
  );
}

//Add Deal Modal
function AddDealModal({ defaultStage, stageConfig, stages, customStageKeys, onClose, onSave }) {
  const [form, setForm] = useState({
    name: "", phone: "", amount: "", type: "BUY",
    source: "WHATSAPP", area: "", notes: "", stage: defaultStage,
  });
  const [saving, setSaving] = useState(false);
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async () => {
    if (!form.name.trim()) { alert("Client name is important."); return; }
    setSaving(true);
    await onSave(form);
    setSaving(false);
  };
  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Add New Deal</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Client Name *</label>
              <input name="name" value={form.name} onChange={handle} placeholder="Full name"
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
              <label className="text-xs font-medium text-gray-500 block mb-1">Budget (e.g. 1.5 Cr)</label>
              <input name="amount" value={form.amount} onChange={handle} placeholder="e.g. 1.5 Cr"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Stage</label>
              <select name="stage" value={form.stage} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {stages.map(s => (
                  <option key={s} value={s}>{stageConfig[s].display}{customStageKeys.includes(s) ? " ★" : ""}</option>
                ))}
              </select>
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
              <label className="text-xs font-medium text-gray-500 block mb-1">Source</label>
              <select name="source" value={form.source} onChange={handle}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {sourceOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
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
            <textarea name="notes" value={form.notes} onChange={handle} rows={2}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
            {saving ? "Saving..." : "Add Deal"}
          </button>
        </div>
      </div>
    </div>
  );
}

//  Main Pipeline Page
export default function Pipeline() {
  const [customStages,   setCustomStages]   = useState(() => loadCustomStages());
  const [customDealMap,  setCustomDealMap]  = useState(() => loadCustomDealMap());

  const stageConfig     = buildStageConfig(customStages);
  const customStageKeys = customStages.map(s => s.key);
  const stages          = [...DEFAULT_STAGES, ...customStageKeys];

  const [pipeline,        setPipeline]        = useState(stages.reduce((a, s) => ({ ...a, [s]: [] }), {}));
  const [loading,         setLoading]         = useState(true);
  const [error,           setError]           = useState(null);
  const [selectedDeal,    setSelectedDeal]    = useState(null);
  const [selectedStage,   setSelectedStage]   = useState(null);
  const [showAddModal,    setShowAddModal]    = useState(false);
  const [addDefaultStage, setAddDefaultStage] = useState("NEW");
  const [dragDeal,        setDragDeal]        = useState(null);
  const [dragFromStage,   setDragFromStage]   = useState(null);
  const [dragOverStage,   setDragOverStage]   = useState(null);
  const [showAddColumn,   setShowAddColumn]   = useState(false);
  const [deleteColStage,  setDeleteColStage]  = useState(null);


  const applyCustomMap = (backendData, dealMap) => {

  // Final result object
  const result = {};

  // Default stages add ho jaii ga
  DEFAULT_STAGES.forEach(stage => {
    result[stage] = [];
  });

  // Custom stages add ho jain gi
  customStages.forEach(stage => {
    result[stage.key] = [];
  });

  // Default stages ka data fill ho jaii ga
  DEFAULT_STAGES.forEach(stage => {

    // Backend se deals leny k lia
    const deals = backendData[stage] || [];

    deals.forEach(deal => {

      const dealId = deal._id || deal.id;

      // Agar deal custom column me nahi gayi
      if (!dealMap[dealId]) {
        result[stage].push(deal);
      }

    });
  });

  // Sab deals ek array me jama ho jain gi
  let allDeals = [];

  Object.values(backendData).forEach(stageDeals => {
    allDeals = allDeals.concat(stageDeals);
  });

  // dealMap pe loop chaly gi
  Object.entries(dealMap).forEach(([dealId, columnKey]) => {

    // Agar custom column exist nahi karti
    if (!result[columnKey]) return;

    // Matching deal find ho jain gi
    const foundDeal = allDeals.find(deal => {
      return (deal._id || deal.id) === dealId;
    });

    // Deal custom column me add ho jain gi
    if (foundDeal) {
      result[columnKey].push(foundDeal);
    }

  });

  return result;
};

  const loadPipeline = async () => {
    setLoading(true);
    setError(null);
    const res = await pipelineAPI.getAll();
    if (res.success) {
      const data   = res.data || {};
      const filled = DEFAULT_STAGES.reduce((a, s) => { a[s] = data[s] || []; return a; }, {});
      setPipeline(applyCustomMap(filled, loadCustomDealMap()));
    } else {
      setError("Pipeline load nahi hua.");
    }
    setLoading(false);
  };

  useEffect(() => { loadPipeline(); }, []);

  // Add Column 
  const handleAddColumn = ({ key, display }) => {
    const updated = [...customStages, { key, display }];
    setCustomStages(updated);
    saveCustomStages(updated);
    setPipeline(prev => ({ ...prev, [key]: [] }));
    setShowAddColumn(false);
  };

  // Delete Custom Column 
  const handleDeleteColumn = (stageKey) => {
    const newMap = { ...loadCustomDealMap() };
    Object.keys(newMap).forEach(id => { if (newMap[id] === stageKey) delete newMap[id]; });
    saveCustomDealMap(newMap);
    setCustomDealMap(newMap);
    const updated = customStages.filter(s => s.key !== stageKey);
    setCustomStages(updated);
    saveCustomStages(updated);
    setDeleteColStage(null);
    loadPipeline();
  };

  //  Move Deal 
  const moveDeal = async (deal, fromStage, toStage) => {
    const id         = deal._id || deal.id;
    const toCustom   = customStageKeys.includes(toStage);
    const fromCustom = customStageKeys.includes(fromStage);

    // Optimistic UI
    setPipeline(prev => ({
      ...prev,
      [fromStage]: prev[fromStage].filter(d => (d._id || d.id) !== id),
      [toStage]:   [...(prev[toStage] || []), { ...deal }],
    }));

    if (toCustom) {
      // Save to custom map in localStorage
      const newMap = { ...loadCustomDealMap(), [id]: toStage };
      saveCustomDealMap(newMap);
      setCustomDealMap(newMap);
    
      if (!fromCustom) {
        await pipelineAPI.moveLead(id, "NEW");
      }
    } else {
      // Moving to a default stage
      if (fromCustom) {
        const newMap = { ...loadCustomDealMap() };
        delete newMap[id];
        saveCustomDealMap(newMap);
        setCustomDealMap(newMap);
      }
      const res = await pipelineAPI.moveLead(id, toStage);
      if (!res.success) { alert("Move fail: " + res.message); loadPipeline(); }
    }
  };

  // ── Add Deal ──
  const addDeal = async (form) => {
    const { leadsAPI } = await import("../services/api");
    const isCustom = customStageKeys.includes(form.stage);
    
    const backendStatus = isCustom ? "NEW" : form.stage;

    const res = await leadsAPI.create({
      name: form.name, phone: form.phone,
      budget: parseFloat(form.amount) || 0,
      budgetLabel: form.amount,
      type: form.type, source: form.source,
      area: form.area, notes: form.notes,
      status: backendStatus,
    });

    if (res.success) {
      if (isCustom) {
        const newId = res.data?._id || res.data?.id || res.data?.data?._id;
        if (newId) {
          const newMap = { ...loadCustomDealMap(), [newId]: form.stage };
          saveCustomDealMap(newMap);
          setCustomDealMap(newMap);
        }
      }
      setShowAddModal(false);
      loadPipeline();
    } else {
      alert("Deal add fail: " + res.message);
    }
  };

  //  Delete Deal 
  const deleteDeal = async (deal) => {
    if (!window.confirm("Do you want to delete this deal?")) return;
    const { leadsAPI } = await import("../services/api");
    const id = deal._id || deal.id;
    const newMap = { ...loadCustomDealMap() };
    delete newMap[id];
    saveCustomDealMap(newMap);
    setCustomDealMap(newMap);
    const res = await leadsAPI.delete(id);
    if (res.success) loadPipeline();
    else alert("Delete fail: " + res.message);
  };

  // Drag & Drop 
  const onDragStart = (deal, stage) => { setDragDeal(deal); setDragFromStage(stage); };
  const onDragOver  = (e, stage)   => { e.preventDefault(); setDragOverStage(stage); };
  const onDrop      = (e, toStage) => {
    e.preventDefault();
    if (dragDeal && dragFromStage && dragFromStage !== toStage) moveDeal(dragDeal, dragFromStage, toStage);
    setDragDeal(null); setDragFromStage(null); setDragOverStage(null);
  };

  const totalDeals = Object.values(pipeline).flat().length;
  const totalValue = Object.values(pipeline).flat().reduce((sum, d) => {
    const raw = d.budgetLabel || d.amount || d.budget || 0;
    const str = String(raw).replace(/[^0-9.]/g, "");
    const num = parseFloat(str) || 0;
    return sum + (String(raw).toLowerCase().includes("cr") ? num * 100 : num);
  }, 0);

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin inline-block text-blue-500 mb-3"><Icon name="loader" size={32} /></div>
        <p className="text-sm text-gray-400">Pipeline loading...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 text-sm">{error}</p>
        <button onClick={loadPipeline} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Try Again</button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-base font-semibold text-gray-900">Deal Pipeline</h1>
          <p className="text-xs text-gray-400 mt-0.5">Drag cards to move between stages</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowAddColumn(true)}
            className="flex items-center gap-2 border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 font-medium transition-colors">
            <Icon name="columns" size={14} /> Add Column
          </button>
          <button onClick={() => { setAddDefaultStage("NEW"); setShowAddModal(true); }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
            <Icon name="plus" size={14} /> Add Deal
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden p-6 flex flex-col gap-5">
        {/* Stats */}
        <div className="flex gap-3 flex-shrink-0 overflow-x-auto pb-1">
          {stages.map(stage => (
            <div key={stage} className="bg-white rounded-xl border border-gray-100 p-3 flex-shrink-0 min-w-[110px]">
              <p className="text-xs text-gray-400">{stageConfig[stage]?.display}</p>
              <p className={`text-xl font-bold mt-0.5 ${stageConfig[stage]?.headerText}`}>{pipeline[stage]?.length || 0}</p>
              <p className="text-xs text-gray-400">deals</p>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-gray-100 px-5 py-3 flex items-center gap-6 flex-shrink-0 overflow-x-auto">
          <div className="flex-shrink-0"><span className="text-xs text-gray-400">Total Deals </span><span className="text-sm font-bold text-gray-900">{totalDeals}</span></div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex-shrink-0"><span className="text-xs text-gray-400">Pipeline Value </span><span className="text-sm font-bold text-blue-600">PKR {totalValue.toFixed(0)} Lac</span></div>
          <div className="w-px h-4 bg-gray-200 flex-shrink-0" />
          <div className="flex items-center gap-2 flex-wrap">
            {stages.map(stage => (
              <span key={stage} className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${stageConfig[stage]?.countBg}`}>
                {stageConfig[stage]?.display}: {pipeline[stage]?.length || 0}
              </span>
            ))}
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 flex-1 overflow-x-auto pb-2">
          {stages.map(stage => {
            const cfg      = stageConfig[stage];
            const isOver   = dragOverStage === stage;
            const deals    = pipeline[stage] || [];
            const isCustom = cfg?.isCustom;
            return (
              <div key={stage}
                className={`flex flex-col flex-shrink-0 w-64 rounded-xl border-t-4 ${cfg?.color} bg-white border border-gray-100 transition-all ${isOver ? "ring-2 ring-blue-400 ring-opacity-50" : ""}`}
                onDragOver={e => onDragOver(e, stage)}
                onDrop={e => onDrop(e, stage)}>
                <div className={`${cfg?.headerBg} rounded-t-lg px-3 py-2.5 flex items-center justify-between`}>
                  <span className={`text-xs font-semibold ${cfg?.headerText}`}>{cfg?.display?.toUpperCase()}</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${cfg?.countBg}`}>{deals.length}</span>
                    <button onClick={() => { setAddDefaultStage(stage); setShowAddModal(true); }} className={`${cfg?.headerText} opacity-60 hover:opacity-100`}>
                      <Icon name="plus" size={14} />
                    </button>
                    {isCustom && (
                      <button onClick={() => setDeleteColStage(stage)} className="text-gray-300 hover:text-red-500 opacity-60 hover:opacity-100 transition-colors" title="Delete column">
                        <Icon name="x" size={13} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-24">
                  {deals.map((deal, idx) => (
                    <div key={deal._id || deal.id}
                      draggable
                      onDragStart={() => onDragStart(deal, stage)}
                      onDragEnd={() => { setDragDeal(null); setDragFromStage(null); setDragOverStage(null); }}
                      className="bg-white rounded-lg border border-gray-100 p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow select-none"
                      onClick={() => { setSelectedDeal(deal); setSelectedStage(stage); }}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${avatarColors[idx % avatarColors.length]}`}>
                          {getInitials(deal.name)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">{deal.name}</p>
                          <p className="text-xs text-gray-400 truncate">{deal.area || "—"}</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-blue-600 mb-2">PKR {deal.budgetLabel || deal.budget || "—"}</p>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${deal.type === "BUY" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"}`}>
                          {typeOptions.find(t => t.value === deal.type)?.label || deal.type}
                        </span>
                        <span className="text-xs text-gray-400">{sourceOptions.find(s => s.value === deal.source)?.label || deal.source}</span>
                      </div>
                      <div className="flex gap-1 mt-2 pt-2 border-t border-gray-50">
                        {stages.indexOf(stage) > 0 && (
                          <button onClick={e => { e.stopPropagation(); moveDeal(deal, stage, stages[stages.indexOf(stage) - 1]); }}
                            className="flex-1 flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded py-0.5">
                            <Icon name="arrowLeft" size={10} />
                            <span className="truncate">{stageConfig[stages[stages.indexOf(stage) - 1]]?.display}</span>
                          </button>
                        )}
                        {stages.indexOf(stage) < stages.length - 1 && (
                          <button onClick={e => { e.stopPropagation(); moveDeal(deal, stage, stages[stages.indexOf(stage) + 1]); }}
                            className="flex-1 flex items-center justify-center gap-1 text-xs text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded py-0.5">
                            <span className="truncate">{stageConfig[stages[stages.indexOf(stage) + 1]]?.display}</span>
                            <Icon name="arrowRight" size={10} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {deals.length === 0 && (
                    <div className={`border-2 border-dashed rounded-lg p-4 text-center ${isOver ? "border-blue-300 bg-blue-50" : "border-gray-200"}`}>
                      <p className="text-xs text-gray-400">Drop here</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Add Column card */}
          <div onClick={() => setShowAddColumn(true)}
            className="flex-shrink-0 w-56 rounded-xl border-2  border-dashed  border-gray-200 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all group min-h-48">
            <div className="w-10 h-10 rounded-full bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
              <Icon name="plus" size={18} />
            </div>
            <p className="text-sm text-gray-400 group-hover:text-blue-600 font-medium transition-colors">Add Column</p>
          </div>
        </div>
      </main>

      {selectedDeal && (
        <DealDetail deal={selectedDeal} currentStage={selectedStage} stageConfig={stageConfig} stages={stages}
          onClose={() => { setSelectedDeal(null); setSelectedStage(null); }} onMove={moveDeal} onDelete={deleteDeal} />
      )}
      {showAddModal && (
        <AddDealModal defaultStage={addDefaultStage} stageConfig={stageConfig} stages={stages}
          customStageKeys={customStageKeys} onClose={() => setShowAddModal(false)} onSave={addDeal} />
      )}
      {showAddColumn && (
        <AddColumnModal onClose={() => setShowAddColumn(false)} onSave={handleAddColumn} existingKeys={stages} />
      )}
      {deleteColStage && (
        <DeleteColumnConfirm stage={deleteColStage} stageConfig={stageConfig}
          dealsCount={(pipeline[deleteColStage] || []).length}
          onClose={() => setDeleteColStage(null)} onConfirm={() => handleDeleteColumn(deleteColStage)} />
      )}
    </div>
  );
}
