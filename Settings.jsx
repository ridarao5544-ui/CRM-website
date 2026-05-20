import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

function authHeaders() {
  const token = localStorage.getItem("token");
  return { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
}

async function apiCall(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: authHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

function Icon({ name, size = 16 }) {
  const icons = {
    user:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    bell:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
    users:    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    building: <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M8 21V10M16 21V10M2 10h20"/></svg>,
    check:    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
    plus:     <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    x:        <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    eye:      <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    eyeOff:   <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
    upload:   <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></svg>,
    shield:   <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    loader:   <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>,
  };
  return icons[name] || null;
}

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors ${checked ? "bg-blue-600" : "bg-gray-200"}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );
}

function Section({ title, description, icon, children }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
          <Icon name={icon} size={16} />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
          {description && <p className="text-xs text-gray-400 mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div className="flex items-start justify-between gap-6 py-3 border-b border-gray-50 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

export default function Settings({ activeTab: propTab = "Profile" }) {
  const [tab, setTab] = useState(propTab);
  const [toast, setToast] = useState({ msg: "", type: "success" });
  const [saving, setSaving] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [profile, setProfile] = useState({ name: "", email: "", phone: "", role: "" });
  const [profileLoading, setProfileLoading] = useState(true);
  const [passwords, setPasswords] = useState({ current: "", newPass: "", confirm: "" });
  const [team, setTeam] = useState([]);
  const [teamLoading, setTeamLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", email: "", password: "", role: "Agent" });
  const [company, setCompany] = useState({ name: "PropCRM Real Estate", address: "Lahore, Punjab, Pakistan", phone: "042-00000000", email: "info@propcrm.pk", website: "www.propcrm.pk" });
  const [notifs, setNotifs] = useState({ followupReminder: true, overdueAlert: true, newLead: true, dealClosed: true, emailNotifs: false, whatsappNotifs: true, dailySummary: false });

  useEffect(() => { setTab(propTab); }, [propTab]);

  useEffect(() => {
    const load = async () => {
      setProfileLoading(true);
      const res = await apiCall("GET", "/auth/me");
      if (res.success) {
        const u = res.data;
        setProfile({ name: u.name || "", email: u.email || "", phone: u.phone || "", role: u.role || "" });
      }
      setProfileLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (tab !== "Team") return;
    const load = async () => {
      setTeamLoading(true);
      const res = await apiCall("GET", "/auth/agents");
      if (res.success) {
        const colors = ["bg-blue-100 text-blue-700", "bg-purple-100 text-purple-700", "bg-orange-100 text-orange-700", "bg-teal-100 text-teal-700", "bg-pink-100 text-pink-700"];
        const mapped = (res.data || []).map((u, i) => ({
          id: u._id, name: u.name, email: u.email, role: u.role,
          initials: u.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
          color: colors[i % colors.length],
          active: u.isActive !== false,
        }));
        setTeam(mapped);
      }
      setTeamLoading(false);
    };
    load();
  }, [tab]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "success" }), 3000);
  };

  const handleProfileSave = async () => {
    setSaving(true);
    const res = await apiCall("PUT", "/auth/update-profile", { name: profile.name, phone: profile.phone, email: profile.email });
    if (res.success) showToast("Profile saved successfuly!");
    else showToast(res.message || "Save failed.", "error");
    setSaving(false);
  };

  const handlePasswordSave = async () => {
    if (!passwords.current || !passwords.newPass) { showToast("all fields required.", "error"); return; }
    if (passwords.newPass !== passwords.confirm) { showToast("Passwords dosent match.", "error"); return; }
    setSaving(true);
    const res = await apiCall("PUT", "/auth/change-password", { currentPassword: passwords.current, newPassword: passwords.newPass });
    if (res.success) { showToast("Password update successfully!"); setPasswords({ current: "", newPass: "", confirm: "" }); }
    else showToast(res.message || "Password change fail .", "error");
    setSaving(false);
  };

  const addMember = async () => {
    if (!newMember.name || !newMember.email || !newMember.password) { showToast("Sab fields bharo.", "error"); return; }
    const res = await apiCall("POST", "/auth/register", { name: newMember.name, email: newMember.email, password: newMember.password, role: "AGENT" });
    if (res.success) {
      showToast("Team member add successfuly!");
      setNewMember({ name: "", email: "", password: "", role: "Agent" });
      setShowAddMember(false);
      setTab(""); setTimeout(() => setTab("Team"), 50);
    } else {
      showToast(res.message || "Add fail .", "error");
    }
  };

  const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';  
};

  const initials = profile.name ? profile.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "AK";

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0">
        {toast.msg && (
          <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${toast.type === "success" ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"}`}>
            <Icon name={toast.type === "success" ? "check" : "x"} size={12} />
            {toast.msg}
          </span>
        )}
      </header>

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl space-y-5">

          {tab === "Profile" && (
            <>
              {profileLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin text-blue-500"><Icon name="loader" size={28} /></div>
                </div>
              ) : (
                <Section title="Profile Information"  icon="user">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-50">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold">{initials}</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Profile Photo</p>
                      <button className="flex items-center gap-1.5 text-xs text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 mt-2">
                        <Icon name="upload" size={12} /> Upload Photo
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-gray-500 block mb-1">Full Name</label>
                        <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })}
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500 block mb-1">Role</label>
                        <input value={profile.role} disabled
                          className="w-full border border-gray-100 bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-400 cursor-not-allowed" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 block mb-1">Email Address</label>
                      <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })}
                        placeholder="email@example.com"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 block mb-1">Phone Number</label>
                      <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })}
                        placeholder="03XX-XXXXXXX"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                </Section>
              )}
              <div className="flex justify-end">
                <button onClick={handleProfileSave} disabled={saving || profileLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </>
          )}

          {tab === "Company" && (
            <> 
              <Section title="Company Information" icon="building">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Company Name</label>
                    <input value={company.name} onChange={e => setCompany({ ...company, name: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Address</label>
                    <input value={company.address} onChange={e => setCompany({ ...company, address: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-gray-500 block mb-1">Phone</label>
                      <input value={company.phone} onChange={e => setCompany({ ...company, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 block mb-1">Email</label>
                      <input value={company.email} onChange={e => setCompany({ ...company, email: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Website</label>
                    <input value={company.website} onChange={e => setCompany({ ...company, website: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </Section>
              <div className="flex justify-end">
                <button onClick={() => showToast("Company info saved sucessfuly!")}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
                  Save Changes
                </button>
              </div>
            </>
          )}

          {tab === "Team" && (
            <Section title="Team Members"  icon="users">
              {teamLoading ? (
                <div className="flex items-center justify-center py-10">
                  <div className="animate-spin text-blue-500"><Icon name="loader" size={24} /></div>
                </div>
              ) : (
                <div className="space-y-3">
                  {team.length === 0 && (
                    <p className="text-sm text-gray-400 text-center py-6">could not find any agent</p>
                  )}
                  {team.map(m => (
                    <div key={m.id} className={`flex items-center gap-3 p-3 rounded-xl border ${m.active ? "border-gray-100 bg-white" : "border-gray-100 bg-gray-50 opacity-60"}`}>
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold ${m.color}`}>{m.initials}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{m.name}</p>
                        <p className="text-xs text-gray-400">{m.email}</p>
                      </div>
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{m.role}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${m.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {m.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  ))}
                  {showAddMember ? (
                    <div className="border border-blue-200 rounded-xl p-4 bg-blue-50 space-y-3">
                      <p className="text-sm font-medium text-gray-900">Add Team Member</p>
                      <div className="grid grid-cols-2 gap-3">
                        <input placeholder="Full Name" value={newMember.name}
                          onChange={e => setNewMember({ ...newMember, name: e.target.value })}
                          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        <input placeholder="Email" value={newMember.email}
                          onChange={e => setNewMember({ ...newMember, email: e.target.value })}
                          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                      <input placeholder="Password" type="password" value={newMember.password}
                        onChange={e => setNewMember({ ...newMember, password: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      <div className="flex gap-2">
                        <button onClick={() => setShowAddMember(false)}
                          className="flex-1 border border-gray-200 bg-white text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50">Cancel</button>
                        <button onClick={addMember}
                          className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 font-medium">Add Member</button>
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => setShowAddMember(true)}
                      className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-400 hover:border-blue-300 hover:text-blue-500 transition-colors">
                      <Icon name="plus" size={14} /> Add Team Member
                    </button>
                  )}
                </div>
              )}
            </Section>
          )}

          {tab === "Notifications" && (
            <>
              <Section title="In-App Notifications" description="CRM  alerts" icon="bell">
                <Field label="Follow-up Reminders">
                  <Toggle checked={notifs.followupReminder} onChange={v => setNotifs({ ...notifs, followupReminder: v })} />
                </Field>
                <Field label="Overdue Alerts" >
                  <Toggle checked={notifs.overdueAlert} onChange={v => setNotifs({ ...notifs, overdueAlert: v })} />
                </Field>
                <Field label="New Lead Alert">
                  <Toggle checked={notifs.newLead} onChange={v => setNotifs({ ...notifs, newLead: v })} />
                </Field>
                <Field label="Deal Closed Alert" >
                  <Toggle checked={notifs.dealClosed} onChange={v => setNotifs({ ...notifs, dealClosed: v })} />
                </Field>
              </Section>
              <Section title="External Notifications"  icon="bell">
                <Field label="Email Notifications" >
                  <Toggle checked={notifs.emailNotifs} onChange={v => setNotifs({ ...notifs, emailNotifs: v })} />
                </Field>
                <Field label="WhatsApp Notifications">
                  <Toggle checked={notifs.whatsappNotifs} onChange={v => setNotifs({ ...notifs, whatsappNotifs: v })} />
                </Field>
                <Field label="Daily Summary" >
                  <Toggle checked={notifs.dailySummary} onChange={v => setNotifs({ ...notifs, dailySummary: v })} />
                </Field>
              </Section>
              <div className="flex justify-end">
                <button onClick={() => showToast("Notification preferences saved successfuly!")}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium">
                  Save Preferences
                </button>
              </div>
            </>
          )}

          {tab === "Security" && (
            <>
              <Section title="Change Password"  icon="shield">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Current Password</label>
                    <div className="relative">
                      <input type={showPass ? "text" : "password"} value={passwords.current}
                        onChange={e => setPasswords({ ...passwords, current: e.target.value })}
                        placeholder="Enter current password"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-gray-400">
                        <Icon name={showPass ? "eyeOff" : "eye"} size={15} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">New Password</label>
                    <div className="relative">
                      <input type={showNewPass ? "text" : "password"} value={passwords.newPass}
                        onChange={e => setPasswords({ ...passwords, newPass: e.target.value })}
                        placeholder="Enter new password"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                      <button onClick={() => setShowNewPass(!showNewPass)} className="absolute right-3 top-2.5 text-gray-400">
                        <Icon name={showNewPass ? "eyeOff" : "eye"} size={15} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 block mb-1">Confirm New Password</label>
                    <input type="password" value={passwords.confirm}
                      onChange={e => setPasswords({ ...passwords, confirm: e.target.value })}
                      placeholder="Confirm new password"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  {passwords.newPass && passwords.confirm && passwords.newPass !== passwords.confirm && (
                    <p className="text-xs text-red-500">Passwords dosent match</p>
                  )}
                </div>
              </Section>
              <div className="flex justify-end">
                <button onClick={handlePasswordSave} disabled={saving}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700 font-medium disabled:opacity-60">
                  {saving ? "Saving..." : "Update Password"}
                </button>
              </div>

{/* Logout Section */}
<div className="bg-white rounded-xl border border-gray-100 overflow-hidden mt-2">
  <div className="px-6 py-4 border-b border-gray-50 flex items-center gap-3">
    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
      <Icon name="shield" size={16} />
    </div>
    <div>
      <h2 className="text-sm font-semibold text-gray-900">Logout</h2>
      <p className="text-xs text-gray-400 mt-0.5">logout your account</p>
    </div>
  </div>
  <div className="p-6">
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 border border-red-300 text-red-600 bg-white px-5 py-2 rounded-lg text-sm hover:bg-red-50 font-medium"
    >
      Logout
    </button>
  </div>
</div>

            </>
          )}

        </div>
      </main>
    </div>
  );
}