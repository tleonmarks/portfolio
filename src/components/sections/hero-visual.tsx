const kpis = [
  { label: "Revenue", value: "$1.2M" },
  { label: "Growth", value: "+12%" },
  { label: "Orders", value: "8,430" },
];

const bars = [40, 62, 50, 78, 58, 90, 72];

export function HeroVisual() {
  return (
    <div aria-hidden="true" className="hidden lg:block">
      <div className="surface p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Sample data
          </span>
        </div>

        <p className="mt-6 text-sm font-semibold">Business performance</p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-border bg-background p-3"
            >
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                {kpi.label}
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex h-32 items-end gap-2 border-b border-border pb-px">
          {bars.map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-md bg-blue-600/80 dark:bg-blue-400/80"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  );
}