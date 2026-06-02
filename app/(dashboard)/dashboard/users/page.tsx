import { BadgeCheck, ShieldCheck, UserPlus, Users } from "lucide-react";

const members = [
  { name: "Ashim", role: "Admin", status: "Active" },
  { name: "Rahim", role: "Manager", status: "Active" },
  { name: "Karim", role: "Member", status: "Pending" },
];

export default function UsersPage() {
  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#16796f]">Admin</p>
            <h1 className="mt-2 text-3xl font-black text-[#101817]">Users & Roles</h1>
            <p className="mt-2 text-[#59605d]">Approve members and keep role boundaries clear.</p>
          </div>
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#08110f] px-5 text-sm font-black text-white">
            <UserPlus className="h-4 w-4 text-[#f4d35e]" />
            Invite Member
          </button>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {[
          [Users, "Total members", "42"],
          [ShieldCheck, "Managers", "03"],
          [BadgeCheck, "Pending approvals", "06"],
        ].map(([Icon, label, value]) => {
          const TypedIcon = Icon as typeof Users;
          return (
            <div key={label as string} className="rounded-lg border border-[#e2dbc9] bg-white p-5 shadow-sm">
              <TypedIcon className="h-7 w-7 text-[#16796f]" />
              <p className="mt-5 text-sm font-black uppercase tracking-[0.14em] text-[#7b827f]">{label as string}</p>
              <p className="mt-2 text-3xl font-black text-[#101817]">{value as string}</p>
            </div>
          );
        })}
      </section>

      <section className="overflow-hidden rounded-lg border border-[#e2dbc9] bg-white shadow-sm">
        <div className="border-b border-[#eee7d8] px-6 py-5">
          <h2 className="text-xl font-black text-[#101817]">Member Directory</h2>
        </div>
        <div className="divide-y divide-[#eee7d8]">
          {members.map((member) => (
            <div key={member.name} className="grid gap-4 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#08110f] font-black text-[#f4d35e]">
                  {member.name.charAt(0)}
                </span>
                <div>
                  <p className="font-black text-[#101817]">{member.name}</p>
                  <p className="text-sm font-semibold text-[#66706b]">{member.role}</p>
                </div>
              </div>
              <span className="w-fit rounded-lg bg-[#ecfff5] px-3 py-1 text-sm font-black text-[#16796f]">
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
