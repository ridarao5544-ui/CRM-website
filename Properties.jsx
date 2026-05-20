import { useState, useEffect, useRef } from "react";
import { propertiesAPI } from "../services/api";

const typeOptions = [
  { label: "Villa", value: "VILLA" },
  { label: "Apartment", value: "APARTMENT" },
  { label: "Plot", value: "PLOT" },
  { label: "Commercial", value: "COMMERCIAL" },
];

const statusOptions = [
  { label: "Available", value: "AVAILABLE" },
  { label: "Rented", value: "RENTED" },
  { label: "Sold", value: "SOLD" },
];

const statusColors = {
  AVAILABLE: "bg-green-100 text-green-700",
  RENTED: "bg-orange-100 text-orange-700",
  SOLD: "bg-red-100 text-red-700",
};

const typeColors = {
  VILLA: "bg-purple-100 text-purple-700",
  APARTMENT: "bg-blue-100 text-blue-700",
  PLOT: "bg-amber-100 text-amber-700",
  COMMERCIAL: "bg-gray-100 text-gray-700",
};

function Icon({ name, size = 16 }) {
  const icons = {
    plus: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    search: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    grid: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
    list: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
    home: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    edit: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>,
    eye: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    x: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    bed: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M2 9V4a1 1 0 011-1h18a1 1 0 011 1v5"/><path d="M2 9h20v11H2z"/><path d="M2 14h20"/></svg>,
    bath: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 6L9 2"/><path d="M4 20h16"/><rect x="2" y="11" width="20" height="9" rx="2"/><path d="M2 11V6a4 4 0 014-4 4 4 0 014 4v5"/></svg>,
    loader: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>,
    upload: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></svg>,
    image: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  };
  return icons[name] || null;
}

// ─── IMAGE STORAGE HELPERS ───────────────────────────────────────────────────
function getStoredImage(propertyId) {
  try { return localStorage.getItem(`prop_img_${propertyId}`) || null; } catch { return null; }
}
function setStoredImage(propertyId, base64) {
  try { localStorage.setItem(`prop_img_${propertyId}`, base64); } catch {}
}
function removeStoredImage(propertyId) {
  try { localStorage.removeItem(`prop_img_${propertyId}`); } catch {}
}

