import { ChartNoAxesCombined, Download, Receipt, Utensils, Wallet } from "lucide-react";

const reportCards = [
  { title: "Monthly expense", value: "Tk 45,000", icon: Wallet, tone: "bg-[#fff4c7] text-[#9a7200]" },
  { title: "Total meals", value: "1,250", icon: Utensils, tone: "bg-[#e6fbf5] text-[#16796f]" },
  { title: "Receipts stored", value: "38", icon: Receipt, tone: "bg-[#fff0ea] text-[#b8462f]" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-7">
      <section className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#16796f]">Management</p>
            <h1 className="mt-2 text-3xl font-black text-[#101817]">Reports</h1>
            <p className="mt-2 text-[#59605d]">Month-end summaries for expense, meals, receipts, and balances.</p>
          </div>
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#08110f] px-5 text-sm font-black text-white">
            <Download className="h-4 w-4 text-[#f4d35e]" />
            Export Report
          </button>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {reportCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-lg border border-[#e2dbc9] bg-white p-5 shadow-sm">
              <span className={`grid h-12 w-12 place-items-center rounded-lg ${card.tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <p className="mt-5 text-sm font-black uppercase tracking-[0.14em] text-[#7b827f]">{card.title}</p>
              <p className="mt-2 text-3xl font-black text-[#101817]">{card.value}</p>
            </div>
          );
        })}
      </section>

      <section className="rounded-lg border border-[#e2dbc9] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <ChartNoAxesCombined className="h-6 w-6 text-[#16796f]" />
          <h2 className="text-xl font-black text-[#101817]">Report pipeline</h2>
        </div>
        <div className="mt-6 h-56 rounded-lg border border-[#eee7d8] bg-[#fbf8ef] p-5">
          <div className="flex h-full items-end gap-3">
            {[42, 68, 53, 84, 61, 92, 74, 88, 69, 96, 81, 90].map((height, index) => (
              <span
                key={height + index}
                className="flex-1 rounded-t bg-[#16796f]"
                style={{ height: `${height}%`, opacity: 0.36 + index * 0.04 }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
