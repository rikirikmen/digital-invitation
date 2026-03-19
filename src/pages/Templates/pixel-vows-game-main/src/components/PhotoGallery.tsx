import { useState } from "react";

const GALLERY_ITEMS = [
  { id: 1, emoji: "🤵", label: "THE GROOM", caption: "Alex — Lv.28 Paladin", placeholder: "groom-1" },
  { id: 2, emoji: "👰", label: "THE BRIDE", caption: "Jordan — Lv.27 Mage", placeholder: "bride-1" },
  { id: 3, emoji: "🤵👰", label: "TOGETHER", caption: "Party formed!", placeholder: "couple-1" },
  { id: 4, emoji: "💍", label: "THE RING", caption: "Legendary item obtained!", placeholder: "ring" },
  { id: 5, emoji: "🌸", label: "FIRST DATE", caption: "Quest: Coffee Shop — CLEARED", placeholder: "date-1" },
  { id: 6, emoji: "✈️", label: "ADVENTURE", caption: "Co-op mode: activated", placeholder: "travel" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="dialogue-box p-4 sm:p-6">
        <p className="text-[8px] sm:text-[10px] mb-4 text-primary" style={{ color: "hsl(var(--primary))" }}>
          📸 CHARACTER GALLERY
        </p>
        <p className="text-[7px] sm:text-[8px] text-muted-foreground mb-4">
          Tap a photo to view details
        </p>

        {/* Grid of photos */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedPhoto(selectedPhoto === item.id ? null : item.id)}
              className={`aspect-square flex flex-col items-center justify-center p-2 border-2 transition-all ${
                selectedPhoto === item.id
                  ? "border-primary bg-primary/20 scale-105"
                  : "border-border bg-muted hover:border-primary/50"
              }`}
              style={{ borderColor: selectedPhoto === item.id ? "hsl(var(--primary))" : undefined }}
            >
              <span className="text-2xl sm:text-3xl mb-1">{item.emoji}</span>
              <p className="text-[6px] sm:text-[7px] text-center leading-tight">{item.label}</p>
            </button>
          ))}
        </div>

        {/* Selected photo detail */}
        {selectedPhoto && (
          <div className="mt-4 p-3 sm:p-4 border-2 border-dashed animate-slide-up" style={{ borderColor: "hsl(var(--primary))" }}>
            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl">
                {GALLERY_ITEMS.find((i) => i.id === selectedPhoto)?.emoji}
              </span>
              <div>
                <p className="text-[8px] sm:text-[10px] text-primary" style={{ color: "hsl(var(--primary))" }}>
                  {GALLERY_ITEMS.find((i) => i.id === selectedPhoto)?.label}
                </p>
                <p className="text-[7px] sm:text-[8px] mt-1 text-muted-foreground">
                  {GALLERY_ITEMS.find((i) => i.id === selectedPhoto)?.caption}
                </p>
              </div>
            </div>
            {/* Placeholder for real photo */}
            <div className="mt-3 w-full h-32 sm:h-44 bg-muted border border-border flex items-center justify-center">
              <p className="text-[7px] text-muted-foreground text-center px-2">
                📷 Replace with real photo<br />
                <span className="text-[6px]">(add image URL in code)</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoGallery;
