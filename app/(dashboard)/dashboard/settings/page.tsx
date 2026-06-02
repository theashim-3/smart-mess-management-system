import { Bell, Building2, Save, ShieldCheck } from "lucide-react";

const settings = [
  { title: "Mess profile", text: "Garden House Mess, Dhaka", icon: Building2 },
  { title: "Approval policy", text: "Admin approval required for new members", icon: ShieldCheck },
  { title: "Notifications", text: "Daily bazar and due reminders enabled", icon: Bell },
];

export default function SettingsPage() {
  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#16796f]">System</p>
            <h1 className="mt-2 text-3xl font-black text-[#101817]">Settings</h1>
            <p className="mt-2 text-[#59605d]">Configure the profile, approval rules, and alert preferences.</p>
          </div>
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#08110f] px-5 text-sm font-black text-white">
            <Save className="h-4 w-4 text-[#f4d35e]" />
            Save Changes
          </button>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {settings.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-lg border border-[#e2dbc9] bg-white p-5 shadow-sm">
              <Icon className="h-7 w-7 text-[#16796f]" />
              <h2 className="mt-5 text-xl font-black text-[#101817]">{item.title}</h2>
              <p className="mt-3 leading-7 text-[#59605d]">{item.text}</p>
            </div>
          );
        })}
      </section>

      <section className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-black text-[#101817]">Default billing rules</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-black text-[#101817]">Monthly service charge</span>
            <input className="mt-2 h-12 w-full rounded-lg border border-[#ded7c2] px-4 font-semibold outline-none focus:border-[#16796f] focus:ring-4 focus:ring-[#16796f]/10" defaultValue="150" />
          </label>
          <label className="block">
            <span className="text-sm font-black text-[#101817]">Default deposit</span>
            <input className="mt-2 h-12 w-full rounded-lg border border-[#ded7c2] px-4 font-semibold outline-none focus:border-[#16796f] focus:ring-4 focus:ring-[#16796f]/10" defaultValue="2000" />
          </label>
        </div>
      </section>
    </div>
  );
}
