import { useState } from "react";
import { Copy, Check, CreditCard } from "lucide-react";

const accounts = [
  {
    bank: "Bank Central Asia (BCA)",
    number: "1234 5678 90",
    name: "Sarah Anderson",
  },
  {
    bank: "Bank Mandiri",
    number: "0987 6543 21",
    name: "James Williams",
  },
];

const GiftSection = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text.replace(/\s/g, ""));
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="border-b border-border">
      <div className="px-4 py-3 flex items-center gap-2">
        <CreditCard className="w-5 h-5 text-accent" />
        <h2 className="font-display text-lg text-foreground">Wedding Gift</h2>
      </div>

      <div className="px-4 pb-4">
        <p className="text-sm text-muted-foreground mb-4 font-body">
          Your presence is our greatest gift! But if you'd like to bless us further, you may send a gift to:
        </p>

        <div className="space-y-3">
          {accounts.map((acc, i) => (
            <div
              key={i}
              className="rounded-xl bg-secondary border border-border p-4 relative overflow-hidden"
            >
              {/* Subtle gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 ig-gradient" />

              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{acc.bank}</p>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-foreground tracking-wider font-body">{acc.number}</p>
                  <p className="text-sm text-muted-foreground">a.n. {acc.name}</p>
                </div>
                <button
                  onClick={() => copyToClipboard(acc.number, i)}
                  className="shrink-0 w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
                >
                  {copiedIndex === i ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
