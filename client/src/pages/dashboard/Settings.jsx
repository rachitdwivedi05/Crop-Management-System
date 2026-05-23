import { Bell, Camera, Lock, Mail, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader';
import ThemeToggle from '../../components/ThemeToggle';
import { profile } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { assetUrl } from '../../utils/assetUrl';

export default function Settings() {
  const { user, logout, updateProfile } = useAuth();
  const activeProfile = user || profile;
  const [form, setForm] = useState({ name: activeProfile.name || profile.name, phone: activeProfile.phone || profile.phone });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(assetUrl(activeProfile.avatar, profile.avatar));

  useEffect(() => {
    setForm({ name: activeProfile.name || profile.name, phone: activeProfile.phone || profile.phone });
    setAvatarPreview(assetUrl(activeProfile.avatar, profile.avatar));
  }, [activeProfile.name, activeProfile.phone, activeProfile.avatar]);

  const saveProfile = async () => {
    try {
      const payload = new FormData();
      payload.append('name', form.name);
      payload.append('phone', form.phone);
      if (avatarFile) payload.append('avatar', avatarFile);
      await updateProfile(payload);
      setAvatarFile(null);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const selectAvatar = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };
  return (
    <>
      <PageHeader eyebrow="Profile & Settings" title="Workspace settings" description="Manage profile details, notifications, security preferences, and visual theme." />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="card text-center">
          <div className="relative mx-auto h-28 w-28">
            <img className="h-28 w-28 rounded-3xl object-cover" alt="User profile" src={avatarPreview} />
            <label className="absolute -bottom-3 -right-3 grid h-11 w-11 cursor-pointer place-items-center rounded-2xl bg-field-600 text-white shadow-glow transition hover:bg-field-700" title="Edit profile photo" aria-label="Edit profile photo">
              <Camera size={18} />
              <input type="file" accept="image/*" className="hidden" onChange={selectAvatar} />
            </label>
          </div>
          <h2 className="mt-5 text-2xl font-extrabold">{activeProfile.name || profile.name}</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{activeProfile.role || profile.role} | {profile.location}</p>
          <p className="mt-2 text-sm font-semibold text-field-600 dark:text-field-300">{activeProfile.email || profile.email}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{activeProfile.phone || profile.phone}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {(activeProfile.role === 'admin' ? ['1,284 Users', '3,912 Listings', '86 Reports'] : activeProfile.role === 'buyer' ? ['18 Orders', '42 Saved', '7 Chats'] : ['64 Fields', '18 Crops', 'Rs. 4.8L']).map((item) => <div key={item} className="rounded-2xl bg-slate-50 p-3 text-sm font-bold dark:bg-slate-950">{item}</div>)}
          </div>
        </section>
        <section className="card">
          <h2 className="text-lg font-bold">Edit profile</h2>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label><span className="mb-2 block text-sm font-semibold">Display name</span><input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
              <label><span className="mb-2 block text-sm font-semibold">Role</span><input className="input" defaultValue={activeProfile.role || profile.role} /></label>
            </div>
            <label><span className="mb-2 block text-sm font-semibold">Email</span><input className="input" defaultValue={activeProfile.email || profile.email} /></label>
            <label><span className="mb-2 block text-sm font-semibold">Phone</span><input className="input" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
            <label><span className="mb-2 block text-sm font-semibold">Farm location</span><input className="input" defaultValue={profile.location} /></label>
            <div className="flex flex-wrap gap-3">
              <button className="btn-primary w-fit" type="button" onClick={saveProfile}>Save profile</button>
              <button className="btn-secondary w-fit" type="button" onClick={logout}>Logout</button>
            </div>
          </form>
        </section>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          { title: 'Email alerts', body: 'Daily crop health and weather digests', icon: Mail },
          { title: 'Push notifications', body: 'Critical irrigation and disease alerts', icon: Bell },
          { title: 'Security', body: 'Two-factor authentication enabled', icon: Lock },
          { title: 'Team access', body: '9 active users in workspace', icon: User },
        ].map(({ title, body, icon: Icon }) => (
          <div key={title} className="card">
            <Icon className="text-field-600" />
            <h3 className="mt-4 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{body}</p>
            <label className="mt-4 flex items-center justify-between text-sm font-semibold">
              Enabled
              <input type="checkbox" className="h-5 w-5 rounded text-field-600 focus:ring-field-500" defaultChecked />
            </label>
          </div>
        ))}
      </div>
      <section className="mt-6 card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">Dark mode</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Switch the entire crop management workspace between light and dark themes.</p>
        </div>
        <ThemeToggle />
      </section>
    </>
  );
}
