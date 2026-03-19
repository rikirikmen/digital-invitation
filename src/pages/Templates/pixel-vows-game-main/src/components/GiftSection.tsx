import { useState } from "react";

const DIAMOND_PACKS = [
  { id: 1, amount: 50, price: "$10", icon: "💎", label: "Starter Pack", description: "A small blessing" },
  { id: 2, amount: 200, price: "$25", icon: "💎💎", label: "Adventure Pack", description: "A generous gift" },
  { id: 3, amount: 500, price: "$50", icon: "💎💎💎", label: "Hero Pack", description: "A grand gesture", popular: true },
  { id: 4, amount: 1000, price: "$100", icon: "👑", label: "Legendary Pack", description: "Ultimate blessing!" },
];

const PAYMENT_METHODS = [
  { id: "bank", label: "🏦 Bank Transfer", detail: "Bank: XYZ Bank\nAccount: 1234-5678-9012\nName: Alex & Jordan" },
  { id: "ewallet", label: "📱 E-Wallet", detail: "GoPay / OVO / Dana\nPhone: 0812-xxxx-xxxx" },
  { id: "qr", label: "📷 Scan QR", detail: "Show QR code at venue" },
];

const GiftSection = () => {
  const [selectedPack, setSelectedPack] = useState<number | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="space-y-4 animate-slide-up">
        <div className="dialogue-box p-6 text-center">
          <p className="text-4xl mb-3">🎉</p>
          <p className="text-[9px] sm:text-xs leading-loose">TOP UP SUCCESSFUL!</p>
          <p className="text-[7px] sm:text-[8px] text-muted-foreground mt-2">
            +{DIAMOND_PACKS.find((p) => p.id === selectedPack)?.amount} 💎 sent to Alex & Jordan!
          </p>
          <p className="text-[7px] text-muted-foreground mt-3">
            Thank you for your generous blessing! ✨
          </p>
          <button
            onClick={() => { setSent(false); setSelectedPack(null); setShowPayment(false); setSelectedMethod(null); }}
            className="retro-btn px-4 py-2 text-[8px] mt-4"
          >
            ◀ BACK TO SHOP
          </button>
        </div>
      </div>
    );
  }

  if (showPayment && selectedPack) {
    return (
      <div className="space-y-4 animate-slide-up">
        <div className="dialogue-box p-4 sm:p-6">
          <p className="text-[8px] sm:text-[10px] mb-4 text-primary" style={{ color: "hsl(var(--primary))" }}>
            💳 PAYMENT METHOD
          </p>
          <div className="p-3 bg-muted border border-border mb-4">
            <p className="text-[7px] sm:text-[8px]">
              Selected: {DIAMOND_PACKS.find((p) => p.id === selectedPack)?.label}
            </p>
            <p className="text-[8px] sm:text-[10px] text-primary mt-1" style={{ color: "hsl(var(--primary))" }}>
              {DIAMOND_PACKS.find((p) => p.id === selectedPack)?.icon}{" "}
              {DIAMOND_PACKS.find((p) => p.id === selectedPack)?.amount} Diamonds —{" "}
              {DIAMOND_PACKS.find((p) => p.id === selectedPack)?.price}
            </p>
          </div>

          <div className="space-y-2">
            {PAYMENT_METHODS.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full text-left px-3 py-3 text-[8px] sm:text-[10px] border-2 transition-all ${
                  selectedMethod === method.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted hover:border-primary/50"
                }`}
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  borderColor: selectedMethod === method.id ? "hsl(var(--primary))" : undefined,
                }}
              >
                {selectedMethod === method.id ? "▶ " : "  "}{method.label}
              </button>
            ))}
          </div>

          {selectedMethod && (
            <div className="mt-4 p-3 border-2 border-dashed animate-slide-up" style={{ borderColor: "hsl(var(--primary))" }}>
              <p className="text-[7px] sm:text-[8px] whitespace-pre-line leading-relaxed">
                {PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.detail}
              </p>
            </div>
          )}

          {selectedMethod && (
            <button
              onClick={() => setSent(true)}
              className="retro-btn px-4 py-3 text-[8px] sm:text-[10px] w-full mt-4"
            >
              ✅ I'VE SENT THE GIFT!
            </button>
          )}
        </div>
        <button
          onClick={() => setShowPayment(false)}
          className="retro-btn px-4 py-2 text-[8px] w-full"
        >
          ◀ BACK
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="dialogue-box p-4 sm:p-6">
        <p className="text-[8px] sm:text-[10px] mb-2 text-primary" style={{ color: "hsl(var(--primary))" }}>
          💎 DIAMOND TOP-UP SHOP
        </p>
        <p className="text-[7px] sm:text-[8px] text-muted-foreground mb-4">
          Send diamonds to power up the newlyweds!
        </p>

        <div className="space-y-2">
          {DIAMOND_PACKS.map((pack) => (
            <button
              key={pack.id}
              onClick={() => setSelectedPack(pack.id)}
              className={`w-full text-left px-3 py-3 sm:px-4 sm:py-4 text-[8px] sm:text-[10px] border-2 relative transition-all ${
                selectedPack === pack.id
                  ? "border-primary bg-primary/10"
                  : "border-border bg-muted hover:border-primary/50"
              }`}
              style={{
                fontFamily: "'Press Start 2P', monospace",
                borderColor: selectedPack === pack.id ? "hsl(var(--primary))" : undefined,
              }}
            >
              {pack.popular && (
                <span className="absolute -top-2 right-2 text-[6px] px-2 py-0.5 bg-accent text-accent-foreground">
                  ★ BEST
                </span>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <span className={selectedPack === pack.id ? "visible" : "invisible"}>▶ </span>
                  {pack.icon} {pack.label}
                </div>
                <span className="text-primary" style={{ color: "hsl(var(--primary))" }}>{pack.price}</span>
              </div>
              <p className="text-[6px] sm:text-[7px] text-muted-foreground mt-1 ml-4">
                {pack.amount} diamonds — {pack.description}
              </p>
            </button>
          ))}
        </div>

        {selectedPack && (
          <button
            onClick={() => setShowPayment(true)}
            className="retro-btn px-4 py-3 text-[8px] sm:text-[10px] w-full mt-4"
          >
            ▶ PROCEED TO CHECKOUT
          </button>
        )}
      </div>
    </div>
  );
};

export default GiftSection;
