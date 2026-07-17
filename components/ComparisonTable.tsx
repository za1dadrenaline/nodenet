export default function ComparisonTable() {
  const rows = [
    { label: "Pages", starter: "1 Landing", growth: "3–5 Pages", scale: "Full site + app" },
    { label: "Design", starter: "Standard", growth: "Conversion-focused", scale: "Fully custom" },
    { label: "Lead capture", starter: "Basic form", growth: "Form + WhatsApp", scale: "Full CRM-style sync" },
    { label: "Chatbot", starter: "—", growth: "Basic", scale: "Advanced" },
    { label: "CMS (content editor)", starter: "—", growth: "—", scale: "Sanity CMS" },
    { label: "SEO", starter: "Basic", growth: "Standard", scale: "Advanced" },
    { label: "Revisions", starter: "3 rounds", growth: "5 rounds", scale: "9 rounds" },
    { label: "Support", starter: "1 month", growth: "2 months", scale: "3 months" },
  ];

  return (
    <div className="max-w-4xl mx-auto mt-16 border border-border rounded-card overflow-hidden">
      <div className="px-6 py-5 border-b border-border">
        <h3 className="font-heading font-bold text-lg text-center">
          Compare Plans in Detail
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-center px-6 py-4 text-text-muted font-medium">Features</th>
              <th className="text-center px-4 py-4 font-heading font-bold">Starter</th>
              <th className="text-center px-4 py-4 font-heading font-bold text-accent">Growth</th>
              <th className="text-center px-4 py-4 font-heading font-bold">Scale</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i !== rows.length - 1 ? "border-b border-border" : ""}>
                <td className="px-6 py-4 text-text-secondary">{row.label}</td>
                <td className="px-4 py-4 text-text-muted">{row.starter}</td>
                <td className="px-4 py-4 text-text-secondary">{row.growth}</td>
                <td className="px-4 py-4 text-text-muted">{row.scale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

}