// ─── IMAGE UPLOAD COMPONENT ──────────────────────────────────────────────────
function ImageUploader({ propertyId, value, onChange }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onChange(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => processFile(e.target.files[0]);
  const handleDrop = (e) => { e.preventDefault(); setDragging(false); processFile(e.dataTransfer.files[0]); };
  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  if (value) {
    return (
      <div className="relative w-full h-36 rounded-xl overflow-hidden group">
        <img src={value} alt="property" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center">
          <button onClick={() => onChange(null)}
            className="opacity-0 group-hover:opacity-100 bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg transition-opacity flex items-center gap-1">
            <Icon name="x" size={12} /> Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`w-full h-36 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors ${dragging ? "border-blue-400 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"}`}>
      <Icon name="upload" size={22} />
      <p className="text-xs text-gray-400 mt-2">Image upload </p>
      {/* <p className="text-xs text-gray-300 mt-0.5">JPG, PNG, WebP</p> */}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
    </div>
  );
}

function PropertyModal({ property, onClose, onSave }) {
  const propId = property?._id || property?.id || "new";
  const [form, setForm] = useState(property || {
    title: "", area: "", type: "VILLA", priceLabel: "",
    status: "AVAILABLE", assigned: "", beds: "", baths: "", size: "",
  });
  const [imageBase64, setImageBase64] = useState(() => property ? getStoredImage(propId) : null);
  const [saving, setSaving] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.area || form.area.trim() === "") {
      alert("Area / Location is naccssary");
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title,
      area: form.area,
      location: form.area || "Lahore",
      type: form.type,
      status: form.status,
      price: parseFloat(form.priceLabel) || 0,
      priceLabel: form.priceLabel,
      beds: parseInt(form.beds) || 0,
      baths: parseInt(form.baths) || 0,
      size: form.size,
      assigned: form.assigned,
    };
    await onSave(payload, imageBase64);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="text-base font-semibold text-gray-900">{property ? "Edit Property" : "Add New Property"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Property Image</label>
            <ImageUploader propertyId={propId} value={imageBase64} onChange={setImageBase64} />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Property Title</label>
            <input name="title" value={form.title} onChange={handle} placeholder="e.g. 3-Bed Villa, DHA Phase 6"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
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
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Price (PKR)</label>
              <input name="priceLabel" value={form.priceLabel} onChange={handle} placeholder="e.g. 2.8 Cr"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Area / Location</label>
              <input name="area" value={form.area} onChange={handle} placeholder="e.g. DHA Phase 6"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Beds</label>
              <input name="beds" type="number" value={form.beds} onChange={handle} placeholder="3"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Baths</label>
              <input name="baths" type="number" value={form.baths} onChange={handle} placeholder="2"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Size</label>
              <input name="size" value={form.size} onChange={handle} placeholder="10 Marla"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Assigned Agent</label>
            <input name="assigned" value={form.assigned} onChange={handle} placeholder="Agent name"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
            {saving ? "Saving..." : property ? "Save Changes" : "Add Property"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PropertyDetail({ property, onClose, onEdit }) {
  const propId = property._id || property.id;
  const image = getStoredImage(propId);

  return (
    <div className="fixed inset-0 bg-white bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Property Detail</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon name="x" size={18} /></button>
        </div>
        <div className="p-5">
          {image ? (
            <img src={image} alt={property.title} className="w-full h-40 object-cover rounded-xl mb-4" />
          ) : (
            <div className="w-full h-36 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <Icon name="home" size={48} />
            </div>
          )}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{property.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{property.area}, {property.location}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[property.status] || "bg-gray-100 text-gray-700"}`}>
              {statusOptions.find(s => s.value === property.status)?.label || property.status}
            </span>
          </div>
          <p className="text-lg font-bold text-blue-600 mb-4">{property.priceLabel}</p>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {property.beds > 0 && (
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <p className="text-xs text-gray-400">Beds</p>
                <p className="text-sm font-semibold text-gray-900">{property.beds}</p>
              </div>
            )}
            {property.baths > 0 && (
              <div className="bg-gray-50 rounded-lg p-2 text-center">
                <p className="text-xs text-gray-400">Baths</p>
                <p className="text-sm font-semibold text-gray-900">{property.baths}</p>
              </div>
            )}
            <div className="bg-gray-50 rounded-lg p-2 text-center">
              <p className="text-xs text-gray-400">Size</p>
              <p className="text-sm font-semibold text-gray-900">{property.size}</p>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs text-gray-400">Assigned Agent</p>
            <p className="text-sm font-medium text-gray-900 mt-0.5">{property.assigned || "—"}</p>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Close</button>
          <button onClick={onEdit} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium">Edit Property</button>
        </div>
      </div>
    </div>
  );
}


function toDashboardFormat(p) {
  const id = p._id || p.id;
  const statusMap = { AVAILABLE: "Available", RENTED: "Rented", SOLD: "Sold" };
  return {
    id,
    title: p.title || "Untitled",
    location: p.location || p.area || "—",
    assigned: p.assigned || "—",
    price: p.priceLabel ? `PKR ${p.priceLabel}` : "—",
    status: statusMap[p.status] || p.status,
  };
}


// Props from Dash.js: onAdd, onUpdate, onDelete (to sync Dashboard)
export default function Properties({ onAdd, onUpdate, onDelete }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProperty, setEditProperty] = useState(null);
  const [viewProperty, setViewProperty] = useState(null);

  const loadProperties = async () => {
    setLoading(true);
    setError(null);
    const res = await propertiesAPI.getAll();
    if (res.success) {
      const rawData = res.data?.data ?? res.data?.items ?? res.data ?? [];
      const list = Array.isArray(rawData) ? rawData : [];
      setProperties(list);

      //  Sync Dashboard with fresh API data 
   
      if (onAdd) {
      }
    } else {
      setError("Data load nahi hua");
    }
    setLoading(false);
  };

  useEffect(() => { loadProperties(); }, []);

  const filtered = properties.filter((p) => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.area?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || p.status === filterStatus;
    const matchType = filterType === "All" || p.type === filterType;
    return matchSearch && matchStatus && matchType;
  });

  const handleSave = async (form, imageBase64) => {
    if (editProperty) {
      //  UPDATE 
      const id = editProperty._id || editProperty.id;
      const res = await propertiesAPI.update(id, form);
      if (res.success) {
        if (imageBase64) setStoredImage(id, imageBase64);
        else removeStoredImage(id);
        setEditProperty(null);
        await loadProperties();

        // Sync Dashboard update this property
        const updatedProp = { ...form, _id: id, id };
        if (onUpdate) onUpdate(toDashboardFormat(updatedProp));
      } else {
        alert("Update fail: " + res.message);
      }
    } else {
      //  CREATE
      const res = await propertiesAPI.create(form);
      if (res.success) {
        const newId = res.data?._id || res.data?.id || res.data?.data?._id;
        if (newId && imageBase64) setStoredImage(newId, imageBase64);
        setShowAddModal(false);
        await loadProperties();

        // Sync Dashboard add this property
        const newProp = { ...form, _id: newId, id: newId };
        if (onAdd) onAdd(toDashboardFormat(newProp));
      } else {
        alert("Property add nahi hui: " + res.message);
      }
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm("do you wanna delete this property?")) return;
    const id = p._id || p.id;
    const res = await propertiesAPI.delete(id);
    if (res.success) {
      removeStoredImage(id);
      await loadProperties();

      // Sync Dashboard remove this property
      if (onDelete) onDelete(id);
    } else {
      alert("Delete fail: " + res.message);
    }
  };

  const stats = {
    total: properties.length,
    available: properties.filter(p => p.status === "AVAILABLE").length,
    rented: properties.filter(p => p.status === "RENTED").length,
    sold: properties.filter(p => p.status === "SOLD").length,
  };

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin inline-block text-blue-500 mb-3"><Icon name="loader" size={32} /></div>
        <p className="text-sm text-gray-400">Properties are loading</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <p className="text-red-500 text-sm">{error}</p>
        <button onClick={loadProperties} className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"> try again </button>
      </div>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <h1 className="text-base font-semibold text-gray-900">Properties</h1>
        <button onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
          <Icon name="plus" size={14} /> Add Property
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Properties", value: stats.total, color: "text-gray-900" },
            { label: "Available", value: stats.available, color: "text-green-600" },
            { label: "Rented", value: stats.rented, color: "text-orange-600" },
            { label: "Sold", value: stats.sold, color: "text-red-600" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <p className="text-xs text-gray-500 mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-48 border border-gray-200 rounded-lg px-3 py-2">
            <Icon name="search" size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search properties..."
              className="text-sm flex-1 outline-none text-gray-700 placeholder-gray-400" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Status</option>
            {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none">
            <option value="All">All Types</option>
            {typeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setViewMode("grid")} className={`px-3 py-2 ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50"}`}>
              <Icon name="grid" size={14} />
            </button>
            <button onClick={() => setViewMode("list")} className={`px-3 py-2 ${viewMode === "list" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50"}`}>
              <Icon name="list" size={14} />
            </button>
          </div>
        </div>

        <p className="text-xs text-gray-400">{filtered.length} properties found </p>

        {/* Grid View */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-3 gap-4">
            {filtered.map(p => {
              const propId = p._id || p.id;
              const img = getStoredImage(propId);
              return (
                <div key={propId} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-55 relative overflow-hidden">
                    {img ? (
                      <img src={img} alt={p.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-blue-50 flex items-center justify-center">
                        <Icon name="home" size={36} />
                      </div>
                    )}
                    <span className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full ${statusColors[p.status] || "bg-gray-100 text-gray-700"}`}>
                      {statusOptions.find(s => s.value === p.status)?.label || p.status}
                    </span>
                    <span className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full ${typeColors[p.type] || "bg-gray-100 text-gray-700"}`}>
                      {typeOptions.find(t => t.value === p.type)?.label || p.type}
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{p.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{p.area}, {p.location}</p>
                    <p className="text-sm font-bold text-blue-600 mt-2">{p.priceLabel}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {p.beds > 0 && <span className="flex items-center gap-1 text-xs text-gray-400"><Icon name="bed" size={12} />{p.beds}</span>}
                      {p.baths > 0 && <span className="flex items-center gap-1 text-xs text-gray-400"><Icon name="bath" size={12} />{p.baths}</span>}
                      <span className="text-xs text-gray-400">{p.size}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                      <span className="text-xs text-gray-400">{p.assigned}</span>
                      <div className="flex gap-1">
                        <button onClick={() => setViewProperty(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Icon name="eye" size={13} /></button>
                        <button onClick={() => setEditProperty(p)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"><Icon name="edit" size={13} /></button>
                        <button onClick={() => handleDelete(p)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Icon name="trash" size={13} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="col-span-3 text-center py-12 text-gray-400 text-sm">no property found</div>
            )}
          </div>
        )}

        {/* List View */}
        {viewMode === "list" && (
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Property", "Type", "Price", "Status", "Agent", "Actions"].map(h => (
                    <th key={h} className="text-left text-xs font-medium text-gray-500 px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => {
                  const propId = p._id || p.id;
                  const img = getStoredImage(propId);
                  return (
                    <tr key={propId} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {img ? (
                            <img src={img} alt={p.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          ) : (
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Icon name="home" size={18} />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium text-gray-900">{p.title}</p>
                            <p className="text-xs text-gray-400">{p.area}, {p.location} · {p.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[p.type] || "bg-gray-100 text-gray-700"}`}>
                          {typeOptions.find(t => t.value === p.type)?.label || p.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-semibold text-blue-600">{p.priceLabel}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[p.status] || "bg-gray-100 text-gray-700"}`}>
                          {statusOptions.find(s => s.value === p.status)?.label || p.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600">{p.assigned}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button onClick={() => setViewProperty(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Icon name="eye" size={13} /></button>
                          <button onClick={() => setEditProperty(p)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"><Icon name="edit" size={13} /></button>
                          <button onClick={() => handleDelete(p)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Icon name="trash" size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">no property found</div>
            )}
          </div>
        )}
      </main>

      {showAddModal && <PropertyModal onClose={() => setShowAddModal(false)} onSave={handleSave} />}
      {editProperty && <PropertyModal property={editProperty} onClose={() => setEditProperty(null)} onSave={handleSave} />}
      {viewProperty && <PropertyDetail property={viewProperty} onClose={() => setViewProperty(null)} onEdit={() => { setEditProperty(viewProperty); setViewProperty(null); }} />}
    </div>
  );
}
